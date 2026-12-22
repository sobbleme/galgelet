/* גלגלת — app layer, loaded only in the installable build (app/).
   Offline cache, install button, update button, narrator voice picker, "new" badges, Android back button, screen awake. */
(() => {
'use strict';
const INFO = {"v":"2026.12.22-2","date":"2026-12-22","clips":137,"notes":["42 סרטונים חדשים לי״א ולי״ב: מתמטיקה 5 יח״ל עם גרפים שמזיזים, פיזיקה, כימיה, ביולוגיה, היסטוריה, תנ״ך ומדעי המחשב · כתיבת סיכום אחרי צפייה, עם בדיקה מה נכון ומה נשכח · חזרה חכמה על טעויות · תוכנית לבגרות · דפי נוסחאות · תרגול בגרות עם פתרון מלא · רצף יומי, תזכורת ווידג׳ט · חיפוש ומהירות · קריינות מוקלטת שמתווספת בהדרגה"],"apk":3,"apkUrl":"https://github.com/sobbleme/galgelet/releases/latest/download/galgelet.apk","audio":28,"files":["app.js","data/audio.js","data/g10.js","data/g11.js","data/g12.js","data/lashon.js","data/lit.js","data/practice.js","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png","icons/maskable-192.png","icons/maskable-512.png","index.html","learn.js","manifest.webmanifest","native.js"],"sums":{"audio/_no.mp3":"ee80ae9ec53a","audio/_ok.mp3":"1ed313cb0876","audio/aliyah1.mp3":"18d3986388c3","audio/aliyah1.q.mp3":"4580ad47ae1b","audio/aliyah2.mp3":"4364678f7959","audio/aliyah2.q.mp3":"f7c4cdd113c2","audio/balfour.mp3":"e54524198b64","audio/balfour.q.mp3":"8e527347d5b0","audio/creation.mp3":"011f8cf4dd08","audio/creation.q.mp3":"7395aa027866","audio/dreyfus.mp3":"bc9b1552f968","audio/dreyfus.q.mp3":"bf7823977e9c","audio/herzl.mp3":"f63027f14d00","audio/herzl.q.mp3":"4756f16cb752","audio/independence.mp3":"1f1d8d39e668","audio/independence.q.mp3":"4dcf8f0d1550","audio/mandate.mp3":"0c16008f1277","audio/mandate.q.mp3":"88f38f23b200","audio/nationalism.mp3":"1bb78e1e60ff","audio/nationalism.q.mp3":"8c62f51acef1","audio/necklace1.mp3":"0670fe5b4e71","audio/necklace1.q.mp3":"085bf905802f","audio/presperfect.mp3":"7063f2938b72","audio/presperfect.q.mp3":"f8a9efdd4b75","audio/sarajevo.mp3":"4dc8f09ebe85","audio/sarajevo.q.mp3":"0035cfe13a37","audio/uganda.mp3":"0e6841d8113c","audio/uganda.q.mp3":"1111fffeaa15","data/audio.js":"8d157378d4d5","data/g10.js":"415a07e2a4ce","data/g11.js":"1fa78aff3588","data/g12.js":"28f5dbc26799","data/lashon.js":"93f257634954","data/lit.js":"b6a843dcd03c","data/practice.js":"7521d5d5a660","icons/icon-180.png":"5e5cb73eda6c","icons/icon-192.png":"054f365801e7","icons/icon-512.png":"fa66e4fb363a","icons/maskable-192.png":"ced29ed6cd69","icons/maskable-512.png":"075dc55e6469","index.html":"e9f9cd80fd6b","learn.js":"7e415b4aeba6","manifest.webmanifest":"b510eb6a7905","native.js":"31e07a826096","app.js":"2026.12.22-2"}}; // {v, date, clips, notes[], files[], sums{}, audio, apk, apkUrl} written by build.sh
// inside the Android app (window.GalgeletNative) the page is served from the APK, so updates come from the live site
const NATIVE = window.GalgeletNative || null;
const REMOTE = 'https://sobbleme.github.io/galgelet/';
const APK_URL = INFO.apkUrl || 'https://github.com/sobbleme/galgelet/releases/latest/download/galgelet.apk';
let NI = {versionCode: 0, versionName: ''};
try { if (NATIVE) NI = JSON.parse(NATIVE.info()); } catch (e) {}
const $ = s => document.querySelector(s);
const ls = {
  get(k, d) { try { const v = localStorage.getItem('galgelet:' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('galgelet:' + k, JSON.stringify(v)); } catch (e) {} }
};
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const standalone = () => !!NATIVE || matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const samsung = /SamsungBrowser/i.test(navigator.userAgent);
const CLIPS = (window.GALGELET || []).flat().filter(v => v && v.id);
// versions like 2026.12.21-3, compared number by number
const newerV = (a, b) => { const x = String(a).split(/\D+/).map(Number), y = String(b).split(/\D+/).map(Number); for (let i = 0; i < Math.max(x.length, y.length); i++) { const p = x[i] || 0, q = y[i] || 0; if (p !== q) return p > q; } return false; };
const fmtDate = d => { const [y, m, dd] = String(d).split('-'); return dd && m && y ? `${+dd}.${+m}.${y}` : d; };

/* ---------- look ---------- */
const st = document.createElement('style');
st.textContent = `
.ab{position:relative;display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.ab button{position:relative;display:inline-flex;align-items:center;gap:6px;border:2px solid #111;background:#fff;color:#111;border-radius:99px;min-height:44px;padding:0 14px;font-weight:800;font-size:15px;box-shadow:0 3px 0 #111}
.ab button:active{transform:translateY(2px);box-shadow:0 1px 0 #111}
.ab button svg{width:20px;height:20px;flex:none}
.ab button.i{padding:0;width:44px;justify-content:center}
.ab button.busy svg{animation:abspin .8s linear infinite}
.ab button.dot::after{content:'';position:absolute;top:-4px;inset-inline-end:-4px;width:14px;height:14px;border-radius:50%;background:#ff3b30;border:2px solid #fff}
@keyframes abspin{to{transform:rotate(-360deg)}}
#start .ab{position:absolute;top:max(14px,env(safe-area-inset-top));inset-inline-start:16px;z-index:3}
#browse header h1{flex-basis:100%}
#browse .ab{order:5;margin-inline-start:auto}
#start .ph{top:calc(max(14px,env(safe-area-inset-top)) + 66px);width:min(40%,190px)}
#start .vhint{position:relative;border:0;text-align:start;background:#0000004d;border-radius:14px;padding:10px 14px;font-weight:700;font-size:14px;color:#fff}
#start .vhint b{color:var(--y)}
.newb{display:inline-block;margin-inline-start:8px;background:var(--y);color:#111;font-style:normal;font-size:12px;font-weight:900;border-radius:99px;padding:1px 9px;transform:rotate(-3deg);vertical-align:2px}
#mixBtn .newb{background:#111;color:var(--y)}
#sheet{position:fixed;inset:0;z-index:60;display:flex;align-items:flex-end;justify-content:center;background:#000b;opacity:0;pointer-events:none;transition:opacity .2s}
#sheet.on{opacity:1;pointer-events:auto}
#sheet .pan{width:100%;max-width:460px;max-height:90vh;overflow-y:auto;background:#1b1916;border-radius:26px 26px 0 0;border-top:4px solid var(--y);padding:22px 18px max(22px,env(safe-area-inset-bottom));transform:translateY(40px);transition:transform .25s}
#sheet.on .pan{transform:none}
#sheet h2{margin:0 0 6px;font-size:28px;font-weight:900;line-height:1.1}
#sheet h3{margin:20px 0 8px;font-size:17px;font-weight:800;color:var(--y)}
#sheet p,#sheet li{margin:4px 0;font-size:15px;opacity:.88}
#sheet ol,#sheet ul{padding-inline-start:22px;margin:6px 0}
#sheet .sbtn{display:block;width:100%;border:0;border-radius:16px;background:var(--y);color:#111;min-height:56px;font-size:18px;font-weight:900;margin-top:14px}
#sheet .sbtn.alt{background:#ffffff1f;color:#fff}
#sheet .sbtn:disabled{opacity:.6}
#sheet .vl label{display:flex;align-items:center;gap:10px;background:#ffffff14;border-radius:14px;padding:8px 12px;margin-top:8px;min-height:54px}
#sheet .vl input{width:22px;height:22px;accent-color:#ffd60a;flex:none}
#sheet .vl span{flex:1;line-height:1.25}
#sheet .vl small{display:block;opacity:.6;font-size:12px;direction:ltr;text-align:end}
#sheet .vl button{border:0;border-radius:99px;background:#ffffff26;min-height:40px;padding:0 14px;font-weight:800;flex:none}
#sheet .bar{height:12px;border-radius:6px;background:#ffffff22;overflow:hidden;margin-top:14px}
#sheet .bar i{display:block;height:100%;width:0;background:var(--y);border-radius:6px;transition:width .2s}
#sheet .stat{display:flex;gap:8px;flex-wrap:wrap;margin-top:6px}
#sheet .stat span{background:#ffffff1a;border-radius:99px;padding:3px 12px;font-size:14px;font-weight:700}
#sheet .note{font-size:13px;opacity:.65}
`;
document.head.appendChild(st);

const IC = {
  upd: '<path d="M4 12a8 8 0 1 0 2.3-5.7M4 4v4.5h4.5"/>',
  gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.6M12 18.6v2.6M21.2 12h-2.6M5.4 12H2.8M18.5 5.5l-1.8 1.8M7.3 16.7l-1.8 1.8M18.5 18.5l-1.8-1.8M7.3 7.3L5.5 5.5"/>',
  get: '<path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/>'
};
const ico = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;

/* ---------- toast (reuses the player's) ---------- */
let tT = 0;
function say(msg, ms = 2800) {
  const t = $('#toast'); if (!t) return;
  t.textContent = msg; t.classList.add('show');
  clearTimeout(tT); tT = setTimeout(() => t.classList.remove('show'), ms);
}

/* ---------- bottom sheet ---------- */
const sheet = document.createElement('div');
sheet.id = 'sheet'; sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-modal', 'true');
sheet.innerHTML = '<div class="pan"></div>';
document.body.appendChild(sheet);
const pan = sheet.firstChild;
let sheetOpen = false, ignorePop = 0;
function openSheet(html, label) {
  pan.innerHTML = html + '<button class="sbtn alt" data-x>סגירה</button>';
  sheet.setAttribute('aria-label', label || 'חלון');
  sheet.classList.add('on'); pan.scrollTop = 0;
  if (!sheetOpen) { history.pushState({sheet: 1}, ''); sheetOpen = true; }
  setTimeout(() => pan.querySelector('button')?.focus(), 50);
}
function closeSheet(fromPop) {
  if (!sheetOpen) return;
  sheetOpen = false; sheet.classList.remove('on');
  if (!fromPop) { ignorePop++; history.back(); }
}
sheet.addEventListener('click', e => {
  if (e.target === sheet || e.target.closest('[data-x]')) return closeSheet();
  const b = e.target.closest('button'); if (!b) return;
  if (b.hasAttribute('data-go')) applyUpdate();
  else if (b.hasAttribute('data-upd')) checkUpdate(true);
  else if (b.hasAttribute('data-inst')) install();
  else if (b.hasAttribute('data-vhelp')) voiceHelp();
  else if (b.hasAttribute('data-try')) tryVoice(b.dataset.try);
  else if (b.hasAttribute('data-apk')) { if (NATIVE) NATIVE.openUrl(APK_URL); else location.href = APK_URL; }
  else if (b.hasAttribute('data-ttsdl')) NATIVE && NATIVE.installVoice();
});
sheet.addEventListener('change', e => {
  const m = e.target.closest('input[name=music]'); if (m) { SND && SND.setStyle(m.value); return; }
  const fx = e.target.closest('input[name=sfx]'); if (fx) { SND && SND.setEffects(fx.checked); return; }
  const nr = e.target.closest('input[name=narr]'); if (nr) { window.Galgelet && window.Galgelet.setNarration(nr.value); return; }
  const r = e.target.closest('input[name=voice]'); if (!r) return;
  ls.set('voiceName', r.value);
  dispatchEvent(new Event('galgelet:voice'));
  tryVoice(r.value);
});
addEventListener('keydown', e => { if (e.key === 'Escape' && sheetOpen) closeSheet(); });

/* ---------- app buttons on the start screen and the topic screen ---------- */
const SND = window.GalgeletSound;
let updReady = false, checking = false, deferred = null, voiceFailed = false;
addEventListener("galgelet:voicefail", () => { voiceFailed = true; drawBars(); });
addEventListener("galgelet:voice", () => { if (voiceFailed) { voiceFailed = false; drawBars(); } });
function bar(where) {
  const el = document.createElement('div');
  el.className = 'ab'; el.dataset.where = where;
  where === 'start' ? $('#start').appendChild(el) : $('#browse header h1').after(el);
  return el;
}
const bars = [bar('start'), bar('browse')];
function drawBars() {
  bars.forEach(el => {
    const inst = el.dataset.where === 'start' && !standalone();
    el.innerHTML =
      (inst ? `<button data-a="inst">${ico(IC.get)}התקנה</button>` : '') +
      `<button class="i${updReady ? ' dot' : ''}${checking ? ' busy' : ''}" data-a="upd" aria-label="${updReady ? 'יש עדכון חדש' : 'בדיקת עדכונים'}">${ico(IC.upd)}</button>` +
      `<button class="i${voiceFailed ? ' dot' : ''}" data-a="set" aria-label="${voiceFailed ? 'הגדרות: הקול לא עובד' : 'הגדרות'}">${ico(IC.gear)}</button>`;
  });
}
bars.forEach(el => el.addEventListener('click', e => {
  const a = e.target.closest('button')?.dataset.a;
  if (a === 'inst') install();
  else if (a === 'upd') updReady ? updateSheet(lastInfo) : checkUpdate(true);
  else if (a === 'set') settings();
}));
drawBars();

/* ---------- service worker: offline + updates ---------- */
let reg = null, wantReload = false, lastInfo = null;
if (!NATIVE && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').then(r => {
    reg = r;
    if (r.waiting && navigator.serviceWorker.controller) markReady(null);
    r.addEventListener('updatefound', () => {
      const w = r.installing;
      w?.addEventListener('statechange', () => { if (w.state === 'installed' && navigator.serviceWorker.controller) markReady(null); });
    });
  }).catch(() => {});
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (wantReload) location.reload(); });
  navigator.serviceWorker.addEventListener('message', e => {
    const d = e.data || {};
    if (d.t === 'progress') {
      const i = pan.querySelector('.bar i'), s = pan.querySelector('.st');
      if (i) i.style.width = Math.round(d.n / d.of * 100) + '%';
      if (s) s.textContent = `מוריד… ${d.n} מתוך ${d.of} קבצים`;
    }
  });
}
function markReady(info) {
  if (info) lastInfo = info;
  if (!updReady) { updReady = true; drawBars(); }
  const v = lastInfo?.v || 'next';
  if (ls.get('toldV', '') !== v) { ls.set('toldV', v); say('יש עדכון חדש לגלגלת! לחצו על ⟳ כדי לקבל אותו', 4200); }
}
async function checkUpdate(manual) {
  if (checking) return;
  if (!navigator.onLine) { if (manual) say('אין חיבור לאינטרנט. כל מה שכבר יש באפליקציה עובד גם בלי.', 3600); return; }
  checking = true; drawBars();
  try {
    const r = await fetch((NATIVE ? REMOTE : '') + 'version.json?t=' + Date.now(), {cache: 'no-store'});
    if (!r.ok) throw new Error(r.status);
    const info = await r.json();
    ls.set('checked', Date.now());
    // new clips: red dot until updated. A new app build only: the dot once, then it waits quietly in this sheet
    const fresh = newerV(info.v, INFO.v), apk = apkNewer(info);
    if (fresh || (apk && +ls.get('apkSeen', 0) < +info.apk)) { markReady(info); if (manual) updateSheet(info); }
    else if (manual && apk) updateSheet(info);
    else if (manual) say(`יש לכם את הגרסה הכי חדשה ✓ (${INFO.clips} סרטונים)`, 3200);
  } catch (e) {
    if (manual) say('לא הצלחנו לבדוק עדכונים. נסו שוב עוד רגע.', 3200);
  } finally { checking = false; drawBars(); }
}
// a new Android app build (Java side) needs a fresh APK; new clips do not
const apkNewer = info => !!NATIVE && +info.apk > +NI.versionCode;
function updateSheet(info) {
  if (!info) { checkUpdate(true); return; }
  lastInfo = info;
  const add = info.clips - INFO.clips, content = newerV(info.v, INFO.v);
  if (apkNewer(info)) ls.set('apkSeen', +info.apk);
  if (!content && updReady) { updReady = false; drawBars(); }
  const notes = (info.notes || []).map(n => `<li>${esc(n)}</li>`).join('');
  openSheet(`<h2>יש עדכון! 🎉</h2>
    ${content ? `<div class="stat"><span>גרסה ${esc(info.v)}</span><span>${+info.clips} סרטונים</span>${add > 0 ? `<span>‎+${add} חדשים</span>` : ''}</div>
    ${notes ? `<h3>מה חדש</h3><ul>${notes}</ul>` : ''}
    <div class="bar" hidden><i></i></div><p class="st" aria-live="polite"></p>
    <button class="sbtn" data-go>לעדכן עכשיו</button>
    <p class="note">העדכון לוקח כמה שניות. ההתקדמות, ה־XP והשמורים נשארים.</p>` : ''}
    ${apkNewer(info) ? `<h3>גרסה חדשה של האפליקציה עצמה</h3>
    ${+NI.versionCode < 3 && +info.apk >= 3 ? `<p>גלגלת 2.0: קול קריין מוקלט, תזכורת יומית, ווידג׳ט ״הסרטון של היום״, ועדכונים מהירים יותר.</p>
    <p style="background:#ffd60a26;border-radius:12px;padding:10px 12px;opacity:1"><b>פעם אחת בלבד:</b> לפני ההתקנה מוחקים את גלגלת הישנה (לחיצה ארוכה על הסמל ← הסרה). מכאן והלאה כל גרסה תותקן ישר מעל הקודמת.<br>כדי לשמור XP, רצף ושמורים: קודם ״לעדכן עכשיו״ למעלה, ואז 🔥 ← ״יצירת קוד גיבוי״, מעתיקים, ואחרי ההתקנה ״שחזור מקוד״.</p>` :
    `<p>${content ? 'זה לא חובה: הסרטונים מתעדכנים בכפתור למעלה. ' : 'הסרטונים כבר מעודכנים ✓ '}יש גם גרסה חדשה של האפליקציה עצמה.</p>`}
    <button class="sbtn${content ? ' alt' : ''}" data-apk>להורדת האפליקציה החדשה</button>` : ''}`, 'עדכון');
}
async function applyUpdate() {
  const go = pan.querySelector('[data-go]'), s = pan.querySelector('.st'), b = pan.querySelector('.bar');
  if (!go) return;
  if (!navigator.onLine) { s.textContent = 'אין חיבור לאינטרנט. התחברו ונסו שוב.'; return; }
  go.disabled = true; go.textContent = 'מוריד את העדכון…'; if (b) b.hidden = false;
  if (NATIVE) {
    // the Android app downloads the new files itself, swaps them in and reloads
    const fail = () => { go.disabled = false; go.textContent = 'לנסות שוב'; if (s) s.textContent = 'ההורדה נכשלה. בדקו שיש אינטרנט ונסו שוב.'; };
    window.__nativeUpdateFailed = fail;
    window.__nativeProgress = (n, of) => {
      const i = pan.querySelector('.bar i'); if (i) i.style.width = Math.round(n / of * 100) + '%';
      if (s) s.textContent = n < of ? `מוריד… ${n} מתוך ${of} קבצים` : 'מתקין…';
    };
    const info = lastInfo;
    if (!info || !Array.isArray(info.files) || !info.files.length) { fail(); return; }
    // the app needs only the page, the code and the clips (icons and manifest are for the website)
    const skip = f => /^icons\/|manifest/.test(f);
    const files = info.files.filter(f => !skip(f));
    let tries = 0;
    let run = () => { tries++; NATIVE.update(REMOTE, JSON.stringify(files), info.v); };
    // app 2.0+: only files whose fingerprint changed are downloaded (the recordings are big)
    if (info.sums && typeof info.sums === 'object' && +NI.versionCode >= 3 && typeof NATIVE.update2 === 'function') {
      const list = Object.keys(info.sums).filter(f => !skip(f)).map(f => [f, String(info.sums[f])]);
      run = () => { tries++; NATIVE.update2(REMOTE, JSON.stringify(list), info.v); };
    }
    // a dropped connection gets 2 automatic retries before asking the user
    window.__nativeUpdateFailed = () => { if (tries < 3) { if (s) s.textContent = 'החיבור נקטע, מנסה שוב…'; setTimeout(run, 1500 * tries); } else fail(); };
    run();
    return;
  }
  wantReload = true;
  try {
    if (!reg) { location.reload(); return; }
    let w = reg.waiting || reg.installing;
    if (!w) { await reg.update(); w = reg.waiting || reg.installing; }
    if (!w) { location.reload(); return; }
    await new Promise((ok, no) => {
      const chk = () => { if (w.state === 'installed' || w.state === 'activated') ok(); else if (w.state === 'redundant') no(); };
      chk(); w.addEventListener('statechange', chk); setTimeout(no, 180000);
    });
    if (s) s.textContent = 'מתקין…';
    const bi = pan.querySelector('.bar i'); if (bi) bi.style.width = '100%';
    w.postMessage('skip');
    setTimeout(() => location.reload(), 5000);
  } catch (e) {
    wantReload = false; go.disabled = false; go.textContent = 'לנסות שוב';
    if (s) s.textContent = 'ההורדה נכשלה. בדקו שיש אינטרנט ונסו שוב.';
  }
}
// quiet checks: on launch, when coming back online, and when the app returns after a few hours
setTimeout(() => checkUpdate(false), 2500);
addEventListener('online', () => { say('חזרתם לאינטרנט ✓'); checkUpdate(false); });
addEventListener('offline', () => say('אין אינטרנט, ממשיכים במצב לא מקוון. הכול שמור בטלפון.', 3600));
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && Date.now() - ls.get('checked', 0) > 4 * 3600e3) checkUpdate(false);
});
navigator.storage?.persist?.().catch(() => {});

/* ---------- after an update: what's new + "חדש" badges on topics ---------- */
const ids = CLIPS.map(v => v.id), known = ls.get('known', null), prevV = ls.get('appV', null);
let added = [];
if (known) {
  const k = new Set(known); added = ids.filter(i => !k.has(i));
  if (added.length) ls.set('fresh', [...new Set([...ls.get('fresh', []), ...added])]);
}
ls.set('known', ids); ls.set('appV', INFO.v);
if (prevV && prevV !== INFO.v) setTimeout(() => {
  const notes = (INFO.notes || []).map(n => `<li>${esc(n)}</li>`).join('');
  openSheet(`<h2>עודכן! ✨</h2>
    <div class="stat"><span>גרסה ${esc(INFO.v)}</span><span>${INFO.clips} סרטונים</span>${added.length ? `<span>‎+${added.length} חדשים</span>` : ''}</div>
    ${notes ? `<h3>מה חדש</h3><ul>${notes}</ul>` : ''}
    <p class="note">נושאים עם סרטונים חדשים מסומנים ב״חדש״.</p>`, 'מה חדש');
}, 700);
function badges() {
  const fresh = ls.get('fresh', []); if (!fresh.length) return;
  const done = new Set(ls.get('done', [])), left = fresh.filter(id => !done.has(id));
  if (left.length !== fresh.length) ls.set('fresh', left);
  const fs = new Set(left), g = ls.get('grade', 0);
  document.querySelectorAll('#subs button[data-topic]').forEach(b => {
    const n = CLIPS.filter(v => fs.has(v.id) && v.sub === b.dataset.sub && v.topic === b.dataset.topic && (v.g || []).includes(g)).length;
    const bb = b.querySelector('b'); if (!n || !bb || bb.querySelector('.newb')) return;
    bb.insertAdjacentHTML('beforeend', `<i class="newb">${n === 1 ? 'חדש' : n + ' חדשים'}</i>`);
  });
  const m = $('#mixBtn b'), n = CLIPS.filter(v => fs.has(v.id) && (v.g || []).includes(g)).length;
  if (m && n && !m.querySelector('.newb')) m.insertAdjacentHTML('beforeend', `<i class="newb">${n} חדשים</i>`);
}
new MutationObserver(badges).observe($('#subs'), {childList: true});

/* ---------- install ---------- */
addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; });
addEventListener('appinstalled', () => { deferred = null; drawBars(); closeSheet(); say('גלגלת הותקנה! היא מחכה לכם במסך הבית 🎉', 4000); });
async function install() {
  if (standalone()) { say('גלגלת כבר מותקנת ✓'); return; }
  if (deferred) {
    try { deferred.prompt(); await deferred.userChoice; } catch (e) {}
    deferred = null; return;
  }
  const sam = `<h3>בדפדפן של סמסונג (Samsung Internet)</h3><ol>
    <li>לוחצים על התפריט ☰ בתחתית המסך.</li>
    <li>בוחרים ״הוספת דף אל״ ואז ״מסך הבית״.</li>
    <li>מאשרים ב״הוספה״.</li></ol>
    <p class="note">לפעמים מופיע גם אייקון התקנה בשורת הכתובת. אפשר ללחוץ גם עליו.</p>`;
  const chr = `<h3>ב־Chrome</h3><ol>
    <li>לוחצים על ⋮ בפינה העליונה.</li>
    <li>בוחרים ״הוספה למסך הבית״ ואז ״התקנה״ (או ״התקנת האפליקציה״).</li></ol>
    <p class="note">ב־Chrome גלגלת מותקנת כאפליקציה מלאה: יש לה אייקון במסך הבית ובמגירת האפליקציות.</p>`;
  const apk = /Android/i.test(navigator.userAgent) ? `<h3>הכי מומלץ: האפליקציה לאנדרואיד</h3>
    <p>אפליקציה אמיתית עם קריינות בקול של הטלפון, שעובדת גם בלי אינטרנט ומתעדכנת בכפתור ⟳.</p>
    <button class="sbtn" data-apk>📥 להורדת גלגלת לאנדרואיד</button>
    <p class="note">אחרי ההורדה פותחים את הקובץ ומאשרים התקנה. אם הטלפון שואל, מאשרים התקנה ״ממקור זה״.</p>
    <h3>או: להוסיף את האתר למסך הבית</h3>` : '';
  openSheet(`<h2>מתקינים את גלגלת 📲</h2>
    <p>ככה היא תופיע במסך הבית כמו כל אפליקציה, תיפתח במסך מלא, תעבוד גם בלי אינטרנט ותתעדכן בלחיצה אחת.</p>
    ${apk}${samsung ? sam + chr : chr + sam}`, 'התקנה');
}

/* ---------- narrator voice (the phone's Hebrew text-to-speech) ---------- */
const synth = window.speechSynthesis || null;
const heVoices = () => synth ? synth.getVoices().filter(v => /^(he|iw)/i.test(v.lang)) : [];
function voiceName(v, i) {
  const n = v.name, tags = [];
  if (/network|online|natural|neural/i.test(n)) tags.push('איכות גבוהה · צריך אינטרנט');
  else if (/local/i.test(n) || v.localService) tags.push('עובד גם בלי אינטרנט');
  if (/asaf|avri|david|male/i.test(n)) tags.push('גבר');
  if (n === 'hebrew-default') return 'קול עברי (ברירת מחדל)';
  return `קול ${i + 1}${tags.length ? ' · ' + tags.join(' · ') : ''}`;
}
function tryVoice(name) {
  if (!synth) return;
  const v = heVoices().find(x => x.name === name) || null;
  try {
    synth.cancel();
    const u = new SpeechSynthesisUtterance('היי! ככה אני אקריין לכם את הסרטונים בגלגלת. מוכנים?');
    if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'he-IL';
    u.rate = ls.get('rate', 1);
    synth.speak(u);
  } catch (e) {}
}
function voiceHelp() {
  openSheet(`<h2>מוסיפים קול עברי 🗣️</h2>
    <p>גלגלת מקריינת עם הקול העברי של הטלפון. אם לא שומעים קריינות, צריך להוריד אותו פעם אחת:</p>
    ${NATIVE ? `<button class="sbtn" data-ttsdl>לפתוח את הורדת הקולות בטלפון</button><p class="note">שם בוחרים עברית ומורידים. אם זה לא נפתח, אפשר גם ידנית:</p>` : ''}
    <ol>
      <li>פותחים את <b>הגדרות</b> בטלפון.</li>
      <li>נכנסים ל<b>ניהול כללי</b> ואז ל<b>פלט המרת טקסט לדיבור</b>.</li>
      <li>במנוע המועדף בוחרים <b>Speech Services by Google</b>.</li>
      <li>לוחצים על גלגל השיניים שליד המנוע, ואז על <b>התקנת נתוני קול</b>.</li>
      <li>בוחרים <b>עברית</b> ומורידים.</li>
      <li>סוגרים ופותחים מחדש את גלגלת, ובוחרים קול בהגדרות.</li>
    </ol>
    <p class="note">השמות המדויקים בתפריטים יכולים להשתנות קצת בין דגמים. גם בלי קול, הכתוביות תמיד מוצגות.</p>`, 'קול עברי');
}
// the one setting for sound: recorded narrator → the phone's voice → captions only
function narrList() {
  const G = window.Galgelet; if (!G) return '';
  const n = G.narration, rec = G.audioCount(), all = G.VIDEOS.length;
  const opts = [['auto', 'קול גלגלת', rec ? `הקריין המוקלט (${rec} מתוך ${all} סרטונים). בשאר: הקול של הטלפון` : 'הקריין המוקלט, כשיש הקלטה. בשאר: הקול של הטלפון'],
    ['phone', 'הקול של הטלפון', 'מנוע הדיבור העברי של הטלפון, בכל הסרטונים'], ['captions', 'כתוביות בלבד', 'בלי קריינות: מוזיקה וכתוביות']];
  return `<div class="vl">${opts.map(([k, t, d]) => `<label><input type="radio" name="narr" value="${k}"${k === n ? ' checked' : ''}><span>${t}<small>${d}</small></span></label>`).join('')}</div>`;
}
function settings() {
  const vs = heVoices(), want = ls.get('voiceName', '');
  const has = vs.some(v => v.name === want);
  const list = vs.length ? `<div class="vl">
      <label><input type="radio" name="voice" value=""${has ? '' : ' checked'}><span>אוטומטי<small>auto</small></span><button data-try="">▶ נסו</button></label>
      ${vs.map((v, i) => `<label><input type="radio" name="voice" value="${esc(v.name)}"${v.name === want ? ' checked' : ''}><span>${esc(voiceName(v, i))}<small>${esc(v.name)}</small></span><button data-try="${esc(v.name)}">▶ נסו</button></label>`).join('')}
    </div><button class="sbtn alt" data-vhelp>איך מורידים עוד קולות?</button>`
    : `<p>לא מצאנו בטלפון קול בעברית, ולכן הסרטונים יוצגו עם כתוביות בלבד.</p><button class="sbtn" data-vhelp>איך מוסיפים קול עברי</button>`;
  openSheet(`<h2>הגדרות</h2>
    ${voiceFailed ? `<p style="background:#ff3b3033;border-radius:12px;padding:10px 12px;opacity:1">🔇 הקול שנבחר לא הצליח לקריין, אז כרגע מוצגות כתוביות בלבד. נסו לבחור קול אחר למטה (״▶ נסו״), או להוריד קול עברי.</p><button class="sbtn" data-vhelp>איך מורידים קול עברי</button>` : ''}
    ${SND ? `<h3>מוזיקה וצלילים</h3>
    <div class="vl">${SND.order.map(k => `<label><input type="radio" name="music" value="${k}"${k === SND.style ? ' checked' : ''}><span>${SND.names[k]}</span></label>`).join('')}
      <label><input type="checkbox" name="sfx"${SND.effects ? ' checked' : ''}><span>צלילים קטנים (מעברים, חידון, לייקים)</span></label></div>` : ''}
    <h3>קריינות</h3>${narrList()}
    <h3>הקול של הטלפון</h3>
    <p class="note">משמש בסרטונים שעוד לא הוקלטו, וכשבוחרים ״הקול של הטלפון״.</p>${list}
    <h3>עדכונים</h3>
    <div class="stat"><span>סרטונים: גרסה ${esc(INFO.v)}</span><span>${INFO.clips} סרטונים</span><span>עודכן ב־${esc(fmtDate(INFO.date))}</span>${NATIVE ? `<span>אפליקציה ${esc(NI.versionName)}</span>` : ''}</div>
    <button class="sbtn" data-upd>⟳ בדיקת עדכונים</button>
    ${standalone() ? '' : `<h3>התקנה</h3><button class="sbtn alt" data-inst>להתקין כאפליקציה</button>`}
    <h3>במצב לא מקוון</h3>
    <p>כל הסרטונים שמורים בטלפון ועובדים גם בטיסה, ברכבת ובלי חבילת גלישה.</p>`, 'הגדרות');
}
// first time in the app with no Hebrew voice (and most clips not recorded): one friendly hint on the start screen
setTimeout(() => {
  const G = window.Galgelet, recorded = G ? G.audioCount() / Math.max(1, G.VIDEOS.length) : 0;
  if (!synth || heVoices().length || recorded >= .5 || ls.get('vhint', false)) return;
  const b = document.createElement('button');
  b.className = 'vhint'; b.innerHTML = '🔇 אין קול עברי בטלפון. <b>איך מוסיפים?</b>';
  b.addEventListener('click', () => { ls.set('vhint', true); b.remove(); voiceHelp(); });
  $('#start h2')?.before(b);
}, 2500);

/* ---------- Android back button, status bar colour, screen awake ---------- */
const inFeed = () => $('#start').hidden && $('#browse').hidden;
let feedEntry = false, wl = null;
const meta = document.querySelector('meta[name=theme-color]');
async function wake(on) {
  if (NATIVE) { try { NATIVE.keepAwake(!!on); } catch (e) {} return; }
  try {
    if (on && !wl && 'wakeLock' in navigator && document.visibilityState === 'visible') {
      wl = await navigator.wakeLock.request('screen'); wl.addEventListener('release', () => { wl = null; });
    } else if (!on && wl) { const w = wl; wl = null; w.release(); }
  } catch (e) {}
}
function sync() {
  const f = inFeed();
  if (f && !feedEntry) { history.pushState({feed: 1}, ''); feedEntry = true; }
  else if (!f && feedEntry) { feedEntry = false; if (history.state && history.state.feed) { ignorePop++; history.back(); } }
  const col = !$('#start').hidden ? '#a8231b' : !$('#browse').hidden ? '#141210' : '#000000';
  if (meta) meta.content = col;
  if (NATIVE) try { NATIVE.setBarColor(col); } catch (e) {}
  wake(f);
}
new MutationObserver(sync).observe($('#start'), {attributes: true, attributeFilter: ['hidden']});
new MutationObserver(sync).observe($('#browse'), {attributes: true, attributeFilter: ['hidden']});
addEventListener('popstate', () => {
  if (ignorePop) { ignorePop--; return; }
  if (sheetOpen) { closeSheet(true); return; }
  if (feedEntry && inFeed()) { feedEntry = false; $('#back').click(); }
});
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') wake(inFeed()); });
})();
