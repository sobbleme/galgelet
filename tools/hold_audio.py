"""Leaves some recordings out of a build: those clips use the phone's voice until the recording is approved.
usage: python hold_audio.py <build folder> id1,id2,..."""
import json, sys
out, ids = sys.argv[1], [x for x in sys.argv[2].split(",") if x]
p = out + "/data/audio.js"
s = open(p, encoding="utf-8").read()
a = s.index("window.GALGELET_AUDIO = ") + len("window.GALGELET_AUDIO = ")
man, end = json.JSONDecoder().raw_decode(s, a)
gone = [i for i in ids if man.pop(i, None) is not None]
if gone:
    open(p, "w", encoding="utf-8", newline="").write(s[:a] + json.dumps(man, ensure_ascii=False, separators=(",", ":")) + s[end:])
print("held back:", ", ".join(gone) or "none")
