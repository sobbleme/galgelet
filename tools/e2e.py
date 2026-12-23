#!/usr/bin/env python3
"""גלגלת — the real-phone test: runs the Android app on an emulator and drives it like a user.

    python3 tools/e2e.py --apk old.apk --newer newer.apk --site . --out e2e-out
    python3 tools/e2e.py make-old android/app/src/main/assets/site    (turns the bundled copy into an "older" one)

  old.apk    a debug build whose bundled clips are older than the site (so there is an update to get)
  newer.apk  the same app with a higher versionCode (to test updating the app itself from inside it)
  site       the live site folder (version.json, index.html, data/, voice/, audio/music/)

It serves the site on 127.0.0.1:8765 (adb reverse makes that the phone's 127.0.0.1 too), with a fault injector that
cuts the first download of every file halfway, and checks through Chrome DevTools (the WebView's debug socket):
  1. the app opens and draws the start screen
  2. the ⟳ button: the update sheet, progress, a cut connection resumed, the files verified, the new clips live
  3. a download interrupted by closing the app continues where it stopped
  4. a background update with no button pressed, switched in on the start screen
  5. a clip plays: scenes advance, captions change, music is really playing (WebAudio level), the recorded voice plays
  6. updating the app itself: download, Android's install screen, the new version installed
Screenshots and report.json go to --out. Exit code 1 if anything failed.
"""
import argparse, functools, hashlib, http.server, json, os, re, shutil, socket, subprocess, sys, threading, time, urllib.request

PKG = 'com.sobbleme.galgelet'
PORT = 8765
ADB = shutil.which('adb') or 'adb'
OUT = 'e2e-out'
REPORT = {'checks': [], 'shots': []}


def adb(*a, check=True, timeout=120, binary=False):
    r = subprocess.run([ADB, *a], capture_output=True, timeout=timeout)
    if check and r.returncode != 0:
        raise RuntimeError(f'adb {" ".join(a)}: {r.stderr.decode(errors="replace")[:400]}')
    return r.stdout if binary else r.stdout.decode('utf-8', 'replace')


def ok(name, cond, info=''):
    REPORT['checks'].append({'name': name, 'ok': bool(cond), 'info': str(info)[:600]})
    print(('  ✓ ' if cond else '  ✗ ') + name + (f'  ({info})' if info else ''), flush=True)
    return bool(cond)


def shot(name):
    try:
        png = adb('exec-out', 'screencap', '-p', binary=True, timeout=30)
        p = os.path.join(OUT, f'{len(REPORT["shots"]) + 1:02d}-{name}.png')
        open(p, 'wb').write(png)
        REPORT['shots'].append(p)
    except Exception as e:
        print('  (screenshot failed:', e, ')')


# ---------- the test server ----------
class State:
    hits = {}          # path -> number of GETs
    done = {}          # path -> number of complete GETs
    done_at = {}       # path -> when its last complete GET ended
    cut_first = True   # cut the first GET of every file halfway
    slow = 0.0         # seconds to sleep per 64 KB (to make room for an interruption)
    apk_bump = 0       # report this versionCode in version.json (app update test)
    newer = None
    lock = threading.Lock()


class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass

    def end_headers(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()

    def do_GET(self):
        path = self.path.split('?')[0].lstrip('/')
        with State.lock:
            n = State.hits.get(path, 0) + 1
            State.hits[path] = n
        if path == 'test.apk' and State.newer:
            return self.send_file(State.newer, 'application/vnd.android.package-archive', cut=False)
        full = os.path.join(self.directory, path)
        if path == 'version.json' and os.path.isfile(full):
            j = json.load(open(full, encoding='utf-8'))
            if State.apk_bump:
                j['apk'] = State.apk_bump
            b = json.dumps(j).encode()
            self.send_response(200)
            self.send_header('Content-Type', 'application/json')
            self.send_header('Content-Length', str(len(b)))
            self.end_headers()
            self.wfile.write(b)
            return
        if not os.path.isfile(full):
            self.send_error(404)
            return
        self.send_file(full, self.guess_type(full), cut=State.cut_first and n == 1 and os.path.getsize(full) > 2000)

    def send_file(self, full, ctype, cut):
        size = os.path.getsize(full)
        self.send_response(200)
        self.send_header('Content-Type', ctype)
        self.send_header('Content-Length', str(size))
        self.end_headers()
        sent = 0
        with open(full, 'rb') as f:
            while True:
                b = f.read(65536)
                if not b:
                    break
                if cut and sent + len(b) > size // 2:
                    self.wfile.write(b[: max(0, size // 2 - sent)])
                    self.wfile.flush()
                    self.connection.shutdown(socket.SHUT_RDWR)  # the connection "drops" halfway
                    return
                self.wfile.write(b)
                sent += len(b)
                if State.slow:
                    time.sleep(State.slow)
        path = os.path.relpath(full, self.directory).replace(os.sep, '/')
        with State.lock:
            State.done[path] = State.done.get(path, 0) + 1
            State.done_at[path] = time.time()


def serve(site):
    Handler.extensions_map.update({'.js': 'text/javascript', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.json': 'application/json'})
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', PORT), functools.partial(Handler, directory=os.path.abspath(site)))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv


# ---------- Chrome DevTools over adb ----------
class Page:
    def __init__(self):
        import websocket  # pip install websocket-client
        self.ws = None
        self.id = 0
        self.websocket = websocket

    def connect(self, timeout=60):
        t0 = time.time()
        while time.time() - t0 < timeout:
            try:
                socks = re.findall(r'@(webview_devtools_remote_\d+)', adb('shell', 'cat', '/proc/net/unix'))
                pid = adb('shell', 'pidof', PKG, check=False).strip()
                want = [s for s in socks if s.endswith('_' + pid)] or socks
                if want:
                    adb('forward', 'tcp:9222', 'localabstract:' + want[-1])
                    pages = json.load(urllib.request.urlopen('http://127.0.0.1:9222/json', timeout=5))
                    pages = [p for p in pages if p.get('type') == 'page' and 'appassets' in p.get('url', '')]
                    if pages:
                        self.ws = self.websocket.create_connection(pages[0]['webSocketDebuggerUrl'], timeout=60, suppress_origin=True)
                        return True
            except Exception:
                pass
            time.sleep(1)
        return False

    def call(self, method, **params):
        self.id += 1
        me = self.id
        self.ws.send(json.dumps({'id': me, 'method': method, 'params': params}))
        while True:
            m = json.loads(self.ws.recv())
            if m.get('id') == me:
                if 'error' in m:
                    raise RuntimeError(f'{method}: {m["error"]}')
                return m.get('result', {})

    def js(self, expr, timeout=60):
        r = self.call('Runtime.evaluate', expression=expr, awaitPromise=True, returnByValue=True, timeout=timeout * 1000)
        if r.get('exceptionDetails'):
            raise RuntimeError('page error: ' + json.dumps(r['exceptionDetails'])[:400])
        return r.get('result', {}).get('value')

    def wait(self, expr, timeout=30, every=0.5):
        t0 = time.time()
        last = None
        while time.time() - t0 < timeout:
            try:
                last = self.js(expr, timeout=10)
                if last:
                    return last
            except Exception as e:
                last = str(e)
            time.sleep(every)
        return False

    def tap(self, selector):
        """a real touch (counts as a user gesture, like a finger), at the middle of the element"""
        r = self.js(f"(() => {{ const e = document.querySelector({json.dumps(selector)}); if (!e) return null; e.scrollIntoView({{block: 'center'}}); const b = e.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; }})()")
        if not r:
            return False
        x, y = r
        self.call('Input.dispatchTouchEvent', type='touchStart', touchPoints=[{'x': x, 'y': y}])
        self.call('Input.dispatchTouchEvent', type='touchEnd', touchPoints=[])
        time.sleep(0.15)
        return True

    def close(self):
        try:
            self.ws.close()
        except Exception:
            pass


def launch(extra=(), fresh=False):
    if fresh:
        adb('shell', 'pm', 'clear', PKG)
    adb('shell', 'am', 'force-stop', PKG)
    adb('shell', 'am', 'start', '-W', '-n', f'{PKG}/.MainActivity', '--es', 'remote', f'http://127.0.0.1:{PORT}/',
        '--es', 'apk', f'http://127.0.0.1:{PORT}/test.apk', *extra)
    # right after a restart the first debug socket can still belong to the closing app: connect again if it drops
    for n in range(3):
        p = Page()
        if not p.connect():
            raise RuntimeError('could not reach the WebView (debug socket)')
        if p.wait("document.readyState === 'complete' && !!window.Galgelet && !!window.GalgeletNative", 40 if n == 2 else 15):
            break
        p.close()
        time.sleep(2)
    return p


def saved_files():
    """the files the app has finished downloading, asked from the phone (debug build): site files of the update that is
    under way, and the recordings in its own list"""
    out = adb('shell', f"run-as {PKG} sh -c 'cd files && find site_tmp -type f 2>/dev/null; echo ==; cat voice.json 2>/dev/null'", check=False)
    files, _, voice = out.partition('==')
    names = [f.strip()[len('site_tmp/'):] for f in files.splitlines() if f.strip().startswith('site_tmp/')]
    names = [n for n in names if not n.endswith(('.part', '.w')) and n not in ('.v', 'version.json')]
    try:
        names += list(json.loads(voice or '{}'))
    except ValueError:
        pass
    return {n: 1 for n in names}


def info(p):
    return json.loads(p.js('GalgeletNative.info()'))


def version_code():
    m = re.search(r'versionCode=(\d+)', adb('shell', 'dumpsys', 'package', PKG))
    return int(m.group(1)) if m else 0


def ui_tap_text(words, timeout=40):
    """taps a button of a system screen (the package installer) by its text"""
    t0 = time.time()
    while time.time() - t0 < timeout:
        adb('shell', 'uiautomator', 'dump', '/sdcard/ui.xml', check=False, timeout=30)
        x = adb('shell', 'cat', '/sdcard/ui.xml', check=False)
        for w in words:
            m = re.search(r'text="' + re.escape(w) + r'"[^>]*?bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"', x, re.I)
            if m:
                a, b, c, d = map(int, m.groups())
                adb('shell', 'input', 'tap', str((a + c) // 2), str((b + d) // 2))
                return w
        time.sleep(1.5)
    return None


def explain(p):
    """what was on the screen when a system screen did not appear: said in the job's own log, no download needed"""
    try:
        print('   the app says:', p.js("(document.querySelector('#sheet.on .pan') || {}).innerText || 'no sheet open'").replace('\n', ' | ')[:500])
    except Exception as e:
        print('   the page does not answer:', repr(e)[:160])
    x = adb('shell', 'dumpsys', 'activity', 'activities', check=False)
    print('   in front:', ' · '.join(dict.fromkeys(m.strip()[:160] for m in re.findall(r'(?:topResumedActivity|mCurrentFocus|mFocusedApp)=.*', x))))
    d = adb('shell', 'uiautomator dump /sdcard/ui.xml 2>&1', check=False, timeout=30)
    x = adb('shell', 'cat', '/sdcard/ui.xml', check=False)
    print('   screen reader:', d.strip()[:160], '· texts:', [t for t in re.findall(r' text="([^"]+)"', x)][:25])
    for ln in adb('logcat', '-d', '-v', 'time', check=False, timeout=60).splitlines():
        if re.search(r'PackageInstaller|InstallStaging|Background activity|BAL_|apk-update|InstallReceiver|INSTALL_FAILED|ANR in', ln):
            print('   log:', ln[:260])


def make_old(site):
    """the clips inside the test APK become an older version: a lower version number, and a few files marked as
    different from the live ones (so the update really downloads them, through the cut connections)"""
    vp = os.path.join(site, 'version.json')
    j = json.load(open(vp, encoding='utf-8'))
    stale = [f for f in ('index.html', 'app.js', 'learn.js', 'data/g10.js') if f in j.get('sums', {})]
    j['v'] = '2000.01.01-1'
    for f in stale:
        j['sums'][f] = '000000000000'
    json.dump(j, open(vp, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    # app.js carries the same information (INFO) written in by build.sh
    ap = os.path.join(site, 'app.js')
    a = open(ap, encoding='utf-8').read()
    a2 = re.sub(r'(const INFO = \{"v":")[^"]*(")', r'\g<1>2000.01.01-1\2', a, count=1)
    if a2 == a:
        raise SystemExit('make-old: INFO not found in app.js')
    open(ap, 'w', encoding='utf-8').write(a2)
    print('older test copy:', j['v'], '· marked stale:', ', '.join(stale))


def save_log():
    try:
        open(os.path.join(OUT, 'logcat.txt'), 'w', encoding='utf-8').write(
            adb('logcat', '-d', '-b', 'crash', check=False, timeout=60) + '\n==== events ====\n' +
            adb('logcat', '-d', '-v', 'time', '-b', 'events', check=False, timeout=60) + '\n==== main ====\n' +
            adb('logcat', '-d', '-v', 'time', check=False, timeout=60))
    except Exception as e:
        print('  (log failed:', e, ')')


def main():
    global OUT
    ap = argparse.ArgumentParser()
    ap.add_argument('--apk', required=True)
    ap.add_argument('--newer', required=True)
    ap.add_argument('--site', default='.')
    ap.add_argument('--out', default='e2e-out')
    a = ap.parse_args()
    OUT = a.out
    os.makedirs(OUT, exist_ok=True)
    site_v = json.load(open(os.path.join(a.site, 'version.json'), encoding='utf-8'))
    V, CLIPS = site_v['v'], site_v['clips']
    State.newer = os.path.abspath(a.newer)
    srv = serve(a.site)
    adb('wait-for-device')
    adb('install', '-r', '-t', a.apk, timeout=300)
    adb('reverse', f'tcp:{PORT}', f'tcp:{PORT}')
    adb('shell', 'pm', 'grant', PKG, 'android.permission.POST_NOTIFICATIONS', check=False)
    adb('shell', 'settings', 'put', 'global', 'window_animation_scale', '0', check=False)
    # Play Services on a fresh emulator restarts itself a few minutes after the start (it updates its modules), and Android
    # then closes every app that is using its fonts at that moment. That is not what this test is about: switch it off
    adb('shell', 'pm', 'disable-user', '--user', '0', 'com.google.android.gms', check=False)
    adb('logcat', '-G', '8M', check=False)
    adb('logcat', '-c', check=False)
    print(f'site {V} · {CLIPS} clips', flush=True)

    # 1. it opens
    print('1. launch', flush=True)
    p = launch(['--ez', 'noauto', 'true'], fresh=True)
    I = info(p)
    ok('the app opens and the page loads', p.js("!document.querySelector('#start').hidden"), I)
    ok('bundled clips are the older test copy', I.get('site', '').startswith('2000'), I.get('site'))
    time.sleep(1.5)
    shot('start')

    # 2. the ⟳ button, with every first download cut halfway
    print('2. update button', flush=True)
    State.hits.clear(); State.done.clear(); State.done_at.clear(); State.cut_first = True
    ok('⟳ button is there', p.tap('#start .ab [data-a=upd]'))
    ok('the update sheet opens', p.wait("!!document.querySelector('#sheet.on [data-go]')", 20))
    shot('update-sheet')
    p.tap('#sheet [data-go]')
    time.sleep(1.2)
    shot('update-progress')
    p.close()
    p = Page()
    t0 = time.time()
    reloaded = False
    while time.time() - t0 < 120:
        try:
            if p.connect(10) and p.wait('!!window.GalgeletNative && JSON.parse(GalgeletNative.info()).site', 5):
                if info(p).get('site') == V:
                    reloaded = True
                    break
        except Exception:
            pass
        time.sleep(1)
    cut = sorted(k for k, n in State.hits.items() if n >= 2 and k not in ('version.json',))
    ok('the update installed itself and the app reloaded on the new version', reloaded, f'{time.time() - t0:.0f}s')
    ok('dropped connections were retried (each file cut once, then completed)', cut and all(State.done.get(k, 0) >= 1 for k in cut), ', '.join(cut[:8]))
    p.wait("document.readyState === 'complete' && !!window.Galgelet", 30)
    n_clips = p.js('Galgelet.VIDEOS.length')
    ok('all the new clips are there', n_clips == CLIPS, f'{n_clips} of {CLIPS}')
    time.sleep(1.5)
    shot('after-update')

    # 3. an update interrupted by closing the app continues where it stopped
    print('3. resume after closing the app', flush=True)
    p.close()
    State.hits.clear(); State.done.clear(); State.done_at.clear(); State.cut_first = False; State.slow = 2.0
    p = launch(['--ez', 'noauto', 'true'], fresh=True)
    p.tap('#start .ab [data-a=upd]')
    p.wait("!!document.querySelector('#sheet.on [data-go]')", 20)
    p.tap('#sheet [data-go]')
    t0 = time.time()
    # two files are in, the big ones (index.html, data/g10.js) are still on their way: close the app now
    while time.time() - t0 < 60 and len(State.done) < 2:
        time.sleep(0.2)
    time.sleep(1)
    # what the phone itself has saved (the server ending is not enough: the last bytes may still be on their way)
    first = saved_files()
    p.close()
    adb('shell', 'am', 'force-stop', PKG)
    State.slow = 0
    time.sleep(1)
    State.hits.clear(); State.done.clear(); State.done_at.clear()
    p = launch(['--ez', 'noauto', 'true'])
    p.tap('#start .ab [data-a=upd]')
    p.wait("!!document.querySelector('#sheet.on [data-go]')", 20)
    p.tap('#sheet [data-go]')
    p.close()
    p = Page()
    t0 = time.time()
    done = False
    while time.time() - t0 < 90:
        try:
            if p.connect(10) and info(p).get('site') == V:
                done = True
                break
        except Exception:
            pass
        time.sleep(1)
    # app.js has no fingerprint of its own (it carries the version's details), so the app always takes it again
    again = [k for k in first if k not in ('version.json', 'app.js') and State.hits.get(k)]
    ok('the update finished after the app was closed mid-download', done)
    ok('files finished before closing were not downloaded again', 0 < len([k for k in first if k != 'app.js' and not k.startswith('voice/')]) < 3 and not again,
       f'finished before: {sorted(first)}, again: {again}')

    # 4. background update: nothing pressed, switched in on the start screen
    print('4. background update', flush=True)
    p.close()
    State.hits.clear(); State.done.clear(); State.done_at.clear(); State.cut_first = True
    p = launch(fresh=True)
    p.close()
    p = Page()
    t0 = time.time()
    bgok = False
    while time.time() - t0 < 90:
        try:
            if p.connect(10) and info(p).get('site') == V:
                bgok = True
                break
        except Exception:
            pass
        time.sleep(1)
    ok('a new version downloads and switches in by itself', bgok, f'{time.time() - t0:.0f}s')
    p.wait("document.readyState === 'complete' && !!window.Galgelet", 30)
    time.sleep(1)
    shot('whats-new')

    # 5. a clip plays: scenes, captions, music, voice
    print('5. playing a clip', flush=True)
    p.js("document.querySelector('#sheet.on [data-x]') && document.querySelector('#sheet.on [data-x]').click()")
    time.sleep(0.6)
    p.js("Galgelet.store.set('narration', 'auto')")
    p.tap('#sGrades button[data-g="11"]') or p.tap('#sGrades button')
    time.sleep(0.6)
    rec = p.js("Object.keys(window.GALGELET_AUDIO || {})[0] || ''")
    if rec:
        # open a topic that has a recorded clip
        p.js(f"(() => {{ const v = Galgelet.byId[{json.dumps(rec)}]; const b = [...document.querySelectorAll('#subs button[data-topic]')].find(b => b.dataset.topic === v.topic && b.dataset.sub === v.sub); (b || document.querySelector('#subs button[data-topic]')).setAttribute('data-e2e', '1'); }})()")
        p.tap('[data-e2e]') or p.tap('#subs button[data-topic]')
    else:
        p.tap('#subs button[data-topic]')
    ok('a topic opens the clips', p.wait("!!document.querySelector('.card .stage') && document.querySelector('#start').hidden && document.querySelector('#browse').hidden", 15))
    if rec:
        p.js(f"Galgelet.play([{json.dumps(rec)}], 'e2e')")  # the topic tap above was the person's touch that allows sound
        time.sleep(0.5)
    if p.js("!!document.querySelector('.card.paused')"):
        p.tap('.card')  # paused: one touch plays
    caps, scenes, heard = set(), set(), []
    for k in range(16):
        time.sleep(1)
        now = p.js('Galgelet.now') or {}
        caps.add(p.js("(() => { const c = [...document.querySelectorAll('.card')].find(c => c.dataset.id === Galgelet.now.id); return c ? c.querySelector('.cap').textContent : ''; })()"))
        scenes.add(now.get('si'))
        heard.append(now)
        if k in (2, 7, 12):
            shot(f'clip-{k}')
    st = p.js('GalgeletSound.state()')
    lv = max(p.js('GalgeletSound.meter()') for _ in range(5))
    ok('captions change while the clip plays', len(caps - {''}) >= 3, len(caps))
    ok('the scenes advance', len(scenes) >= 2, len(scenes))
    ok('music is on and playing from its file', st and st.get('playing') and st.get('file'), st)
    ok('sound is really coming out of the page (music level)', lv > -60, f'{lv} dBFS')
    if rec:
        vs = json.loads(p.js('GalgeletNative.voiceStatus()'))
        ok('the recorded voice was fetched and kept on the phone', vs.get('have', 0) >= 1, vs)
        ok('the recorded voice plays (and moves forward)', any(h.get('audio') for h in heard) and max(h.get('t', 0) for h in heard) > 3, heard[-1])
    shot('clip-end')

    # 6. updating the app itself
    print('6. app update', flush=True)
    p.close()
    adb('shell', 'appops', 'set', PKG, 'REQUEST_INSTALL_PACKAGES', 'allow', check=False)
    State.apk_bump = 99; State.cut_first = False
    p = launch(['--ez', 'noauto', 'true'])
    for _ in range(4):
        if p.js("!document.querySelector('#start').hidden || !document.querySelector('#browse').hidden"):
            break
        adb('shell', 'input', 'keyevent', '4')  # back, out of the clip
        time.sleep(0.8)
    shot('apk-start')
    ok('a saved grade opens the topics screen', p.js("!document.querySelector('#browse').hidden && document.querySelector('#start').hidden"))
    p.tap('#browse .ab [data-a=upd]')
    ok('the sheet offers the new app version', p.wait("!!document.querySelector('#sheet.on [data-apk]')", 20))
    shot('apk-offer')
    p.tap('#sheet [data-apk]')
    word = ui_tap_text(['Update', 'Install', 'עדכון', 'התקנה'], 60)
    shot('apk-confirm')
    if not word:
        explain(p)
    ok("Android's install screen appeared and was confirmed", word, word)
    t0 = time.time()
    vc = 0
    while time.time() - t0 < 90:
        vc = version_code()
        if vc == 99:
            break
        time.sleep(2)
    ok('the new app version is installed', vc == 99, f'versionCode {vc}')

    srv.shutdown()
    save_log()
    failed = [c for c in REPORT['checks'] if not c['ok']]
    REPORT['ok'] = not failed
    json.dump(REPORT, open(os.path.join(OUT, 'report.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(f"\n{len(REPORT['checks']) - len(failed)}/{len(REPORT['checks'])} checks passed")
    sys.exit(1 if failed else 0)


if __name__ == '__main__':
    if len(sys.argv) == 3 and sys.argv[1] == 'make-old':
        make_old(sys.argv[2])
        sys.exit(0)
    try:
        main()
    except Exception as e:
        ok('the test ran to the end', False, repr(e))
        os.makedirs(OUT, exist_ok=True)
        try:
            shot('crash')
        except Exception:
            pass
        save_log()
        # say in the job's own log where it stopped and what the phone reported
        import traceback
        traceback.print_exc()
        try:
            crash, _, rest = open(os.path.join(OUT, 'logcat.txt'), encoding='utf-8').read().partition('==== events ====')
            events, _, rest = rest.partition('==== main ====')
            print('--- crash log ---\n' + '\n'.join(crash.splitlines()[:60]))
            # who started, restarted or stopped the app (Android's own record)
            seen = [l for l in events.splitlines() if re.search(r'configuration_changed|am_low_memory|(am|wm)_\w+.*(galgelet|webview|sandboxed)', l, re.I)]
            print('--- events ---\n' + '\n'.join(l[:230] for l in seen[-90:]))
            seen = [l for l in rest.splitlines() if re.search(r'galgelet|chromium|cr_|render.?process|lowmemorykiller|ANR in|Process .* has died|Config changes|Slow ', l, re.I) and 'AppsFilter' not in l]
            print('--- last lines about the app ---\n' + '\n'.join(l[:230] for l in seen[-90:]), flush=True)
        except Exception as x:
            print('no phone log:', x)
        json.dump(REPORT, open(os.path.join(OUT, 'report.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
        sys.exit(1)
