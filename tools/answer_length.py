# Measures how often the right answer of a quiz question is the longest one (students learn to guess by length).
#   python tools/answer_length.py [folder with data/]            summary, exit code 1 when over the target (40%)
#   python tools/answer_length.py . --list                       every question where the right answer is the longest
#   python tools/answer_length.py . --tsv out.tsv                all questions, for editing
# Length = visible characters. "Longest" = strictly longer than every other answer.
import re, sys, glob, os, collections
TARGET = 40
STR = r"'((?:[^'\\]|\\.)*)'"

def questions(root):
    for f in sorted(glob.glob(os.path.join(root, 'data', '*.js'))):
        if os.path.basename(f) in ('audio.js', 'practice.js', 'selfcheck.js'): continue
        s = open(f, encoding='utf-8').read()
        ids = [(m.start(), m.group(1), m.group(2)) for m in re.finditer(r"\{\s*id:'([\w-]+)',\s*sub:'(\w+)'", s)]
        for m in re.finditer(r"\{q:" + STR + r",\s*a:\[((?:" + STR + r",?\s*)+)\],\s*c:(\d+),\s*why:" + STR, s):
            own = [x for x in ids if x[0] < m.start()][-1]
            a = [x.replace("\\'", "'") for x in re.findall(STR, m.group(2))]
            yield dict(file=os.path.basename(f), clip=own[1], sub=own[2], q=m.group(1), a=a, c=int(m.group(4)), why=m.group(5))

def longest(q): L = [len(x.strip()) for x in q['a']]; return all(L[q['c']] > n for i, n in enumerate(L) if i != q['c'])
def shortest(q): L = [len(x.strip()) for x in q['a']]; return all(L[q['c']] < n for i, n in enumerate(L) if i != q['c'])

if __name__ == '__main__':
    args = [a for a in sys.argv[1:] if not a.startswith('--') and not a.endswith('.tsv')]
    Q = list(questions(args[0] if args else '.')); n = len(Q)
    bad = [q for q in Q if longest(q)]; pct = 100 * len(bad) / n
    print(f'{n} questions. The right answer is the longest in {len(bad)} ({pct:.0f}%, target: up to {TARGET}%), the shortest in {sum(map(shortest, Q))}.')
    by = collections.Counter(q['sub'] for q in Q); b2 = collections.Counter(q['sub'] for q in bad)
    print('  by subject: ' + ' · '.join(f'{k} {b2[k]}/{by[k]}' for k in by))
    print('  place of the right answer: ' + ' · '.join(f'{i + 1}: {c}' for i, c in sorted(collections.Counter(q['c'] for q in Q).items())))
    far = [q for q in bad if len(q['a'][q['c']]) > 1.5 * max(len(x) for i, x in enumerate(q['a']) if i != q['c'])]
    print(f'  right answer more than 1.5 times longer than any other: {len(far)}')
    if '--list' in sys.argv:
        for q in bad: print(f"{q['clip']}: {q['q']}  ✓{q['a'][q['c']]}  ✗" + '  ✗'.join(x for i, x in enumerate(q['a']) if i != q['c']))
    out = [a for a in sys.argv[1:] if a.endswith('.tsv')]
    if out: open(out[0], 'w', encoding='utf-8').write('\n'.join('\t'.join([q['clip'], str(q['c']), q['q'], *q['a']]) for q in Q))
    sys.exit(pct > TARGET)
