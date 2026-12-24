#!/usr/bin/env python3
"""גלגלת — the check to run after every update (only the Python standard library + Chrome or Edge).

    python appsrc/tools/check.py          # checks the site as it is (index.html + data/ + voice/ + audio/music/)
    python appsrc/tools/check.py app      # checks a built copy (after appsrc/build.sh), incl. version.json

1. Files: every <script>/<link> in index.html exists; every file in version.json exists;
   every recording listed in data/audio.js exists (voice/), is a real MP3 and is as long as its captions; every music track exists and is a
   real Ogg file; nothing is empty.
2. The app itself: serves the folder on 127.0.0.1, opens index.html?selftest=1 in a headless
   Chrome/Edge and reads the page's own self-test (see selfTest() in index.html):
   every clip and scene draws, every picture/character/prop name exists, quiz answers are valid,
   recordings match their text, the screens work (start → grade → topic → clip → quiz → back),
   every caption, title and quiz text is read in the right order (Hebrew with English and math), no close-up shows the edge
   of its background, interactive scenes have sliders, and the learning tools work (learn.js); what broke once stays fixed (regressions():
   the order of the mixed feed, the narrator after a disconnection, the streak when the goal changes, small screens).
Exit code 0 = OK (warnings are printed but do not fail), 1 = something is broken.
"""
import functools, http.server, json, os, re, shutil, socket, subprocess, sys, tempfile, threading

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))


def find_browser():
    env = os.environ.get('BROWSER_BIN')
    if env:
        return env
    for name in ('google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser', 'msedge', 'chrome'):
        p = shutil.which(name)
        if p:
            return p
    for p in (r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe', r'C:\Program Files\Microsoft\Edge\Application\msedge.exe',
              r'C:\Program Files\Google\Chrome\Application\chrome.exe', r'C:\Program Files (x86)\Google\Chrome\Application\chrome.exe',
              '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'):
        if os.path.exists(p):
            return p
    return None


def mp3_seconds(b):
    """length of a one-voice MP3 from its first header (the Xing/Info frame count), or None"""
    i = b.find(b'\xff', 0, 4096)
    while 0 <= i < 4096 and not (b[i] == 255 and b[i + 1] & 0xE0 == 0xE0 and (b[i + 1] >> 1) & 3 == 1 and (b[i + 2] >> 2) & 3 != 3):
        i = b.find(b'\xff', i + 1, 4096)
    if i < 0:
        return None
    ver = (b[i + 1] >> 3) & 3  # 3: MPEG1, 2: MPEG2, 0: MPEG2.5
    rate = [44100, 48000, 32000][(b[i + 2] >> 2) & 3] // {3: 1, 2: 2, 0: 4}[ver]
    x = max(b.find(b'Xing', i, i + 60), b.find(b'Info', i, i + 60))
    if x < 0 or not b[x + 7] & 1:
        return None
    n = int.from_bytes(b[x + 8:x + 12], 'big') * (1152 if ver == 3 else 576)
    lame = b.find(b'LAME', x, x + 200)
    if lame > 0:
        pad = int.from_bytes(b[lame + 21:lame + 24], 'big')
        n -= (pad >> 12) + (pad & 4095)
    return n / rate


def static_checks(d, errors, warnings):
    idx = os.path.join(d, 'index.html')
    if not os.path.exists(idx):
        errors.append('index.html is missing')
        return
    html = open(idx, encoding='utf-8').read()
    for ref in re.findall(r'<(?:script|link)[^>]+(?:src|href)="([^"#?]+)"', html):
        if re.match(r'^(https?:|data:|//)', ref):
            continue
        p = os.path.join(d, ref)
        if not os.path.exists(p):
            errors.append(f'index.html uses {ref}, which does not exist')
        elif os.path.getsize(p) == 0:
            errors.append(f'{ref} is empty')
    vj = os.path.join(d, 'version.json')
    if os.path.exists(vj):
        try:
            v = json.load(open(vj, encoding='utf-8'))
            for name in list(v.get('files', [])) + list((v.get('sums') or {}).keys()) + list((v.get('vsums') or {}).keys()):
                if not os.path.exists(os.path.join(d, name)):
                    errors.append(f'version.json lists {name}, which does not exist')
            if not v.get('v'):
                errors.append('version.json has no version')
        except Exception as e:
            errors.append(f'version.json is not valid JSON: {e}')
    aj = os.path.join(d, 'data', 'audio.js')
    if os.path.exists(aj):
        m = re.search(r'window\.GALGELET_AUDIO\s*=\s*(\{.*\})\s*;?\s*$', open(aj, encoding='utf-8').read(), re.S)
        if not m:
            errors.append('data/audio.js could not be read')
            return
        aud = json.loads(m.group(1))
        names = ['_ok.mp3', '_no.mp3'] if aud else []
        for cid, a in aud.items():
            names += [cid + '.mp3', cid + '.q.mp3']
            if len(a.get('q', [])) != 6:
                warnings.append(f'audio for {cid}: {len(a.get("q", []))} quiz parts (6 expected)')
        for n in names:
            p = os.path.join(d, 'voice', n)
            if not os.path.exists(p):
                errors.append(f'voice/{n} is missing')
                continue
            with open(p, 'rb') as fh:
                head = fh.read(3)
            if os.path.getsize(p) < 1000 or not (head == b'ID3' or head[:1] == b'\xff'):
                errors.append(f'voice/{n} is not a valid MP3')
                continue
            # the captions follow the times in audio.js: the file must be the one those times were made for
            a = aud.get(n.split('.')[0]) if n[0] != '_' else None
            if a:
                with open(p, 'rb') as fh:
                    got = mp3_seconds(fh.read(8192))
                want = a['q'][-1][1] if n.endswith('.q.mp3') and a.get('q') else a.get('d')
                if got is not None and want and abs(got - want) > 0.4:
                    errors.append(f'voice/{n} lasts {got:.1f}s but its captions are timed for {want:.1f}s')
    mj = os.path.join(d, 'audio', 'music', 'music.json')
    if os.path.exists(mj):
        try:
            for name in json.load(open(mj, encoding='utf-8')):
                p = os.path.join(d, 'audio', 'music', name + '.ogg')
                if not os.path.exists(p):
                    errors.append(f'audio/music/{name}.ogg is missing')
                    continue
                with open(p, 'rb') as fh:
                    head = fh.read(4)
                if os.path.getsize(p) < 100000 or head != b'OggS':
                    errors.append(f'audio/music/{name}.ogg is not a valid Ogg file')
        except Exception as e:
            errors.append(f'audio/music/music.json is not valid: {e}')
    else:
        warnings.append('no background music (audio/music/music.json)')
    # quiz answers: the right one must not stand out by its length
    try:
        import importlib.util
        sp = importlib.util.spec_from_file_location('answer_length', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'answer_length.py'))
        al = importlib.util.module_from_spec(sp); sp.loader.exec_module(al)
        Q = list(al.questions(d)); pct = 100 * sum(map(al.longest, Q)) / max(1, len(Q))
        print(f'  quiz: the right answer is the longest in {pct:.0f}% of {len(Q)} questions')
        if pct > al.TARGET:
            warnings.append(f'the right quiz answer is the longest in {pct:.0f}% of the questions (target: up to {al.TARGET}%)')
    except Exception as e:
        warnings.append(f'the length of the quiz answers was not checked: {e}')


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()


def run_selftest(d, browser, errors):
    with socket.socket() as s:
        s.bind(('127.0.0.1', 0))
        port = s.getsockname()[1]
    Quiet.extensions_map.update({'.js': 'text/javascript', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.webmanifest': 'application/manifest+json'})
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', port), functools.partial(Quiet, directory=d))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    prof = tempfile.mkdtemp(prefix='galgelet-check-')
    try:
        cmd = [browser, '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check', '--mute-audio',
               '--autoplay-policy=no-user-gesture-required', f'--user-data-dir={prof}', '--virtual-time-budget=120000',
               '--window-size=412,900', '--dump-dom', f'http://127.0.0.1:{port}/index.html?selftest=1']
        if os.name != 'nt' and (os.environ.get('CI') or (hasattr(os, 'geteuid') and os.geteuid() == 0)):
            cmd.insert(1, '--no-sandbox')  # CI runners / root: Chrome's sandbox is not available there
        out = subprocess.run(cmd, capture_output=True, timeout=300).stdout.decode('utf-8', 'replace')
    except subprocess.TimeoutExpired:
        errors.append('the browser did not finish within 5 minutes')
        return None
    finally:
        srv.shutdown()
        shutil.rmtree(prof, ignore_errors=True)
    m = re.search(r'SELFTEST(\{.*?\})END', out, re.S)
    if not m:
        errors.append('the app did not finish its self-test (a script error stops the page — open index.html?selftest=1 in a browser and look at the console)')
        return None
    import html as H
    return json.loads(H.unescape(m.group(1)))


def main():
    d = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else ROOT)
    errors, warnings = [], []
    print(f'checking {d}')
    static_checks(d, errors, warnings)
    browser = find_browser()
    R = None
    if not browser:
        errors.append('no Chrome or Edge found for the app test (set BROWSER_BIN)')
    else:
        R = run_selftest(d, browser, errors)
    if R:
        errors += R.get('errors', [])
        warnings += R.get('warnings', [])
        L = R.get('learn') or {}
        print(f"  {R.get('clips')} clips · {R.get('scenes')} scenes · {R.get('recorded')} with recorded voice"
              + (f" · summary check: own answers {L['summary']['good']}%, unrelated text {L['summary']['unrelated']}%" if L.get('summary') else '')
              + (f" · {L.get('practice')} practice questions" if 'practice' in L else ''))
        for size, c in (R.get('cover') or {}).items():
            print(f"  screen {size}: side buttons over a board in {c['board']}, a text card in {c['text']}, an interactive scene in {c['play']} of {c['scenes']} scenes"
                  + (f" · close-ups with an edge {c['strip']} · cards off the screen {c['wide']} · small labels {c.get('small')} · boards on a face {c.get('face')}" if 'strip' in c else ''))
        if isinstance(R.get('order'), dict):
            print(f"  reading order: {R['order']['wrong']} wrong of {R['order']['captions']} captions, all the titles and the quiz texts")
    for w in warnings:
        print('  ! ' + w)
    for e in errors:
        print('  ✗ ' + e)
    print('OK ✓' if not errors else f'FAILED: {len(errors)} problem(s)')
    sys.exit(1 if errors else 0)


if __name__ == '__main__':
    if hasattr(sys.stdout, 'reconfigure'):
        sys.stdout.reconfigure(encoding='utf-8', errors='replace')
    main()
