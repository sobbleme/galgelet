"""Makes a folder to release from while the recordings of new texts are still being made: a clip whose new text is recorded
goes in with the new text and recording; a clip that waits keeps the text AND the recording that are live now, so that no
clip falls back to the phone's voice. Nothing in the project itself is changed.
usage: python mix_ready.py <project> <site-repo> <stage folder> <held ids> --rec <folder of record.py>"""
import json, os, re, shutil, subprocess, sys
W, R, T = (os.path.abspath(x) for x in sys.argv[1:4]); held = sys.argv[4].split(",")
sys.path.insert(0, sys.argv[sys.argv.index("--rec") + 1])
import record
live = lambda f, raw=False: (lambda b: b if raw else b.decode("utf-8"))(subprocess.run(["git", "-C", R, "show", "main:" + f], capture_output=True, check=True).stdout)
rd = lambda p: open(p, encoding="utf-8", newline="").read()
def audio(s):
    a = s.index("window.GALGELET_AUDIO = ") + len("window.GALGELET_AUDIO = ")
    man, end = json.JSONDecoder().raw_decode(s, a)
    return s[:a], man, s[end:]
head, new, tail = audio(rd(W + "/data/audio.js")); _, old, _ = audio(live("data/audio.js"))
clips = {v["id"]: v for v in record.load_clips(W)}
h = lambda v: record.fnv(record.scene_text(v))
ready = {i for i, v in clips.items() if i in new and new[i]["h"] == h(v)}
if os.path.isdir(T): shutil.rmtree(T)
os.makedirs(T + "/data"); os.makedirs(T + "/voice")
for d in ("appsrc", "audio"): shutil.copytree(os.path.join(W, d), os.path.join(T, d))
for f in ("learn.js", "data/practice.js", "data/selfcheck.js"): shutil.copy2(os.path.join(W, f), os.path.join(T, f))
cut = lambda s: re.split(r"(?=\{id:')", s)
cid = lambda x: re.match(r"\{id:'([^']+)'", x).group(1)
kept = []
for f in ("g10", "g11", "g12", "lashon", "lit"):
    a, b = cut(rd(f"{W}/data/{f}.js").replace("\r\n", "\n")), cut(live(f"data/{f}.js").replace("\r\n", "\n"))
    assert a[0] == b[0] and [cid(x) for x in a[1:]] == [cid(x) for x in b[1:]], f
    out = [a[0]]
    for x, y in zip(a[1:], b[1:]):
        i = cid(x); use = i in ready or i in held or x == y
        out.append(x if use else y)
        if not use: kept.append(i)
    open(f"{T}/data/{f}.js", "w", encoding="utf-8", newline="\n").write("".join(out))
# index.html: a drawing's waiting word belongs to the text it waits in
page = rd(W + "/index.html").replace("\r\n", "\n")
for i, n, o in (("newton", "say9('נעצר'", "say9('נעצרה'"), ("trace", "[['s', 0], ['הלולאה', 1], ['בכל', 2], ['מדפיסים', 3]]", "[['s', 0], ['לולאה', 1], ['בכל', 2], ['ובסוף', 3]]")):
    assert page.count(n) == 1, (i, page.count(n))
    if i in kept: page = page.replace(n, o); assert live("index.html").count(o) == 1, i
open(T + "/index.html", "w", encoding="utf-8", newline="\n").write(page)
man = {}
for i in clips:
    src = new if i in ready else old
    if i not in src or i in held: continue
    man[i] = src[i]
    for e in (".mp3", ".q.mp3"):
        if i in ready: shutil.copy2(f"{W}/voice/{i}{e}", f"{T}/voice/{i}{e}")
        else: open(f"{T}/voice/{i}{e}", "wb").write(live(f"voice/{i}{e}", True))
for f in ("_ok.mp3", "_no.mp3"): shutil.copy2(f"{W}/voice/{f}", f"{T}/voice/{f}")
open(T + "/data/audio.js", "w", encoding="utf-8", newline="\n").write(head + json.dumps({k: man[k] for k in sorted(man)}, ensure_ascii=False, separators=(",", ":")) + tail)
# the project may have moved on while we copied: the copies must still be the recordings the list describes
_, again, _ = audio(rd(W + "/data/audio.js"))
assert all(again[i] == new[i] for i in ready if i in man), "a recording changed while copying: run it again"
print(json.dumps({"new": sorted(ready - set(held)), "held (new text, no recording)": [i for i in held if i in clips], "kept as live": len(kept), "recorded": len(man), "clips": len(clips)}, ensure_ascii=False))
