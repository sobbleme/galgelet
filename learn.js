/* גלגלת — learning tools, on top of the player (window.Galgelet). Loaded on the website, inside Claude and in the app.
   - 📝 Summary: write what you learned, and see which topics of the clips you mentioned and which you did not.
     (It does not check whether what you wrote is true, and the texts on the screen say so.)
   - 🔁 Mistakes review: every quiz question you got wrong comes back after 1, 3, 7 and 14 days, with its scene.
   - 🔥 Daily goal + streak (and, in the Android app, a daily reminder and a home-screen widget).
   - 🔍 Search · ⭐ Saved moments · 📅 Bagrut countdown and daily plan · 🧮 Formula cards · ✍️ Bagrut-style practice · 💾 Backup.
   Everything works offline: the summary tool compares your words with the clips' own content (no AI service needed).
   Inside Claude, an extra "deep check" asks Claude itself (the page's `sample` capability). */
(() => {
'use strict';
const G = window.Galgelet;
if (!G) return;
const {store, esc, bdi, VIDEOS, SUB, GRADES, byId} = G;
const qs = G.qs;
const $ = s => document.querySelector(s);
const DAY = 864e5;
const NATIVE = window.GalgeletNative || null;
const nat = (m, ...a) => { try { if (NATIVE && typeof NATIVE[m] === 'function') return NATIVE[m](...a) ?? true; } catch (e) {} return false; };
const ymd = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const addDays = (s, n) => { const [y, m, d] = s.split('-').map(Number); return ymd(new Date(y, m - 1, d + n)); };
const daysBetween = (a, b) => Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / DAY);
const say = msg => G.toast(msg);

/* ---------- look ---------- */
const css = document.createElement('style');
css.textContent = `
#fire{flex:none;background:#ff6b2c;color:#fff;font-weight:900;border-radius:99px;padding:8px 10px;font-size:14px;border:0;min-height:40px}
#tools{margin:0 0 16px}
#tools .srch{display:flex;gap:8px;align-items:center;background:#fff;border-radius:16px;padding:0 14px;min-height:52px;margin-bottom:10px}
#tools .srch input{flex:1;border:0;background:none;font:inherit;font-size:17px;color:#111;min-height:50px;outline:none}
#tools .srch span{font-size:20px}
#qres{display:grid;gap:8px;margin-bottom:12px}
#qres:empty{display:none}
#qres button,.lp .row{display:flex;align-items:center;gap:10px;width:100%;border:0;border-radius:14px;background:#ffffff14;padding:10px 12px;text-align:start;min-height:56px;color:#fff}
#qres i,.lp .row i{flex:none;width:12px;height:12px;border-radius:50%;background:var(--c)}
#qres b,.lp .row b{display:block;font-size:16px;font-weight:800;line-height:1.25}
#qres small,.lp .row small{display:block;font-size:13px;opacity:.75}
#qres .x{flex:1}
.tl{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.tl button{position:relative;border:0;border-radius:18px;background:#ffffff14;color:#fff;text-align:start;padding:12px 14px;min-height:86px;display:flex;flex-direction:column;justify-content:space-between;gap:4px;overflow:hidden}
.tl button b{font-size:16px;font-weight:900;line-height:1.2}
.tl button small{font-size:13px;opacity:.8;line-height:1.3}
.tl button em{font-style:normal;font-size:24px;line-height:1}
.tl button.hot{background:var(--y);color:#111}
.tl button.wide{grid-column:1/-1;min-height:64px;flex-direction:row;align-items:center;justify-content:flex-start;gap:12px}
.tl button.wide .pb{flex:1;min-width:60px;height:8px}.tl button.wide b,.tl button.wide small{white-space:nowrap}
#tools .more{display:flex;align-items:center;gap:10px;width:100%;min-height:52px;margin-top:10px;padding:8px 14px;border:0;border-radius:16px;background:#ffffff14;color:#fff;text-align:start}
#tools .more b{font-size:16px;font-weight:900;white-space:nowrap}#tools .more small{flex:1;font-size:13px;opacity:.8;line-height:1.3}
#tools .more i{width:10px;height:10px;border:solid #fff;border-width:0 3px 3px 0;transform:translateY(-3px) rotate(45deg);transition:transform .2s;flex:none}#tools .more[aria-expanded=true] i{transform:translateY(3px) rotate(225deg)}
#tlMore{margin-top:10px}
@media (min-width:700px){.tl{grid-template-columns:repeat(4,1fr)}.tl button.wide{grid-column:span 2;min-height:86px}#tlMore{grid-template-columns:repeat(auto-fit,minmax(170px,1fr))}#qres{grid-template-columns:1fr 1fr}#lp .lp{max-width:640px;padding-inline:28px}}
.tl .cnt{position:absolute;top:10px;inset-inline-end:10px;background:#ff3b30;color:#fff;font-weight:900;font-size:13px;border-radius:99px;padding:1px 8px}
.tl .pb{height:6px;border-radius:3px;background:#ffffff33;overflow:hidden}.tl .pb i{display:block;height:100%;background:#ff6b2c;border-radius:3px}
.tl button.hot .pb{background:#0002}
#lp{position:fixed;inset:0;z-index:40;display:flex;justify-content:center;background:#000c;opacity:0;pointer-events:none;transition:opacity .2s}
#lp.on{opacity:1;pointer-events:auto}
.lp{width:100%;max-width:460px;height:100%;overflow-y:auto;background:#141210;color:#fff;padding:max(14px,env(safe-area-inset-top)) 16px max(28px,env(safe-area-inset-bottom));transform:translateY(24px);transition:transform .22s}
#lp.on .lp{transform:none}
.lp-h{position:sticky;top:-14px;z-index:2;display:flex;align-items:center;gap:10px;background:#141210;padding:10px 0;margin-bottom:6px}
.lp-h h2{flex:1;margin:0;font-size:24px;font-weight:900;line-height:1.15}
.lp-h button{flex:none;border:0;border-radius:50%;width:44px;height:44px;background:#ffffff1f;color:#fff;font-size:22px;font-weight:800}
.lp h3{margin:18px 0 8px;font-size:17px;font-weight:900;color:var(--y)}
.lp p{margin:6px 0;font-size:15px;line-height:1.5;opacity:.9}
.lp .note{font-size:13px;opacity:.65}
.lp .btn{display:block;width:100%;border:0;border-radius:16px;background:var(--y);color:#111;min-height:54px;font-size:17px;font-weight:900;margin-top:12px;padding:0 14px}
.lp .btn.alt{background:#ffffff1f;color:#fff}
.lp .btn:disabled{opacity:.55}
.lp .chips{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}
.lp .chips span,.lp .chips button{border:0;border-radius:99px;background:#ffffff1a;color:#fff;padding:4px 12px;font-size:13px;font-weight:700;min-height:32px}
.lp .chips button[aria-pressed=true]{background:var(--y);color:#111}
.lp textarea{width:100%;min-height:190px;border:2px solid #ffffff33;border-radius:16px;background:#0b0a09;color:#fff;font:inherit;font-size:17px;line-height:1.55;padding:12px 14px;resize:vertical}
.lp textarea:focus{outline:none;border-color:var(--y)}
.lp .wc{font-size:13px;opacity:.65;text-align:end}
.lp .big{font-size:56px;font-weight:900;line-height:1;color:var(--y)}
.lp .res{display:grid;gap:8px;margin-top:8px}
.lp .res div{border-radius:14px;padding:10px 12px;background:#ffffff12;font-size:15px;line-height:1.45}
.lp .res .ok{border-inline-start:6px solid #1f9d55}.lp .res .miss{border-inline-start:6px solid #ff9f1a}.lp .res .bad{border-inline-start:6px solid #ff3b30;background:#ff3b301f}.lp .res .nb{background:#ffd60a26;border:2px solid #ffd60a80}
.lp .res b{font-weight:800}
.lp .opt{display:block;width:100%;border:2px solid #ffffff59;background:#ffffff14;color:#fff;border-radius:14px;padding:12px 14px;text-align:start;font-size:17px;font-weight:600;min-height:52px;margin-top:8px}
.lp .opt.right{background:#1f9d55;border-color:#1f9d55}.lp .opt.wrong{background:#c0392b;border-color:#c0392b}
.lp .why{background:#ffffff14;border-radius:12px;padding:10px 14px;margin-top:10px;font-size:15px;line-height:1.45}
.lp .why:empty{display:none}
.lp .pr{border-radius:16px;background:#ffffff12;padding:8px 12px 12px;margin-top:10px}.lp .pr small{display:block;font-size:13px;opacity:.75;margin-top:4px}
.lp .pr .no{display:block;margin:6px auto -4px;border:0;background:none;color:#fff;opacity:.8;font-size:14px;font-weight:700;text-decoration:underline;min-height:44px;padding:0 16px}
.lp .pr .opt:disabled{opacity:1}.lp .pr .opt.right::before{content:'✓ '}.lp .pr .opt.wrong::before{content:'✗ '}
.rv{border-radius:18px;background:repeating-conic-gradient(from 4deg at 50% 36%,#ffffff12 0 8deg,#0000 8deg 16deg),var(--c);padding:12px;margin:8px 0;overflow:hidden}
.rv .vis svg{max-height:22vh}.rv .vis.stg{width:100%;margin:0}.rv .big{font-size:22px!important}.rv .txt{gap:4px}
.rv .sayt{font-size:14px;line-height:1.45;background:#0006;border-radius:10px;padding:8px 10px;margin-top:8px}
.fc{perspective:900px;margin:10px 0}
.fc button{position:relative;width:100%;min-height:210px;border:0;background:none;padding:0;color:#111;transform-style:preserve-3d;transition:transform .45s cubic-bezier(.3,.8,.3,1)}
.fc button.flip{transform:rotateY(180deg)}
.fc .face{position:absolute;inset:0;border-radius:22px;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:8px;padding:18px;backface-visibility:hidden;-webkit-backface-visibility:hidden;box-shadow:0 6px 0 #0006}
.fc .front{background:var(--y)}.fc .back{background:#fff;transform:rotateY(180deg)}
.fc .face small{font-size:13px;font-weight:800;opacity:.6}
.fc .face b{font-size:22px;font-weight:900;line-height:1.25;text-align:center}
.fc .fm{direction:ltr;unicode-bidi:isolate;font:800 clamp(17px,5vw,23px)/1.45 'Rubik',system-ui,sans-serif;text-align:center;white-space:pre-line}
.fc .face p{margin:0;font-size:14px;opacity:.75;color:#111;text-align:center}
.lp .two{display:flex;gap:8px}.lp .two .btn{flex:1}
.lp .step{border-radius:14px;background:#ffffff12;padding:10px 12px;margin-top:8px;font-size:16px;line-height:1.5;animation:lpin .3s both}
.lp .step b{color:var(--y)}
.lp .ltr{direction:ltr;unicode-bidi:isolate;display:inline-block}
@keyframes lpin{from{opacity:0;transform:translateY(8px)}}
.lp input[type=date],.lp select{font:inherit;font-size:16px;border:0;border-radius:12px;background:#fff;color:#111;min-height:44px;padding:0 10px}
.lp .er{display:flex;align-items:center;gap:10px;background:#ffffff12;border-radius:14px;padding:8px 12px;margin-top:8px}
.lp .er span{flex:1;font-weight:800}
.lp .er small{display:block;font-weight:600;opacity:.7;font-size:12px}
.lp .lack{margin:6px 0 0;padding:8px 12px;border-radius:12px;background:#ffd60a26;font-size:14px;line-height:1.4;opacity:1}
.lp label.sw{display:flex;align-items:center;gap:10px;background:#ffffff12;border-radius:14px;padding:10px 12px;margin-top:8px;min-height:52px}
.lp label.sw span{flex:1}
.lp label.sw input[type=checkbox],.lp label.sw input[type=radio]{width:22px;height:22px;accent-color:#ffd60a}
@media (prefers-reduced-motion:reduce){.fc button{transition:none}}
`;
document.head.appendChild(css);

/* ---------- Hebrew text matching ---------- */
const STOP = new Set(('של את על עם זה זאת זו הוא היא הם הן אני אתה את אנחנו אתם לא כן גם רק כל יש אין היה הייתה היו להיות אבל או כי אם אז כמו מה מי איך למה כש עוד כבר אחד אחת שני שתי ' +
  'יותר פחות מאוד הכי בין אחרי לפני תוך עד אל כך ככה פה שם אלה אלו שלו שלה שלהם שלהן אותו אותה אותם הזה הזאת אחר אחרת כלומר למשל בעצם פשוט אפילו דבר משהו נכון טוב רגע ' +
  'ועכשיו עכשיו תמיד אף בגלל לכן ולכן איזה כמה היום אצל ממש צריך אפשר שלנו אותנו להם לו לה לי לך זהו וזה וגם שהוא שהיא שזה מאשר כדי מתוך לפי בתוך ואז עצמו עצמה ' +
  'סרטון בסרטון למדתי למדנו לומדים אומר אומרת אומרים שאומר היה הייתי אנו כאן הנה ככל לגבי בערך המון הרבה מעט ביותר שבו שבה שבהם עליו עליה ממנו ממנה מהם בו בה בהם שם').split(' '));
const FIN = {'ך': 'כ', 'ם': 'מ', 'ן': 'נ', 'ף': 'פ', 'ץ': 'צ'};
const norm = t => String(t || '').replace(/[\u0591-\u05C7]/g, '').replace(/[ךםןףץ]/g, c => FIN[c]).toLowerCase();
const sfxNorm = w => w.length > 4 && /(ימ|ות)$/.test(w) ? w.slice(0, -2) : w.length > 3 && /ה$/.test(w) ? w.slice(0, -1) : w;
const words = t => norm(t).split(/[^\u05d0-\u05eaa-z0-9]+/).filter(w => w.length >= 2 && !STOP.has(w));
const yearsIn = t => (String(t).match(/\b(1[0-9]{3}|20[0-9]{2})\b/g) || []).map(Number);
let IDF = null;
function idf() {
  if (IDF) return IDF;
  const df = new Map(); let N = 0;
  VIDEOS.forEach(v => v.s.forEach(sc => { N++; new Set(words([sc.say, sc.big, sc.k].join(' ')).map(sfxNorm)).forEach(w => df.set(w, (df.get(w) || 0) + 1)); }));
  IDF = {N, get: w => Math.log((N + 1) / ((df.get(w) || 0) + 1)) + .2};
  return IDF;
}
const sentences = t => String(t).split(/[.!?\n]+|,\s*(?=ו)/).map(x => x.trim()).filter(x => x.length > 3);

/* --- finding the topics a summary mentions ---
   This only says WHICH topics of the clips appear in the text. It does not know whether what was written about them is
   true (a summary and its exact opposite use the same words), and the texts on the screen promise no more than that.
   Students write in their own words, so words are compared by their core: without prefixes, endings and the letters ו/י
   that come and go ("התנגדו" ~ "התנגדות", "פיצוי" ~ "פיצויים"), plus a short list of words that say the same thing. */
const SUFX = ['יהמ', 'יהנ', 'יות', 'תיו', 'ימ', 'ינ', 'ות', 'ית', 'יו', 'יה', 'נו', 'תי', 'תמ', 'המ', 'ה', 'ו', 'ת', 'י', 'נ'];
const SAME = ['כספ כספימ פיצוי פיצויימ שילומימ מימונ תשלומ', 'בעד תמכ תמכה תומכימ תמיכה צידד', 'נגד התנגד התנגדו התנגדות מתנגד', 'הסכמ חוזה אמנה', 'נרצח רצח רצחו השמדה השמידו מוות מתו נהרגו',
  'עני עניימ אביונ עושקימ', 'מוסר מוסרי צדק', 'פולחנ קורבנות קורבנ טקסימ', 'כלכלי כלכלה כלכלית אבטלה מובטלימ', 'חיובי פלוס', 'שלילי מינוס', 'עירוי אינפוזיה', 'נמס מומס תמיסה התמוסס', 'משכנע שכנוע לשכנע',
  'טענה עמדה', 'נימוק נימוקימ סיבה', 'מהירות מהר', 'כפל מכפלה כפול', 'חיבור סכומ ועוד', 'חיסור הפרש פחות', 'גזרה גזירה נגזרת', 'לחימה נלחמו קרב קרבות להילחמ', 'גירוש גורשו גירשו', 'מולדת ארצ', 'מפלגה מפלגות', 'בחירות הצביעו קולות',
  'דמוקרטיה דמוקרטי', 'משל נמשל', 'פרשנות פרשנויות לפרש', 'סגור סגורימ חומות חומה', 'רעב רעבימ מזונ', 'תרבות תיאטרונ חינוכ', 'סיומ סופ', 'פתיחה התחלה', 'אנרגיה אנרגיות', 'חלבונ חלבונימ', 'גנימ גנ', 'דיקטטור דיקטטורה', 'נסגר רצסיבי', 'נגיפ נגיפימ וירוס וירוסימ', 'שולט שלט דומיננטי'];
const core = w => { // the word without endings, and without the ו/י inside it
  const out = new Set([w]);
  SUFX.forEach(x => { if (w.length - x.length >= 3 && w.endsWith(x)) out.add(w.slice(0, -x.length)); });
  [...out].forEach(x => { const k = x[0] + x.slice(1, -1).replace(/[וי]/g, '') + x.slice(-1); if (k.length >= 3) out.add(k); });
  return out;
};
const stemMemo = new Map();
function stems(w) {
  if (stemMemo.has(w)) return stemMemo.get(w);
  const out = new Set();
  if (/^[א-ת]/.test(w)) {
    const bases = [w];
    for (let i = 1; i <= 3 && w.length - i >= 3 && 'והבלמשכ'.includes(w[i - 1]); i++) bases.push(w.slice(i));
    bases.forEach(b => { core(b).forEach(x => out.add(x)); const v = /^(הת|מת|ית|נת|תת|ת|י|נ)(?=[א-ת]{3})/.exec(b); if (v) core(b.slice(v[0].length)).forEach(x => x.length >= 3 && out.add(x)); });
  } else out.add(w);
  stemMemo.set(w, out);
  return out;
}
let SAMEOF = null;
function groupsOf(w) { // which "says the same thing" lists the word belongs to
  if (!SAMEOF) { SAMEOF = new Map(); SAME.forEach((g, i) => g.split(' ').forEach(x => { [x, x[0] + x.slice(1, -1).replace(/[וי]/g, '') + x.slice(-1)].forEach(k => k.length >= 3 && SAMEOF.set(k, '~' + i)); })); }
  const out = new Set(); [w, ...(function* () { for (let i = 1; i <= 3 && w.length - i >= 3 && 'והבלמשכ'.includes(w[i - 1]); i++) yield w.slice(i); })()].forEach(x => { const g = SAMEOF.get(x); if (g) out.add(g); });
  return out;
}
const stemBag = text => { const b = new Set(); words(text).forEach(w => { stems(w).forEach(x => b.add(x)); groupsOf(w).forEach(x => b.add(x)); }); return b; };
const sameWord = (b, t) => { for (const x of t.st) if (b.has(x)) return true; for (const x of t.gr) if (b.has(x)) return true; return false; };
// words of the explanations that say nothing about the topic itself
const PLAIN = new Set('הוביל הובילה הדגיש מסביר מסבירימ הסביר מדובר נאמר טוענ טענו שונה שונימ דוגמה למשל בגרות לבגרות בבגרות ובבגרות חשוב שואלימ ששואלימ כששואלימ שאלה שאלת ושאלה זוכרימ לזכור שימו לב פירוש פירושו מספר מספרימ גדול גדולה קטנ חדש חדשה ראשונ ראשונה ראשי מרכזי אנשימ שנימ שנה ימימ עכשיו בשביל הראשונ הראשונה קורה קרה רוצה הופכ הופכת נקרא נקראת סוג סוגימ חלק נותנ נותנת עושה עושימ יכול יכולה יכולימ חייב סתמ בדיוק באמת'.split(' '));
let DF = null;
function clipDf() { // in how many clips each word core appears
  if (DF) return DF;
  const m = new Map();
  VIDEOS.forEach(v => { const s = new Set(); v.s.forEach(sc => words([sc.say, sc.big, sc.k].join(' ')).forEach(w => stems(w).forEach(x => s.add(x)))); s.forEach(x => m.set(x, (m.get(x) || 0) + 1)); });
  return DF = m;
}
const sceneText = sc => [sc.k, sc.big, sc.a, sc.b, (sc.items || []).join(' '), sc.say].filter(x => x != null).join(' ');
const isRecap = sc => /^(ל|ב)?בגרות|^לסיכום|^בחלק הבא|^בדיחה/.test(sc.k || '');
/* the topics of a clip: its headed scenes. main = the ones its quiz questions are about (at least three): only these are asked
   for when a summary covers several clips */
function sceneFor(v, text) {
  const b = stemBag(text); let best = -1, bi = 0;
  v.s.forEach((sc, i) => {
    const seen = new Set(); let g = 0;
    words(sceneText(sc)).forEach(w => { const k = sfxNorm(w); if (seen.has(k) || PLAIN.has(w)) return; seen.add(k); if (sameWord(b, {st: stems(w), gr: []})) g += idf().get(k); });
    if (!sc.k && i === 0) g *= .6; if (isRecap(sc)) g *= .55; if (sc.t === 'play') g *= .5;
    if (g > best) { best = g; bi = i; }
  });
  return bi;
}
const ideaMemo = new Map();
function ideasOf(v) {
  if (ideaMemo.has(v.id)) return ideaMemo.get(v.id);
  const Q = qs(v), by = new Map();
  Q.forEach((q, n) => { const si = sceneFor(v, q.q + ' ' + q.a[q.c] + ' ' + (q.why || '')); if (!by.has(si)) by.set(si, []); by.get(si).push(n); });
  const main = new Set(by.keys());
  v.s.forEach((sc, i) => { if (!by.has(i) && i && (sc.k || sc.big) && !isRecap(sc) && sc.t !== 'play') { by.set(i, []); if (main.size < 3) main.add(i); } });
  const N = clipDf(), M = VIDEOS.length, bags = v.s.map(sc => stemBag(sceneText(sc)));
  const out = [...by].sort((a, b) => a[0] - b[0]).map(([si, ns]) => {
    const sc = v.s[si], T = new Map();
    const add = (text, k, head = false) => words(text).forEach(w => {
      if (PLAIN.has(w) || /^\d{1,2}$/.test(w)) return;
      const st = stems(w), gr = groupsOf(w), key = [...T.keys()].find(x => [...st].some(y => y.length > 2 && T.get(x).st.has(y)) || [...gr].some(y => T.get(x).gr.has(y))) || w; // forms of one word count once
      const inClip = bags.filter(b => sameWord(b, {st, gr: []})).length, df = Math.min(...[...st].map(x => N.get(x) || M));
      // rare in the whole site = tells more; in most scenes of this clip = does not tell its topics apart
      const s = k * Math.min(4, Math.log((M + 1) / (df + .5))) * (inClip >= v.s.length * .6 ? .3 : inClip >= 3 ? .7 : 1);
      const o = T.get(key); if (o) { o.s = Math.max(o.s, s); st.forEach(x => o.st.add(x)); gr.forEach(x => o.gr.add(x)); if (head) o.head = true; } else T.set(key, {w, st: new Set(st), gr, s, head});
    });
    add(sc.k || '', 1.25, true); add(sc.big ?? '', 1.25);
    ns.forEach(n => { add(Q[n].a[Q[n].c], 1.25); add(Q[n].q, .9); add(Q[n].why || '', 1); });
    add(sceneText(sc), .85);
    const k = isRecap(sc) ? '' : String(sc.k ?? ''), big = String(sc.big ?? ''), label = k && big && big.length > 2 ? `${k} · ${big}` : k || big || (ns.length ? Q[ns[0]].q : v.title);
    return {v, si, qs: ns, main: main.has(si), label, said: ns.map(n => Q[n].why || Q[n].a[Q[n].c]).join(' ') || sc.say, terms: [...T.values()].filter(t => t.s > .3)};
  });
  ideaMemo.set(v.id, out);
  return out;
}
/* is the topic mentioned? enough of its telling words, close together (two neighbouring sentences) */
const NEED = 11.5;
function covered(idea, bags) {
  let best = {hit: [], got: 0};
  bags.forEach(b => { const hit = idea.terms.filter(t => sameWord(b, t)), got = hit.reduce((a, t) => a + t.s, 0); if (got > best.got) best = {hit, got}; });
  const strong = best.hit.filter(t => t.s >= 2).length, head = idea.terms.filter(t => t.head);
  return {hit: best.hit, got: best.got, ok: (strong >= 2 && best.got >= NEED) || (head.length && head.every(t => best.hit.includes(t)) && (head.length > 1 || (head[0].s >= 3 && best.got >= 8)))}; // ... or its whole headline
}
function checkSummary(ids, text) {
  const clips = ids.map(id => byId[id]).filter(Boolean), ss = sentences(text);
  const near = ss.map((x, i) => stemBag(x + ' ' + (ss[i + 1] || '')));
  const ideas = clips.flatMap(ideasOf).filter(i => i.main || clips.length === 1).map(i => ({...i, ...covered(i, near)}));
  const warn = [];
  // the one thing that is checked literally: a year that is not in these clips, written next to words of a scene that has another year
  const known = new Set(clips.flatMap(v => yearsIn(v.s.map(s => s.say + ' ' + (s.big || '') + ' ' + (s.from || '')).join(' ') + ' ' + qs(v).map(q => q.q + ' ' + q.a[q.c] + ' ' + q.why).join(' '))));
  ss.forEach(s => yearsIn(s).filter(y => !known.has(y)).forEach(y => {
    const sb = stemBag(s); let best = null, bs = 0;
    clips.forEach(v => v.s.forEach(sc => { const ys = yearsIn(sc.say + ' ' + (sc.big || '')); if (!ys.length) return; const seen = new Set(); let g = 0; words(sceneText(sc)).forEach(w => { const k = sfxNorm(w); if (seen.has(k) || PLAIN.has(w) || /^\d+$/.test(w)) return; seen.add(k); if (sameWord(sb, {st: stems(w), gr: []})) g += idf().get(k); }); if (g > bs) { bs = g; best = {v, sc, ys}; } }));
    if (best && bs > 4) warn.push({wrote: y, right: best.ys.reduce((a, x) => Math.abs(x - y) < Math.abs(a - y) ? x : a), where: best.sc.k || best.sc.big || best.v.title});
  }));
  const ok = ideas.filter(i => i.ok).length;
  return {ideas, warn, ok, total: ideas.length, score: ideas.length ? Math.round(ok / ideas.length * 100) : 0, words: words(text).length};
}

/* self-check (data/selfcheck.js): pairs of sentences, one true and one reversed, about topics that were found in the summary.
   One from every clip first, five at most. */
const PAIRS = () => window.GALGELET_SELFCHECK || {};
function pairsFor(R) {
  const by = new Map();
  R.ideas.filter(i => i.ok).sort((a, b) => b.got - a.got).forEach(i => (PAIRS()[i.v.id] || []).forEach((p, n) => {
    if (!p[0].includes(i.si)) return;
    if (!by.has(i.v.id)) by.set(i.v.id, new Map());
    by.get(i.v.id).set(n, p);
  }));
  const L = [...by].map(([id, m]) => [...m].map(([n, p]) => ({id, n, p}))), out = [];
  for (let k = 0; out.length < 5 && L.some(x => x[k]); k++) L.forEach(x => { if (x[k] && out.length < 5) out.push(x[k]); });
  return out;
}

/* ---------- day log, goal, streak ---------- */
const goal = () => +store.get('goal', 3) || 3;
function logDay(id) {
  const days = store.get('days', {}), t = ymd(), l = days[t] || [];
  if (l.includes(id)) return false;
  l.push(id); days[t] = l;
  Object.keys(days).sort().slice(0, -90).forEach(k => delete days[k]);
  store.set('days', days);
  return l.length;
}
const countOn = d => (store.get('days', {})[d] || []).length;
/* goalDays {day: 1}: the days that reached the goal they had at the time. Changing the goal later does not touch them.
   Days from before this list existed are filled in once, by the goal that is set at that moment. */
const goalDays = () => store.get('goalDays', {});
function syncGoalDays() {
  const old = store.get('goalDays', null), m = old || {}, t = ymd();
  if (!old) Object.keys(store.get('days', {})).forEach(d => { if (countOn(d) >= goal()) m[d] = 1; });
  if (countOn(t) >= goal()) m[t] = 1;
  Object.keys(m).sort().slice(0, -400).forEach(k => delete m[k]);
  store.set('goalDays', m);
}
function streak() {
  const m = goalDays();
  let d = ymd(), s = m[d] ? 1 : 0;
  d = addDays(d, -1);
  while (m[d]) { s++; d = addDays(d, -1); }
  return s;
}
syncGoalDays();
addEventListener('galgelet:done', e => {
  const had = goalDays()[ymd()], n = logDay(e.detail.id);
  syncGoalDays();
  if (n && !had && goalDays()[ymd()]) {
    const s = streak(), best = Math.max(s, store.get('bestStreak', 0)); store.set('bestStreak', best);
    setTimeout(() => { G.addXp(20, `יעד יומי! 🔥 רצף של ${s} ${s === 1 ? 'יום' : 'ימים'}`, G.solemn(byId[e.detail.id])); }, 1400);
  }
  drawFire(); pushNative();
});
function drawFire() {
  let f = $('#fire');
  if (!f) { f = document.createElement('button'); f.id = 'fire'; f.addEventListener('click', goalPanel); $('#xp')?.before(f); }
  const s = streak(), c = countOn(ymd());
  f.textContent = `🔥${s}`;
  f.setAttribute('aria-label', `רצף של ${s} ימים. היום ${c} מתוך ${goal()} סרטונים`);
}

/* ---------- mistakes come back (spaced review: 1, 3, 7, 14 days) ---------- */
const BOX = [1, 3, 7, 14];
const mist = () => store.get('mist', {});
addEventListener('galgelet:answer', e => {
  const {id, n, ok} = e.detail, m = mist(), k = id + '#' + n;
  if (!ok) { m[k] = {b: 0, due: Date.now() + DAY, w: ((m[k] && m[k].w) || 0) + 1}; store.set('mist', m); }
});
const dueKeys = () => { const m = mist(), now = Date.now(); return Object.keys(m).filter(k => byId[k.split('#')[0]] && m[k].due <= now).sort((a, b) => m[a].due - m[b].due); };
const allKeys = () => Object.keys(mist()).filter(k => byId[k.split('#')[0]]);

/* ---------- panel ---------- */
const lp = document.createElement('div');
lp.id = 'lp'; lp.setAttribute('role', 'dialog'); lp.setAttribute('aria-modal', 'true');
lp.innerHTML = '<div class="lp"><div class="lp-h"><h2></h2><button aria-label="סגירה">×</button></div><div class="lp-b"></div></div>';
document.body.appendChild(lp);
const lpB = lp.querySelector('.lp-b'), lpH = lp.querySelector('h2'), lpBox = lp.querySelector('.lp');
let lpOpen = false, lpIgnore = 0;
function panel(title, html) {
  lpH.textContent = title; lpB.innerHTML = html; lpBox.scrollTop = 0;
  lp.classList.add('on');
  if (!lpOpen) { lpOpen = true; history.pushState({lp: 1}, ''); }
  setTimeout(() => lp.querySelector('.lp-h button').focus(), 60);
}
function closePanel(fromPop) {
  if (!lpOpen) return;
  lpOpen = false; lp.classList.remove('on');
  if (!fromPop) { lpIgnore++; history.back(); }
}
// Android back / browser back closes the panel first (before the app's own back handling)
addEventListener('popstate', e => {
  if (lpIgnore) { lpIgnore--; e.stopImmediatePropagation(); return; }
  if (lpOpen) { e.stopImmediatePropagation(); closePanel(true); }
}, true);
lp.addEventListener('click', e => { if (e.target === lp || e.target.closest('.lp-h button')) closePanel(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && lpOpen) closePanel(); });
// leave the panel and play clips
function playFromPanel(ids, label, n = 0, sc = 0) {
  if (lpOpen) { closePanel(); setTimeout(() => G.play(ids, label, n, sc), 80); } else G.play(ids, label, n, sc);
}
const clipRow = (v, extra = '', data = '') => `<button class="row" style="--c:${SUB[v.sub].c}" ${data}><i></i><span style="flex:1"><b>${esc(v.title)}</b><small>${esc(SUB[v.sub].n)} · ${esc(v.topic)} · ${v.g.map(g => GRADES[g]).join('/')}${extra}</small></span><span aria-hidden="true">▶</span></button>`;

/* ---------- 📝 summary ---------- */
let sample = null;
try { window.claude?.use?.('sample').then(s => { sample = s || null; }).catch(() => {}); } catch (e) {}
function summaryPick() {
  const t = store.get('days', {})[ymd()] || [], vs = VIDEOS.filter(v => v.g.includes(G.grade)), topics = [...new Set(vs.map(v => v.sub + '|' + v.topic))];
  const done = G.done;
  panel('📝 סיכום במילים שלי', `<p>כותבים במילים שלכם מה למדתם, וגלגלת מראה אילו נושאים מהסרטונים הזכרתם ואילו לא. ככה זוכרים הכי טוב.</p><p class="note">גלגלת לא בודקת אם מה שכתבתם נכון, רק אם הנושא הוזכר.</p>
    ${t.length ? `<button class="btn" data-today>מה שראיתי היום (${t.length} ${t.length === 1 ? 'סרטון' : 'סרטונים'})</button>` : ''}
    <h3>או לבחור נושא</h3>${topics.map(k => { const [s, tp] = k.split('|'), n = vs.filter(v => v.sub === s && v.topic === tp), w = n.filter(v => done.has(v.id)).length; return `<button class="row" style="--c:${SUB[s].c}" data-topic="${esc(k)}"><i></i><span style="flex:1"><b>${esc(tp)}</b><small>${esc(SUB[s].n)} · ${n.length} סרטונים${w ? ` · ${w} נצפו` : ''}</small></span></button>`; }).join('')}
    ${store.get('sums', []).length ? `<h3>הסיכומים שלי</h3>${store.get('sums', []).slice().reverse().map((x, i) => `<button class="row" data-old="${store.get('sums', []).length - 1 - i}"><span style="flex:1"><b>${esc(x.label)}</b><small>${esc(x.d)} · ${x.score}% מהנושאים</small></span></button>`).join('')}` : ''}`);
  lpB.onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.hasAttribute('data-today')) summary(t, 'מה שראיתי היום');
    else if (b.dataset.topic) { const [s, tp] = b.dataset.topic.split('|'); summary(vs.filter(v => v.sub === s && v.topic === tp).map(v => v.id), `${SUB[s].n} · ${tp}`); }
    else if (b.dataset.old) { const x = store.get('sums', [])[+b.dataset.old]; if (x) summary(x.ids, x.label, x.text); }
  };
}
function summary(ids, label, text = '') {
  ids = ids.filter(id => byId[id]); if (!ids.length) return summaryPick();
  const draftKey = 'draft:' + ids.slice().sort().join(',');
  text = text || store.get(draftKey, '');
  panel('📝 סיכום: ' + label, `<div class="chips">${ids.map(id => `<span>${esc(byId[id].title)}</span>`).join('')}</div>
    <p class="note">כתבו 3–8 משפטים: מה קרה / מה הרעיון, למה זה חשוב, מושגים, שמות ושנים. לא להעתיק — לנסח לבד.</p>
    <textarea id="sumT" dir="rtl" placeholder="למשל: הלאומיות התחילה כש...">${esc(text)}</textarea><div class="wc"></div>
    <button class="btn" id="sumGo">אילו נושאים הזכרתי?</button>
    ${sample ? '<button class="btn alt" id="sumAI">🤖 בדיקה מעמיקה עם Claude</button>' : ''}
    <div id="sumR"></div>`);
  const ta = $('#sumT'), wc = lpB.querySelector('.wc');
  const upd = () => { const n = words(ta.value).length; wc.textContent = `${ta.value.trim().split(/\s+/).filter(Boolean).length} מילים`; store.set(draftKey, ta.value); return n; };
  upd(); ta.addEventListener('input', upd);
  lpB.onclick = e => {
    if (e.target.id === 'sumGo') showCheck(ids, label, ta.value);
    else if (e.target.id === 'sumAI') deepCheck(ids, ta.value, e.target);
    else if (e.target.closest('.pr .opt,.pr .no')) pairPick(e.target.closest('.pr .opt,.pr .no'));
    else { const b = e.target.closest('[data-watch]'); if (b) { const [id, sc] = b.dataset.watch.split('|'); playFromPanel([id], 'חזרה לקטע', 0, +sc); } }
  };
}
function showCheck(ids, label, text) {
  const out = $('#sumR');
  if (text.trim().split(/\s+/).filter(Boolean).length < 8) { out.innerHTML = '<div class="res"><div class="miss">כתבו קצת יותר: לפחות 2–3 משפטים, ואז נראה אילו נושאים יש בהם.</div></div>'; return; }
  const R = checkSummary(ids, text);
  const key = 'sum:' + ids.slice().sort().join(','), best = store.get(key, 0);
  if (R.ok > best) { G.addXp((R.ok - best) * 4, 'סיכום'); store.set(key, R.ok); }
  const sums = store.get('sums', []).filter(x => x.label !== label || x.d !== ymd());
  sums.push({d: ymd(), label, ids, text, score: R.score}); store.set('sums', sums.slice(-30));
  const miss = R.ideas.filter(i => !i.ok), good = R.ideas.filter(i => i.ok);
  const tip = R.score >= 85 ? 'הזכרתם כמעט הכול. עכשיו עברו על הרשימה וודאו שגם הפרטים שכתבתם מתאימים לסרטון.' : R.score >= 50 ? 'יש כאן בסיס טוב. אפשר להוסיף את הנושאים שלא מצאנו ולנסות שוב.' : 'הרבה נושאים עוד לא הוזכרו. צפו שוב בקטעים המסומנים, ואז כתבו שוב. זה עובד!';
  const pairs = pairsFor(R), many = ids.length > 1, name = i => (many ? `${bdi(i.v.title)} · ` : '') + bdi(i.label);
  out.innerHTML = `<h3>נושאים שמצאנו בסיכום</h3><div class="big ltr">${R.ok}/${R.total}</div><p>${esc(tip)}</p>
    <div class="res"><div class="nb"><b>שימו לב: זו לא בדיקה של עובדות.</b> גלגלת מזהה רק אם נושא הוזכר, גם אם כתבתם עליו בדיוק ההפך ממה שנאמר בסרטון.${pairs.length ? ' בשביל זה יש כאן בדיקה עצמית.' : ''}</div></div>
    ${pairs.length ? `<h3>בדיקה עצמית: מה כתבתם?</h3><p class="note">בכל זוג, משפט אחד נכון ואחד הפוך. סמנו את המשפט שמתאים למה שכתבתם. בלי נקודות.</p>${pairs.map(x => `<div class="pr" data-p="${esc(x.id)}|${x.n}" role="group" aria-label="איזה משפט מתאים לסיכום שלכם?">${many ? `<small>${bdi(byId[x.id].title)}</small>` : ''}${(Math.random() < .5 ? [1, 2] : [2, 1]).map(k => `<button class="opt" data-k="${k}">${bdi(x.p[k])}</button>`).join('')}<button class="no">לא כתבתי על זה</button><div class="why" aria-live="polite"></div></div>`).join('')}` : ''}
    ${R.warn.length ? `<h3>שנים שלא מופיעות בסרטון</h3><div class="res">${R.warn.map(w => `<div class="bad">כתבתם <b class="ltr">${w.wrote}</b>. השנה הזאת לא מופיעה בסרטון. בקטע ״${bdi(w.where)}״ מופיעה השנה <b class="ltr">${w.right}</b>.</div>`).join('')}</div>` : ''}
    ${good.length ? `<h3>✓ נושאים שהזכרתם</h3><p class="note">השוו בעצמכם: ככה זה נאמר בסרטון. כתבתם אותו דבר?</p><div class="res">${good.map(i => `<div class="ok"><b>${name(i)}</b><br>${bdi(i.said)}</div>`).join('')}</div>` : ''}
    ${miss.length ? `<h3>נושאים שלא מצאנו</h3><div class="res">${miss.map(i => `<div class="miss"><b>${name(i)}</b><button class="btn alt" style="min-height:40px;font-size:14px;margin-top:6px" data-watch="${esc(i.v.id)}|${i.si}">▶ לצפות שוב בקטע</button></div>`).join('')}</div>` : ''}
    <p class="note">הזיהוי הוא לפי מילים, בלי אינטרנט, והוא לא מושלם: אם כתבתם על נושא במילים אחרות לגמרי, ייתכן שלא זיהינו אותו.</p>`;
  out.scrollIntoView({behavior: 'smooth', block: 'start'});
}
function pairPick(b) {
  const el = b.closest('.pr'), [id, n] = el.dataset.p.split('|'), p = (PAIRS()[id] || [])[+n]; if (!p || el.dataset.done) return;
  el.dataset.done = 1;
  const k = +b.dataset.k || 0; // 1: the true sentence, 2: the reversed one, 0: did not write about it
  el.querySelectorAll('.opt').forEach(o => { o.classList.toggle('right', o.dataset.k === '1'); o.classList.toggle('wrong', o === b && k === 2); o.disabled = true; });
  el.querySelector('.no').remove();
  el.querySelector('.why').innerHTML = (k === 1 ? '<b>מתאים לסרטון.</b> ' : k === 2 ? '<b>בסרטון נאמר ההפך.</b> ' : '<b>אפשר להוסיף את זה.</b> ') + bdi(p[3])
    + (k === 2 ? ' כדאי לתקן את הסיכום.' : '') + (k === 1 ? '' : `<button class="btn alt" style="min-height:44px;font-size:14px" data-watch="${esc(id)}|${p[0][0]}">▶ לצפות שוב בקטע</button>`);
}
async function deepCheck(ids, text, btn) {
  if (!sample || text.trim().length < 20) return;
  const out = $('#sumR'); btn.disabled = true; btn.textContent = 'Claude בודק…';
  const content = ids.map(id => { const v = byId[id]; return `## ${v.title} (${SUB[v.sub].n} · ${v.topic})\n` + v.s.map(s => s.say).join('\n') + '\nשאלות: ' + qs(v).map(q => `${q.q} → ${q.a[q.c]} (${q.why || ''})`).join(' | '); }).join('\n\n');
  try {
    const r = await sample.json(`אתה מורה לבגרות. תלמיד צפה בסרטונים הבאים וכתב סיכום. בדוק את הסיכום מול התוכן בלבד.\nהחזר JSON בלבד: {"score": מספר 0-100, "correct": [עד 5 דברים שכתב נכון, בקצרה], "mistakes": [{"wrote": "מה כתב", "fix": "מה נכון"}], "missing": [עד 5 רעיונות מרכזיים שחסרים], "tip": "טיפ אחד קצר"}. הכול בעברית, בגובה העיניים.\n\nתוכן הסרטונים:\n${content}\n\nהסיכום של התלמיד:\n${text}`, {modelTier: 'default'});
    const L = a => Array.isArray(a) ? a : [];
    out.innerHTML = `<h3>🤖 הבדיקה של Claude</h3><p class="note">זו בדיקה של בינה מלאכותית, וגם היא יכולה לטעות. לא בטוחים? בדקו בסרטון או שאלו את המורה.</p><div class="big">${Math.max(0, Math.min(100, +r.score || 0))}%</div>
      ${L(r.mistakes).length ? `<h3>⚠️ לפי Claude, כדאי לתקן</h3><div class="res">${L(r.mistakes).map(m => `<div class="bad">כתבתם: ${esc(m.wrote || '')}<br><b>הצעה:</b> ${esc(m.fix || '')}</div>`).join('')}</div>` : ''}
      ${L(r.missing).length ? `<h3>לפי Claude, חסר</h3><div class="res">${L(r.missing).map(m => `<div class="miss">${esc(m)}</div>`).join('')}</div>` : ''}
      ${L(r.correct).length ? `<h3>✓ מתאים לסרטון, לפי Claude</h3><div class="res">${L(r.correct).map(m => `<div class="ok">${esc(m)}</div>`).join('')}</div>` : ''}
      ${r.tip ? `<p>💡 ${esc(r.tip)}</p>` : ''}`;
  } catch (e) {
    out.innerHTML = `<div class="res"><div class="miss">${e && e.code === 'rate_limited' ? 'Claude עמוס כרגע. נסו שוב עוד דקה.' : 'הבדיקה של Claude לא זמינה כרגע. הבדיקה הרגילה עובדת תמיד.'}</div></div>`;
    if (e && e.code === 'not_granted') btn.remove();
  } finally { if (btn.isConnected) { btn.disabled = false; btn.textContent = '🤖 בדיקה מעמיקה עם Claude'; } }
}
addEventListener('galgelet:summary', e => summary(e.detail.ids, e.detail.label || 'הנושא'));

/* ---------- 🔁 review ---------- */
function review(all) {
  const keys = all ? allKeys() : dueKeys();
  if (!keys.length) { panel('🔁 חזרה על טעויות', `<p>${allKeys().length ? 'אין כרגע שאלות שמחכות לחזרה. הן יחזרו בעוד כמה ימים. 👌' : 'עוד אין טעויות לחזור עליהן. כל שאלה שתטעו בה בבוחן תחזור לכאן אחרי יום, 3 ימים, שבוע ושבועיים, עד שתשלטו בה.'}</p>${allKeys().length ? `<button class="btn alt" data-all>לחזור עכשיו על כל ${allKeys().length} השאלות</button>` : ''}`); lpB.onclick = e => { if (e.target.closest('[data-all]')) review(true); }; return; }
  let i = 0, right = 0;
  const draw = () => {
    if (i >= keys.length) { panel('🔁 סיימתם!', `<div class="big">${right}/${keys.length}</div><p>${right === keys.length ? 'מושלם! 🏆' : 'השאלות שטעיתם בהן יחזרו מחר.'}</p><button class="btn" data-x>סגירה</button>`); lpB.onclick = e => { if (e.target.closest('[data-x]')) closePanel(); }; drawTools(); return; }
    const [id, n] = keys[i].split('#'), v = byId[id], q = qs(v)[+n]; if (!q) { i++; return draw(); }
    const si = sceneFor(v, q.q + ' ' + q.a[q.c] + ' ' + (q.why || '')), sc = v.s[si], sol = G.solemn(v);
    const ord = q.a.map((_, j) => j).sort(() => Math.random() - .5);
    panel(`🔁 חזרה ${i + 1}/${keys.length}`, `<div class="chips"><span>${esc(SUB[v.sub].n)} · ${esc(v.title)}</span></div>
      <div class="rv${sol ? ' solemn' : ''}" style="--c:${sol ? '#2b2e36' : SUB[v.sub].c}">${G.sceneHTML(sc, v)}<div class="sayt">${bdi(sc.say)}</div></div>
      <h3 style="color:#fff;font-size:20px">${G.askH(q)}</h3>${ord.map(j => `<button class="opt" data-i="${j}">${bdi(q.a[j])}</button>`).join('')}
      <div class="why"></div><div class="two" hidden><button class="btn" data-next>הבא ←</button><button class="btn alt" data-watch>▶ לצפות בסרטון</button></div>`);
    lpB.onclick = e => {
      const o = e.target.closest('.opt');
      if (o && !lpB.dataset.locked) {
        lpB.dataset.locked = 1;
        const ok = +o.dataset.i === q.c, m = mist(), k = keys[i], it = m[k] || {b: 0};
        lpB.querySelectorAll('.opt').forEach(x => { x.classList.toggle('right', +x.dataset.i === q.c); x.classList.toggle('wrong', x === o && !ok); });
        lpB.querySelector('.why').innerHTML = (ok ? `<b>${sol ? 'נכון.' : 'נכון!'}</b> ` : '<b>לא בדיוק.</b> ') + bdi(q.why || ('התשובה: ' + q.a[q.c]));
        if (!sol) G.sfx(ok ? 'ok' : 'no');
        if (ok) { right++; it.b = (it.b || 0) + 1; if (it.b >= BOX.length) { delete m[k]; if (!sol) say('🏆 שלטתם בשאלה הזאת!'); } else { it.due = Date.now() + BOX[it.b] * DAY; m[k] = it; } G.addXp(5, 'חזרה', sol); }
        else { it.b = 0; it.due = Date.now() + DAY; it.w = (it.w || 0) + 1; m[k] = it; }
        store.set('mist', m);
        lpB.querySelector('.two').hidden = false;
      } else if (e.target.closest('[data-next]')) { delete lpB.dataset.locked; i++; draw(); }
      else if (e.target.closest('[data-watch]')) { delete lpB.dataset.locked; playFromPanel([id], 'חזרה', 0, si); }
    };
    delete lpB.dataset.locked;
  };
  draw();
}

/* ---------- 🔍 search ---------- */
const hay = new Map();
const hayOf = v => { if (!hay.has(v.id)) hay.set(v.id, [norm(v.title + ' ' + v.topic + ' ' + SUB[v.sub].n), norm(v.s.map(s => [s.say, s.big, s.k, s.a, s.b, (s.items || []).join(' ')].join(' ')).join(' '))]); return hay.get(v.id); };
function search(q) {
  const t = norm(q).split(/[^\u05d0-\u05eaa-z0-9]+/).filter(w => w.length >= 2);
  if (!t.length) return [];
  return VIDEOS.map(v => { const [h1, h2] = hayOf(v); let s = 0; for (const w of t) { if (h1.includes(w)) s += 3; else if (h2.includes(w)) s += 1; else return null; } return {v, s: s + (v.g.includes(G.grade) ? 1 : 0)}; }).filter(Boolean).sort((a, b) => b.s - a.s).slice(0, 25).map(x => x.v);
}

/* ---------- ⭐ saved ---------- */
function savedPanel() {
  const ids = [...G.saved].filter(id => byId[id]);
  panel('⭐ השמורים שלי', ids.length ? `<p class="note">שמרתם בכפתור ⭐ בזמן הצפייה. כל סרטון נפתח בדיוק ברגע ששמרתם.</p>${ids.map((id, i) => `<div style="display:flex;gap:6px;align-items:center">${clipRow(byId[id], G.savedAt[id] ? ` · מסצנה ${G.savedAt[id] + 1}` : '', `data-play="${i}"`)}<button class="btn alt" style="width:52px;margin:0;min-height:52px" data-del="${esc(id)}" aria-label="הסרה">🗑</button></div>`).join('<div style="height:8px"></div>')}` : '<p>עוד לא שמרתם סרטונים. לוחצים על ⭐ בצד הסרטון, והוא נשמר כאן בדיוק ברגע ששמרתם.</p>');
  lpB.onclick = e => {
    const p = e.target.closest('[data-play]'), d = e.target.closest('[data-del]');
    if (p) { const i = +p.dataset.play; playFromPanel(ids, '⭐ שמורים', i, G.savedAt[ids[i]] || 0); }
    else if (d) { G.unsave(d.dataset.del); savedPanel(); drawTools(); }
  };
}

/* ---------- 📅 bagrut plan ---------- */
const exams = () => store.get('exams', {});
function nextExam() {
  const t = ymd(), e = exams();
  return Object.entries(e).filter(([s, d]) => SUB[s] && d >= t).sort((a, b) => a[1] < b[1] ? -1 : 1).map(([s, d]) => ({s, d, left: daysBetween(t, d)}))[0] || null;
}
function planIds(ex) {
  const all = VIDEOS.filter(v => v.sub === ex.s), left = all.filter(v => !G.done.has(v.id)), mine = left.filter(v => v.g.some(g => g <= Math.max(G.grade, 10)));
  const pool = mine.length ? mine : left;
  const days = Math.max(1, ex.left - 2), need = Math.ceil(pool.length / days), per = Math.max(1, Math.min(8, need)), short = need > 8;
  // need: clips a day to see everything · short: there is no time for everything (eight a day at most), so what comes first matters
  return {ids: (short ? firstThings(pool) : pool).slice(0, per).map(v => v.id), per, left: pool.length, need, short, reach: Math.min(pool.length, per * days)};
}
/* what to see when there is no time for everything: topics with open mistakes, then topics that were not opened at all, then the rest.
   One clip from each topic before a second one, in the order the topic is taught. */
function firstThings(pool) {
  const wrong = {}, by = new Map(), sub = pool[0].sub;
  allKeys().forEach(k => { const v = byId[k.split('#')[0]]; if (v.sub === sub) wrong[v.topic] = (wrong[v.topic] || 0) + 1; });
  pool.forEach(v => { if (!by.has(v.topic)) by.set(v.topic, []); by.get(v.topic).push(v); });
  const seen = t => VIDEOS.filter(v => v.sub === sub && v.topic === t && G.done.has(v.id)).length;
  const L = [...by].map(([t, vs], i) => ({vs, w: wrong[t] || 0, s: seen(t), i})).sort((a, b) => b.w - a.w || a.s - b.s || a.i - b.i), out = [];
  for (let k = 0; out.length < pool.length; k++) L.forEach(x => { if (x.vs[k]) out.push(x.vs[k]); });
  return out;
}
const plays = n => n === 1 ? 'סרטון אחד' : `${n} סרטונים`;
function planPanel() {
  const e = exams(), subs = Object.keys(SUB).filter(s => VIDEOS.some(v => v.sub === s)), nx = nextExam(), np = nx && planIds(nx);
  panel('📅 תוכנית לבגרות', `<p>מכניסים תאריך לכל בגרות, וגלגלת מחלקת את הסרטונים שעוד לא ראיתם לפי הימים שנשארו. כל יום: כמה סרטונים, וזהו.</p>
    ${np && np.ids.length ? `<button class="btn" data-go>▶ היום: ${plays(np.ids.length)} ב${esc(SUB[nx.s].n)}</button>` : ''}
    ${subs.map(s => { const d = e[s] || '', ex = d && d >= ymd() ? {s, d, left: daysBetween(ymd(), d)} : null, p = ex && planIds(ex); return `<div class="er"><span>${esc(SUB[s].n)}${ex ? `<small>בעוד ${ex.left} ימים · ${p.left} סרטונים לראות · ${p.per} ביום</small>` : '<small>אין תאריך</small>'}</span><input type="date" data-sub="${s}" value="${esc(d)}" min="${ymd()}" aria-label="תאריך הבגרות ב${esc(SUB[s].n)}"></div>${p && p.short ? `<p class="lack">⚠️ לא יספיק להכול: כדי לראות את כל ${p.left} הסרטונים צריך ${p.need} ביום. ב־${p.per} ביום תספיקו בערך ${p.reach}, אז קודם נושאים שטעיתם בהם ואחר כך סרטון אחד מכל נושא.</p>` : ''}`; }).join('')}
    <p class="note">התאריכים נשמרים רק בטלפון שלכם.</p>`);
  lpB.onchange = ev => { const i = ev.target.closest('input[type=date]'); if (!i) return; const x = exams(); if (i.value) x[i.dataset.sub] = i.value; else delete x[i.dataset.sub]; store.set('exams', x); planPanel(); drawTools(); };
  lpB.onclick = ev => { if (ev.target.closest('[data-go]') && np) playFromPanel(np.ids, `📅 תוכנית: ${SUB[nx.s].n}`); };
}

/* ---------- 🧮 formula cards (5 units, from the bagrut formula booklet) ---------- */
const FORMULAS = [
  ['אלגברה', 'ריבוע של סכום/הפרש', '(a ± b)² = a² ± 2ab + b²'], ['אלגברה', 'הפרש ריבועים', 'a² − b² = (a − b)(a + b)'],
  ['אלגברה', 'חזקה שלישית של סכום/הפרש', '(a ± b)³ = a³ ± 3a²b + 3ab² ± b³'], ['אלגברה', 'סכום/הפרש חזקות שלישיות', 'a³ ± b³ = (a ± b)(a² ∓ ab + b²)'],
  ['אלגברה', 'נוסחת השורשים', 'ax² + bx + c = 0\nx₁,₂ = (−b ± √(b² − 4ac)) / 2a'],
  ['סדרות', 'סדרה חשבונית: האיבר הכללי', 'aₙ = a₁ + (n − 1)d'], ['סדרות', 'סדרה חשבונית: סכום', 'Sₙ = n(a₁ + aₙ)/2 = n[2a₁ + (n − 1)d]/2'],
  ['סדרות', 'סדרה הנדסית: האיבר הכללי', 'aₙ = a₁ · qⁿ⁻¹'], ['סדרות', 'סדרה הנדסית: סכום', 'Sₙ = a₁(qⁿ − 1)/(q − 1),  q ≠ 1'],
  ['סדרות', 'סדרה הנדסית אינסופית מתכנסת', 'S = a₁ / (1 − q),  |q| < 1'],
  ['חזקות ולוגריתמים', 'כפל וחילוק חזקות', 'aˣ · aʸ = aˣ⁺ʸ\naˣ / aʸ = aˣ⁻ʸ'], ['חזקות ולוגריתמים', 'חזקה של חזקה, חזקה שלילית', '(aˣ)ʸ = aˣʸ\na⁻ˣ = 1/aˣ'],
  ['חזקות ולוגריתמים', 'חזקה עם שבר', 'a^(m/n) = ⁿ√(aᵐ),  a > 0'], ['חזקות ולוגריתמים', 'הגדרת לוגריתם', 'log_a(aᵇ) = b\na^(log_a x) = x'],
  ['חזקות ולוגריתמים', 'לוגריתם של מכפלה ומנה', 'log_a x + log_a y = log_a(xy)\nlog_a x − log_a y = log_a(x/y)'], ['חזקות ולוגריתמים', 'לוגריתם של חזקה', 'log_a(xᵇ) = b · log_a x'],
  ['חזקות ולוגריתמים', 'מעבר בסיס', 'log_c x = log_a x / log_a c'], ['חזקות ולוגריתמים', 'גדילה ודעיכה', 'f(t) = f(0) · qᵗ'],
  ['הסתברות', 'הסתברות מותנית', 'P(A/B) = P(A ∩ B) / P(B)'], ['הסתברות', 'נוסחת ברנולי', 'Pₙ(k) = C(n,k) · pᵏ · (1 − p)ⁿ⁻ᵏ\nC(n,k) = n! / (k!(n − k)!)'],
  ['טריגונומטריה', 'זוויות שליליות ומשלימות', 'sin(−α) = −sin α,  cos(−α) = cos α\nsin(π − α) = sin α,  cos(π − α) = −cos α'], ['טריגונומטריה', 'זוויות משלימות ל־90°', 'sin(π/2 − α) = cos α\ncos(π/2 − α) = sin α'],
  ['טריגונומטריה', 'זווית כפולה', 'sin 2α = 2 sin α cos α\ncos 2α = cos²α − sin²α = 2cos²α − 1 = 1 − 2sin²α'],
  ['טריגונומטריה', 'סכום והפרש זוויות', 'sin(α ± β) = sin α cos β ± cos α sin β\ncos(α ± β) = cos α cos β ∓ sin α sin β'],
  ['טריגונומטריה', 'סכום סינוסים', 'sin α + sin β = 2 sin((α+β)/2) cos((α−β)/2)'], ['טריגונומטריה', 'סכום קוסינוסים', 'cos α + cos β = 2 cos((α+β)/2) cos((α−β)/2)'],
  ['טריגונומטריה', 'משפט הסינוסים', 'a/sin α = b/sin β = c/sin γ = 2R'], ['טריגונומטריה', 'משפט הקוסינוסים', 'c² = a² + b² − 2ab cos γ'],
  ['טריגונומטריה', 'שטח משולש', 'S = ½ · b · c · sin α'], ['טריגונומטריה', 'מעגל: היקף, שטח, קשת, גזרה', 'P = 2πR,  S = πR²\nl = αR,  S = ½αR²  (α ברדיאנים)'],
  ['חשבון דיפרנציאלי', 'נגזרות בסיסיות', '(xᵗ)′ = t·xᵗ⁻¹\n(1/x)′ = −1/x²,  (√x)′ = 1/(2√x)'], ['חשבון דיפרנציאלי', 'נגזרות טריגונומטריות', '(sin x)′ = cos x\n(cos x)′ = −sin x\n(tan x)′ = 1/cos²x'],
  ['חשבון דיפרנציאלי', 'נגזרות מעריכיות ולוגריתמיות', '(aˣ)′ = aˣ · ln a\n(log_a x)′ = 1/(x · ln a)'], ['חשבון דיפרנציאלי', 'נגזרת מכפלה', '[f·g]′ = f′g + fg′'],
  ['חשבון דיפרנציאלי', 'נגזרת מנה', '[f/g]′ = (f′g − fg′) / g²'], ['חשבון דיפרנציאלי', 'כלל השרשרת', '[f(u(x))]′ = f′(u) · u′(x)'],
  ['אינטגרלים', 'אינטגרל של חזקה', '∫xᵗ dx = xᵗ⁺¹/(t+1) + C,  t ≠ −1'], ['אינטגרלים', 'אינטגרל של 1/x ושל eˣ', '∫(1/x) dx = ln|x| + C\n∫eˣ dx = eˣ + C'],
  ['אינטגרלים', 'אינטגרלים טריגונומטריים', '∫sin x dx = −cos x + C\n∫cos x dx = sin x + C\n∫(1/cos²x) dx = tan x + C'], ['אינטגרלים', 'אינטגרל של aˣ ושל 1/√x', '∫aˣ dx = aˣ/ln a + C\n∫(1/√x) dx = 2√x + C'],
  ['אינטגרלים', 'פונקציה לינארית פנימית', '∫f(mx + b) dx = (1/m)·F(mx + b) + C'],
  ['גאומטריה אנליטית', 'שיפוע ומשוואת ישר', 'm = (y₂ − y₁)/(x₂ − x₁)\ny − y₁ = m(x − x₁)'], ['גאומטריה אנליטית', 'ישרים מאונכים', 'm₁ · m₂ = −1'],
  ['גאומטריה אנליטית', 'מרחק בין נקודות', 'd = √((x₁ − x₂)² + (y₁ − y₂)²)'], ['גאומטריה אנליטית', 'מרחק נקודה מישר', 'd = |Ax₀ + By₀ + C| / √(A² + B²)'],
  ['גאומטריה אנליטית', 'חלוקת קטע ביחס k:l', 'x = (l·x₁ + k·x₂)/(k + l)\ny = (l·y₁ + k·y₂)/(k + l)'], ['גאומטריה אנליטית', 'משיק למעגל', '(x₀ − a)(x − a) + (y₀ − b)(y − b) = R²'],
  ['גאומטריה אנליטית', 'פרבולה y² = 2px', 'מוקד F(p/2, 0),  מדריך x = −p/2\nמשיק: y·y₀ = p(x + x₀)'], ['גאומטריה אנליטית', 'אליפסה והיפרבולה', 'אליפסה: c = √(a² − b²)\nהיפרבולה: c = √(a² + b²),  y = ±(b/a)x'],
  ['מרוכבים וגופים', 'משפט דה־מואבר', '[R(cos φ + i sin φ)]ⁿ = Rⁿ(cos nφ + i sin nφ)'], ['מרוכבים וגופים', 'נפחים', 'מנסרה/גליל: V = S·h\nפירמידה/חרוט: V = S·h/3\nכדור: V = (4/3)πR³'],
  ['וקטורים', 'מכפלה סקלרית', 'u·v = u₁v₁ + u₂v₂ + u₃v₃ = |u||v| cos α'], ['וקטורים', 'מרחק נקודה ממישור', '|ax₁ + by₁ + cz₁ + d| / √(a² + b² + c²)']
].map(([g, t, f]) => ({g, t, f}));
function formulas(group) {
  const groups = [...new Set(FORMULAS.map(f => f.g))], known = new Set(store.get('fknown', []));
  let list = FORMULAS.filter(f => !group || f.g === group), i = 0, flip = false;
  const draw = () => {
    const f = list[i];
    lpB.innerHTML = `<div class="chips"><button data-g="" aria-pressed="${!group}">הכול</button>${groups.map(g => `<button data-g="${esc(g)}" aria-pressed="${g === group}">${esc(g)}</button>`).join('')}</div>
      <p class="note">${i + 1} מתוך ${list.length} · ידעתם ${list.filter(x => known.has(x.t)).length}. נוגעים בכרטיס כדי להפוך.</p>
      <div class="fc"><button class="${flip ? 'flip' : ''}" data-flip aria-label="הפיכת הכרטיס"><span class="face front"><small>${esc(f.g)}</small><b>${esc(f.t)}</b><p>מה הנוסחה? 🤔</p></span><span class="face back"><small>${esc(f.t)}</small><span class="fm">${esc(f.f)}</span></span></button></div>
      <div class="two"><button class="btn alt" data-no>✗ לא ידעתי</button><button class="btn" data-yes>✓ ידעתי</button></div>
      <div class="two"><button class="btn alt" data-prev>→ הקודם</button><button class="btn alt" data-shuf>🔀 ערבוב</button><button class="btn alt" data-next>הבא ←</button></div>`;
  };
  panel('🧮 כרטיסיות נוסחאות · 5 יח״ל', ''); draw();
  lpB.onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.hasAttribute('data-g')) { formulas(b.dataset.g || ''); return; }
    if (b.hasAttribute('data-flip')) { flip = !flip; b.classList.toggle('flip', flip); return; }
    const f = list[i];
    if (b.hasAttribute('data-yes')) { known.add(f.t); store.set('fknown', [...known]); i = (i + 1) % list.length; }
    else if (b.hasAttribute('data-no')) { known.delete(f.t); store.set('fknown', [...known]); list.splice(i, 1); list.splice(Math.min(i + 3, list.length), 0, f); }
    else if (b.hasAttribute('data-next')) i = (i + 1) % list.length;
    else if (b.hasAttribute('data-prev')) i = (i - 1 + list.length) % list.length;
    else if (b.hasAttribute('data-shuf')) { list = list.slice().sort(() => Math.random() - .5); i = 0; }
    else return;
    flip = false; draw();
  };
}

/* ---------- ✍️ bagrut-style practice (original questions, worked step by step) ---------- */
const PRACTICE = window.GALGELET_PRACTICE || [];
function practice(sub) {
  const subs = [...new Set(PRACTICE.map(p => p.sub))].filter(s => SUB[s]), pd = new Set(store.get('pdone', []));
  const list = PRACTICE.filter(p => !sub || p.sub === sub);
  panel('✍️ תרגול בסגנון בגרות', `<p>שאלות בסגנון הבגרות. מנסים לבד על דף, ואז פותחים את הפתרון שלב אחרי שלב.</p>
    <div class="chips"><button data-s="" aria-pressed="${!sub}">הכול</button>${subs.map(s => `<button data-s="${s}" aria-pressed="${s === sub}">${esc(SUB[s].n)}</button>`).join('')}</div>
    ${list.map(p => `<button class="row" style="--c:${SUB[p.sub].c}" data-p="${PRACTICE.indexOf(p)}"><i></i><span style="flex:1"><b>${esc(p.t)}</b><small>${esc(SUB[p.sub].n)} · ${esc(p.topic)}${pd.has(p.id) ? ' · ✓ פתרתם' : ''}</small></span></button>`).join('<div style="height:8px"></div>')}`);
  lpB.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.hasAttribute('data-s')) practice(b.dataset.s || ''); else if (b.dataset.p) problem(PRACTICE[+b.dataset.p], sub); };
}
function problem(p, back) {
  let k = 0;
  const draw = () => {
    panel('✍️ ' + p.t, `<div class="chips"><span>${esc(SUB[p.sub].n)} · ${esc(p.topic)}</span></div>
      <div class="step" style="background:#ffffff1f;font-weight:700">${bdi(p.q)}</div>
      ${p.steps.slice(0, k).map((s, j) => `<div class="step"><b>שלב ${j + 1}:</b> ${bdi(s)}</div>`).join('')}
      ${k > p.steps.length ? `<div class="step" style="background:#1f9d5533"><b>תשובה:</b> ${bdi(p.a)}</div><div class="two"><button class="btn" data-ok>✓ פתרתי נכון</button><button class="btn alt" data-bad>✗ טעיתי</button></div>` :
        `<button class="btn" data-more>${k < p.steps.length ? (k ? 'השלב הבא' : 'לפתרון: שלב 1') : 'התשובה הסופית'}</button>`}
      <button class="btn alt" data-back>→ לכל השאלות</button>`);
  };
  draw();
  lpB.onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.hasAttribute('data-more')) { k++; draw(); lpB.lastElementChild.previousElementSibling?.scrollIntoView({behavior: 'smooth', block: 'center'}); }
    else if (b.hasAttribute('data-ok')) { const pd = new Set(store.get('pdone', [])); if (!pd.has(p.id)) { pd.add(p.id); store.set('pdone', [...pd]); G.addXp(15, 'תרגיל בגרות'); } practice(back); }
    else if (b.hasAttribute('data-bad')) { say('זה בדיוק התרגול שעושה את ההבדל. נסו שוב מחר 💪'); practice(back); }
    else if (b.hasAttribute('data-back')) practice(back);
  };
}

/* ---------- ⚙️ goal, reminder, narration, backup ---------- */
function goalPanel() {
  const s = streak(), c = countOn(ymd()), g = goal(), rem = store.get('reminder', {on: false, h: 18, m: 0});
  const canRem = NATIVE && typeof NATIVE.setReminder === 'function';
  const narr = G.narration, nrec = G.audioCount();
  panel('🔥 יעד יומי והגדרות לימוד', `<div class="big">🔥 ${s}</div><p>${s ? `רצף של ${s} ${s === 1 ? 'יום' : 'ימים'}` : 'עוד אין רצף. מתחילים היום!'} · השיא שלכם: ${Math.max(s, store.get('bestStreak', 0))} · היום: ${c} מתוך ${g} סרטונים</p>
    <h3>היעד היומי</h3><div class="chips">${[2, 3, 5, 8].map(n => `<button data-goal="${n}" aria-pressed="${n === g}">${n} סרטונים ביום</button>`).join('')}</div>
    <h3>תזכורת יומית</h3>${canRem ? `<label class="sw"><input type="checkbox" id="remOn"${rem.on ? ' checked' : ''}><span>להזכיר לי כל יום (רק אם עוד לא עמדתי ביעד)</span><select id="remT">${[7, 8, 13, 15, 16, 17, 18, 19, 20, 21].map(h => `<option value="${h}"${h === rem.h ? ' selected' : ''}>${h}:00</option>`).join('')}</select></label>` :
      `<p class="note">${NATIVE ? 'תזכורות זמינות בגרסה החדשה של האפליקציה (2.0). אפשר להוריד אותה מכפתור ⟳.' : 'תזכורות עובדות באפליקציה לאנדרואיד.'}</p>`}
    <h3>קריינות</h3>
    ${[['auto', `קול גלגלת (מוקלט)${nrec ? ` · ${nrec} סרטונים` : ''}`, 'הקריין של גלגלת. בסרטונים שעוד לא הוקלטו: הקול של הטלפון'], ['phone', 'הקול של הטלפון', 'קול עברי של מנוע הדיבור בטלפון'], ['captions', 'כתוביות בלבד', 'בלי קריינות, רק מוזיקה וכתוביות']].map(([k, n, d]) => `<label class="sw"><input type="radio" name="narr" value="${k}"${k === narr ? ' checked' : ''}><span><b>${n}</b><br><small style="opacity:.7">${d}</small></span></label>`).join('')}
    <h3>💾 גיבוי והעברה</h3><p>שומרים את ההתקדמות (XP, צפיות, שמורים, טעויות, רצף) כקוד, ומדביקים אותו בטלפון אחר או אחרי התקנה מחדש.</p>
    <div class="two"><button class="btn alt" data-exp>יצירת קוד גיבוי</button><button class="btn alt" data-imp>שחזור מקוד</button></div><div id="bk"></div>`);
  lpB.onclick = e => {
    const b = e.target.closest('button');
    if (b && b.dataset.goal) { store.set('goal', +b.dataset.goal); syncGoalDays(); drawFire(); pushNative(); goalPanel(); drawTools(); }
    else if (b && b.hasAttribute('data-exp')) backupOut();
    else if (b && b.hasAttribute('data-imp')) backupIn();
    else if (b && b.hasAttribute('data-copy')) copy($('#bkT').value);
    else if (b && b.hasAttribute('data-do')) restore($('#bkT').value);
  };
  lpB.onchange = e => {
    if (e.target.name === 'narr') { G.setNarration(e.target.value); say('קריינות: ' + e.target.parentElement.querySelector('b').textContent); }
    if (e.target.id === 'remOn' || e.target.id === 'remT') {
      const r = {on: $('#remOn').checked, h: +$('#remT').value, m: 0}; store.set('reminder', r);
      pushNative(); nat('setReminder', r.on, r.h, r.m); say(r.on ? `⏰ תזכורת כל יום ב־${r.h}:00` : 'התזכורת כבויה');
    }
  };
}
const b64e = s => btoa(unescape(encodeURIComponent(s))), b64d = s => decodeURIComponent(escape(atob(s)));
function backupOut() {
  const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith('galgelet:') && !k.startsWith('galgelet:draft:')) o[k] = localStorage.getItem(k); }
  $('#bk').innerHTML = `<textarea id="bkT" readonly style="min-height:110px;font-size:12px;direction:ltr">GLG1${b64e(JSON.stringify(o))}</textarea><button class="btn" data-copy>העתקה</button><p class="note">שמרו את הקוד (למשל בהודעה לעצמכם). באפליקציה החדשה: יעד יומי → גיבוי → שחזור מקוד.</p>`;
}
function backupIn() { $('#bk').innerHTML = `<textarea id="bkT" style="min-height:110px;font-size:12px;direction:ltr" placeholder="GLG1…"></textarea><button class="btn" data-do>שחזור</button>`; }
function restore(code) {
  try {
    code = String(code).trim(); if (!code.startsWith('GLG1')) throw 0;
    const o = JSON.parse(b64d(code.slice(4)));
    Object.entries(o).forEach(([k, v]) => { if (k.startsWith('galgelet:')) localStorage.setItem(k, v); });
    if (o['galgelet:days'] && !o['galgelet:goalDays']) localStorage.removeItem('galgelet:goalDays'); // a code from before this list: it is made again from the restored days
    say('שוחזר! ✓ טוען מחדש…'); setTimeout(() => location.reload(), 900);
  } catch (e) { say('הקוד לא תקין. העתיקו אותו שוב, במלואו.'); }
}
function copy(t) {
  const done = () => say('הועתק ✓');
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, () => fallback());
  else fallback();
  function fallback() { const x = $('#bkT'); x.removeAttribute('readonly'); x.select(); try { document.execCommand('copy'); done(); } catch (e) { say('סמנו את הקוד והעתיקו ידנית'); } x.setAttribute('readonly', ''); }
}

/* ---------- 🎬 clip of the day + Android widget and reminder ---------- */
function clipOfDay() {
  const pool = VIDEOS.filter(v => v.g.includes(G.grade || 10)), fresh = pool.filter(v => !G.done.has(v.id)), L = fresh.length ? fresh : pool;
  if (!L.length) return null;
  let h = 0; for (const ch of ymd() + (G.grade || 10)) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return L[h % L.length];
}
function pushNative() {
  if (!NATIVE || typeof NATIVE.setWidget !== 'function') return;
  const v = clipOfDay(), c = countOn(ymd()), g = goal(), s = streak();
  nat('setWidget', JSON.stringify({streak: s, today: c, goal: g, done: c >= g, date: ymd(), clip: v ? v.id : '', title: v ? v.title : '', sub: v ? SUB[v.sub].n : '', color: v ? SUB[v.sub].c : '#a8231b',
    remind: s ? `🔥 רצף של ${s} ימים! עוד ${Math.max(1, g - c)} סרטונים כדי לשמור עליו` : `🎬 ${g} סרטונים קצרים היום? ${v ? 'מתחילים ב: ' + v.title : ''}`}));
}
window.__openClip = id => { if (byId[id]) { if (lpOpen) closePanel(); setTimeout(() => G.play([id], '🎬 הסרטון של היום'), 60); } };

/* ---------- tools on the topics screen ---------- */
function drawTools() {
  const mix = $('#mixBtn'); if (!mix) return;
  let t = $('#tools');
  if (!t) {
    t = document.createElement('div'); t.id = 'tools'; mix.after(t);
    t.innerHTML = `<label class="srch"><span aria-hidden="true">🔍</span><input type="search" id="qIn" placeholder="חיפוש סרטון, מושג או שם" aria-label="חיפוש" enterkeyhint="search"></label><div id="qres"></div><div class="tl"></div><button class="more" aria-expanded="false" aria-controls="tlMore"><b>עוד כלים</b><small></small><i aria-hidden="true"></i></button><div class="tl" id="tlMore" hidden></div>`;
    let qt = 0;
    $('#qIn').addEventListener('input', e => { clearTimeout(qt); qt = setTimeout(() => drawResults(e.target.value), 140); });
    t.addEventListener('click', e => {
      const r = e.target.closest('#qres button'); if (r) { const ids = JSON.parse($('#qres').dataset.ids || '[]'); G.play(ids, 'חיפוש: ' + $('#qIn').value, +r.dataset.i); return; }
      const m = e.target.closest('.more'); if (m) { const on = $('#tlMore').hidden; $('#tlMore').hidden = !on; m.setAttribute('aria-expanded', on); return; }
      const b = e.target.closest('.tl button'); if (!b) return;
      ({fire: goalPanel, day: () => { const v = clipOfDay(); v && G.play([v.id], '🎬 הסרטון של היום'); }, rev: () => review(false), sum: summaryPick, saved: savedPanel,
        plan: planPanel, form: () => formulas(''), prac: () => practice('')})[b.dataset.t]?.();
    });
  }
  const s = streak(), c = countOn(ymd()), g = goal(), d = dueKeys().length, a = allKeys().length, v = clipOfDay(), ex = nextExam(), pl = ex && planIds(ex), sv = [...G.saved].filter(id => byId[id]).length;
  // three tools stay above the subjects: the daily goal, the clip of the day (or today's part of the plan, once an exam date is set) and the mistakes to repeat
  const T = {
    fire: `<button data-t="fire" class="wide"><em>🔥</em><b>${s ? `רצף ${s} ${s === 1 ? 'יום' : 'ימים'}` : 'יעד יומי'}</b><small>היום ${Math.min(c, g)} מתוך ${g}</small><span class="pb"><i style="width:${Math.min(100, c / g * 100)}%"></i></span></button>`,
    day: v ? `<button data-t="day" class="hot"><em>🎬</em><b>הסרטון של היום</b><small>${esc(v.title)}</small></button>` : '',
    rev: `<button data-t="rev"${d ? ' class="hot"' : ''}><em>🔁</em><b>חזרה על טעויות</b><small>${d ? `${d} שאלות מחכות` : a ? `${a} בתור · אין להיום` : 'טעויות מהבוחן חוזרות לכאן'}</small>${d ? `<span class="cnt">${d}</span>` : ''}</button>`,
    sum: `<button data-t="sum"><em>📝</em><b>סיכום במילים שלי</b><small>ורואים אילו נושאים הזכרתם</small></button>`,
    plan: `<button data-t="plan"><em>📅</em><b>${ex ? `${esc(SUB[ex.s].n)} בעוד ${ex.left} ימים` : 'תוכנית לבגרות'}</b><small>${pl ? `${pl.short ? '⚠️ לא יספיק להכול · ' : ''}היום: ${plays(pl.ids.length)}` : 'מכניסים תאריך, מקבלים תוכנית'}</small></button>`,
    saved: `<button data-t="saved"><em>⭐</em><b>שמורים</b><small>${sv ? `${sv} סרטונים` : 'הרגעים ששמרתם'}</small></button>`,
    form: `<button data-t="form"><em>🧮</em><b>כרטיסיות נוסחאות</b><small>מתמטיקה 5 יח״ל</small></button>`,
    prac: PRACTICE.length ? `<button data-t="prac"><em>✍️</em><b>תרגול בסגנון בגרות</b><small>${PRACTICE.length} שאלות עם פתרון מלא</small></button>` : ''
  };
  const top = ['fire', ex || !v ? 'plan' : 'day', 'rev'], rest = ['sum', 'plan', 'day', 'saved', 'form', 'prac'].filter(k => T[k] && !top.includes(k));
  const NAMES = {sum: 'סיכום', plan: 'תוכנית לבגרות', day: 'הסרטון של היום', saved: 'שמורים', form: 'נוסחאות', prac: 'תרגול'};
  t.querySelector('.tl').innerHTML = top.map(k => T[k]).join('');
  $('#tlMore').innerHTML = rest.map(k => T[k]).join('');
  t.querySelector('.more small').textContent = rest.map(k => NAMES[k]).join(', ');
  if ($('#qIn').value) drawResults($('#qIn').value);
}
function drawResults(q) {
  const r = search(q), box = $('#qres');
  box.dataset.ids = JSON.stringify(r.map(v => v.id));
  box.innerHTML = q.trim().length < 2 ? '' : r.length ? r.map((v, i) => `<button data-i="${i}" style="--c:${SUB[v.sub].c}"><i></i><span class="x"><b>${esc(v.title)}</b><small>${esc(SUB[v.sub].n)} · ${esc(v.topic)} · ${v.g.map(g => GRADES[g]).join('/')}</small></span></button>`).join('') : '<p class="empty" style="margin:0">לא מצאנו. נסו מילה אחרת.</p>';
}
addEventListener('galgelet:browse', () => { drawTools(); });
drawFire(); if (G.view === 'browse') drawTools(); // (a saved grade opens the topics before this file is loaded)
// after an update the Android app may ask to open the clip from the widget
setTimeout(() => { const id = nat('pendingClip'); if (typeof id === 'string' && id) window.__openClip(id); pushNative(); const r = store.get('reminder', null); if (r && r.on) nat('setReminder', true, r.h, r.m); }, 600);

/* ---------- self-test (part of index.html?selftest=1) ---------- */
window.GalgeletLearn = {
  checkSummary, pairsFor, search, streak, syncGoalDays, planIds, FORMULAS, PRACTICE,
  practice(id) { const p = PRACTICE.find(p => p.id === id); if (p) problem(p, p.sub); else practice(''); }, // from the end of a clip (its field prac)
  async selfTest() {
    const errors = [], warnings = [], info = {};
    const v = VIDEOS.find(x => qs(x).length === 3 && x.s.some(s => yearsIn(s.say).length)) || VIDEOS[0];
    const told = x => x.s.map(sc => sc.say).join(' '), good = told(v);
    const R1 = checkSummary([v.id], good), R2 = checkSummary([v.id], 'אני אוהב פיצה עם גבינה צהובה ושוקולד מריר בערב, וגם לשחק כדורגל עם חברים בפארק');
    info.summary = {clip: v.id, good: R1.score, unrelated: R2.score};
    if (R1.score < 80) errors.push(`summary: the clip's own narration covers only ${R1.score}% of its topics (${v.id})`);
    if (R2.score > 0) errors.push(`summary: an unrelated text covers ${R2.score}% of the topics`);
    // a full summary in a student's own words finds most topics, one sentence finds few
    if (byId.reparations) {
      const full = checkSummary(['reparations'], 'בשנת 1952 ישראל חתמה עם מערב גרמניה על הסכם השילומים. בן גוריון תמך בהסכם כי המדינה הייתה במצב כלכלי קשה וצריך היה כסף לקלוט עולים. מנחם בגין התנגד וטען שזה כסף דמים. בסוף הכנסת אישרה, והכסף שימש לבניית תשתיות כמו אוניות, רכבות וחשמל.').score, one = checkSummary(['reparations'], 'ראיתי סרטון על הסכם השילומים עם גרמניה. מנחם בגין התנגד להסכם ואמר שזה כסף דמים.').score;
      info.ownWords = {full, one};
      if (full < 75 || one > 50) errors.push(`summary: own-words test out of range (full ${full}%, one sentence ${one}%)`);
    }
    const sc = v.s.find(s => yearsIn(s.say).length), y = yearsIn(sc.say)[0];
    const bad = checkSummary([v.id], good + ' ' + sc.say.replace(String(y), String(y + 7)));
    info.yearCheck = bad.warn.length > 0;
    if (!info.yearCheck) warnings.push(`summary: did not notice a wrong year (${y + 7} instead of ${y}) in ${v.id}`);
    let low = 0; VIDEOS.forEach(x => { if (checkSummary([x.id], told(x)).score < 80) low++; });
    info.lowSelfScore = low;
    if (low > VIDEOS.length * .1) warnings.push(`summary: ${low} clips find under 80% of their topics even in their own narration`);
    if (!search(v.title.split(' ')[0] + ' ' + (v.title.split(' ')[1] || '')).some(x => x.id === v.id)) errors.push(`search did not find "${v.title}"`);
    if (FORMULAS.length < 40) errors.push('formula cards missing');
    info.practice = PRACTICE.length;
    if (!PRACTICE.length) warnings.push('no practice questions loaded (data/practice.js)');
    // self-check pairs: well formed, about a real scene, and each one can be reached by a summary of its clip
    let np = 0; Object.entries(PAIRS()).forEach(([id, L]) => {
      const x = byId[id]; if (!x) return errors.push(`selfcheck: no clip ${id}`);
      const sis = new Set(ideasOf(x).map(i => i.si)); np += L.length;
      L.forEach((p, n) => { if (p.length !== 4 || !p[0].length || p[0].some(k => !x.s[k]) || p.slice(1).some(t => typeof t !== 'string' || !t) || p[1] === p[2]) errors.push(`selfcheck ${id} #${n + 1}: bad pair`); else if (!p[0].some(k => sis.has(k))) errors.push(`selfcheck ${id} #${n + 1}: no topic at scenes ${p[0]} (topics: ${[...sis]})`); });
      if (!pairsFor(checkSummary([id], told(x))).length) errors.push(`selfcheck ${id}: a full summary shows no pair`);
    });
    info.pairs = np;
    VIDEOS.forEach(v => { if (v.prac && !PRACTICE.some(p => p.id === v.prac)) errors.push(`${v.id}: the practice question ${v.prac} does not exist`); });
    PRACTICE.forEach((p, i) => { if (!p.id || !SUB[p.sub] || !p.q || !Array.isArray(p.steps) || !p.steps.length || !p.a) errors.push(`practice #${i + 1} (${p.id || '?'}) is incomplete`); });
    // the streak: a day that reached its goal stays reached when the goal changes; a day that did not, does not become one
    const SK = ['days', 'goal', 'goalDays', 'bestStreak'], was = SK.map(x => localStorage.getItem('galgelet:' + x));
    try {
      const t = ymd(), set = (g, n) => { store.set('goal', g); store.set('days', Object.fromEntries([1, 2, 3, 4].map(i => [addDays(t, -i), Array.from({length: n[i - 1]}, (_, j) => 'x' + j)]))); localStorage.removeItem('galgelet:goalDays'); syncGoalDays(); };
      set(3, [3, 3, 4, 2]); if (streak() !== 3) errors.push(`streak: ${streak()} instead of 3 days`);
      goalPanel(); lpB.querySelector('[data-goal="8"]').click(); if (goal() !== 8 || streak() !== 3) errors.push(`streak: raising the goal changed it from 3 to ${streak()}`);
      lpB.querySelector('[data-goal="2"]').click(); if (streak() !== 3) errors.push(`streak: lowering the goal changed it from 3 to ${streak()}`);
      store.set('goal', 2); const d = store.get('days', {}); d[t] = ['a', 'b']; store.set('days', d); syncGoalDays(); if (streak() !== 4) errors.push('streak: today was not added when its goal was reached');
      closePanel();
    } finally { SK.forEach((x, i) => was[i] == null ? localStorage.removeItem('galgelet:' + x) : localStorage.setItem('galgelet:' + x, was[i])); drawFire(); }
    // the plan says when there is no time for everything, and then takes one clip from each topic first
    {
      const s = Object.keys(SUB).map(x => [x, VIDEOS.filter(y => y.sub === x && !G.done.has(y.id)).length]).sort((a, b) => b[1] - a[1])[0][0];
      const near = planIds({s, left: 3}), far = planIds({s, left: 300}), tp = near.ids.map(i => byId[i].topic);
      if (!near.short || near.ids.length !== 8 || near.reach >= near.left) errors.push('plan: no warning when the days are not enough');
      if (far.short || far.ids.length !== far.per) errors.push('plan: a warning although there is time for everything');
      if (new Set(tp).size < Math.min(8, new Set(VIDEOS.filter(y => y.sub === s && y.g.some(g => g <= Math.max(G.grade, 10))).map(y => y.topic)).size)) errors.push('plan: with little time, a topic repeats before every topic was seen');
    }
    const k = v.id + '#0', before = store.get('mist', {});
    dispatchEvent(new CustomEvent('galgelet:answer', {detail: {id: v.id, n: 0, ok: false}}));
    if (!store.get('mist', {})[k]) errors.push('a wrong answer was not saved for review'); store.set('mist', before);
    try { [goalPanel, savedPanel, planPanel, summaryPick, () => review(true), () => formulas(''), () => practice(''), () => summary([v.id], 'בדיקה')].forEach(f => f()); closePanel(); } catch (e) { errors.push('a learning panel failed to open: ' + e.message); }
    G.browse(); await new Promise(r => setTimeout(r, 30));
    if (!document.querySelector('#tools .tl button')) errors.push('the learning tools did not appear on the topics screen');
    if (document.querySelectorAll('#tools .tl:not([hidden]) button').length > 3) errors.push('more than three tools before the subjects');
    ['fire', 'day', 'rev', 'sum', 'plan', 'saved', 'form', 'prac'].forEach(k => { if (document.querySelectorAll(`#tools [data-t=${k}]`).length !== 1) errors.push(`the tool "${k}" is not on the topics screen exactly once`); });
    return {errors, warnings, info};
  }
};
})();
