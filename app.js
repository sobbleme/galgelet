/* גלגלת — app layer, loaded only in the installable build (app/).
   Offline cache, install button, update button, narrator voice picker, "new" badges, Android back button, screen awake. */
(() => {
'use strict';
const INFO = {"v":"2026.12.23-4","date":"2026-12-23","clips":184,"notes":["קריינות מוקלטת לעוד סרטונים: מתמטיקה, אזרחות ולשון","תיקוני ניסוח בסרטונים החדשים"],"apk":4,"apkUrl":"https://github.com/sobbleme/galgelet/releases/latest/download/galgelet.apk","audio":226,"files":["app.js","data/audio.js","data/g10.js","data/g11.js","data/g12.js","data/lashon.js","data/lit.js","data/practice.js","data/selfcheck.js","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png","icons/maskable-192.png","icons/maskable-512.png","index.html","learn.js","manifest.webmanifest","native.js"],"sums":{"audio/music/lofi.ogg":"cd63589538d4","audio/music/music.json":"24ab600b6d92","audio/music/piano.ogg":"c0127238aeef","audio/music/rain.ogg":"21493a06a274","audio/music/upbeat.ogg":"974518c4ada7","data/audio.js":"ff00ae7f2072","data/g10.js":"5c0aca4bec78","data/g11.js":"eec7b9c63da0","data/g12.js":"7ff73d2481b2","data/lashon.js":"c45665fecce4","data/lit.js":"c25f80e5d6a5","data/practice.js":"7521d5d5a660","data/selfcheck.js":"5a78634513c5","icons/icon-180.png":"5e5cb73eda6c","icons/icon-192.png":"054f365801e7","icons/icon-512.png":"fa66e4fb363a","icons/maskable-192.png":"ced29ed6cd69","icons/maskable-512.png":"075dc55e6469","index.html":"190d2b7bf97c","learn.js":"883abef58afa","manifest.webmanifest":"0a1f10aa1222","native.js":"31e07a826096","app.js":"2026.12.23-4"},"vsums":{"voice/_no.mp3":"cd86c9c0d541","voice/_ok.mp3":"7bc91261e622","voice/acircle.mp3":"dae04fdcff9d","voice/acircle.q.mp3":"52fbc6a53421","voice/akeda.mp3":"01e16ae8c567","voice/akeda.q.mp3":"22fbc6db57f3","voice/algorithm.mp3":"bf6be3e421d4","voice/algorithm.q.mp3":"c93173c30e59","voice/aline.mp3":"b37354b6bd66","voice/aline.q.mp3":"12052ef7298a","voice/aliyah1.mp3":"292033bebe7d","voice/aliyah1.q.mp3":"c1e8444c8cc9","voice/aliyah2.mp3":"fe18f97a17aa","voice/aliyah2.q.mp3":"127b281c76f5","voice/argue1.mp3":"9c69f0a44b93","voice/argue1.q.mp3":"58bb3d068404","voice/argue2.mp3":"382fd9355368","voice/argue2.q.mp3":"4e982800252d","voice/argue3.mp3":"5eedd1450ea0","voice/argue3.q.mp3":"4614ae785667","voice/argue4.mp3":"92d306d6c13f","voice/argue4.q.mp3":"ee05640d2f69","voice/arith.mp3":"0feffbdb009c","voice/arith.q.mp3":"843f980d81ce","voice/atomstructure.mp3":"aeabc71080f8","voice/atomstructure.q.mp3":"3aae892ff182","voice/bacteria.mp3":"c49e8a650613","voice/bacteria.q.mp3":"412c10d11673","voice/balfour.mp3":"899a9d790935","voice/balfour.q.mp3":"17c9593e90eb","voice/bernoulli.mp3":"c8823b237df7","voice/bernoulli.q.mp3":"5867c35239fb","voice/bialik.mp3":"cfe49fa2971b","voice/bialik.q.mp3":"ed9d4f0724f7","voice/binary.mp3":"ad2308e467ff","voice/binary.q.mp3":"f5aaca179b4a","voice/binyan1.mp3":"ee4b124b47a9","voice/binyan1.q.mp3":"0d28fc437142","voice/binyan2.mp3":"9d560ad66e08","voice/binyan2.q.mp3":"9be540a8ffce","voice/blackflag.mp3":"92bd3727001d","voice/blackflag.q.mp3":"655a665c3dce","voice/cell.mp3":"445ebb4f348d","voice/cell.q.mp3":"11f8b310e717","voice/circang.mp3":"c6081ec9f44e","voice/circang.q.mp3":"63f56d1838ae","voice/circtan.mp3":"147bce76b431","voice/circtan.q.mp3":"1bdbb7930c0c","voice/complex.mp3":"da32781cee3d","voice/complex.q.mp3":"123bd3afef66","voice/conditionals.mp3":"f58f3ea52a8d","voice/conditionals.q.mp3":"fcabee8ae778","voice/condprob.mp3":"29ba7ae44558","voice/condprob.q.mp3":"5d6effd530ad","voice/congr.mp3":"b2c33ab48dc2","voice/congr.q.mp3":"9b2062c7b553","voice/constitution.mp3":"be3bbd3ce7f4","voice/constitution.q.mp3":"dd8f5b827922","voice/cosines.mp3":"ec9fb985412c","voice/cosines.q.mp3":"e6c5e19365e3","voice/covalent.mp3":"4968675f7f87","voice/covalent.q.mp3":"e37db634cede","voice/creation.mp3":"f40c2aae7c9d","voice/creation.q.mp3":"e60303d9522a","voice/david.mp3":"6da4ca1c99df","voice/david.q.mp3":"68c04dda014d","voice/decalogue.mp3":"d350e6ad6ce9","voice/decalogue.q.mp3":"23747ffc6616","voice/declaration.mp3":"be6a9b0eb077","voice/declaration.q.mp3":"67b8e9ac5297","voice/defensive.mp3":"f86dec32d63e","voice/defensive.q.mp3":"27de03611490","voice/derivative.mp3":"cdcb33e20460","voice/derivative.q.mp3":"9bd313b8a65f","voice/dreyfus.mp3":"db9c87015c6c","voice/dreyfus.q.mp3":"68ce6b08ca43","voice/economyViews.mp3":"7e9eaf55d9b2","voice/economyViews.q.mp3":"cd017ef9303b","voice/elections.mp3":"78b20aa56a47","voice/elections.q.mp3":"337edd54f2b1","voice/energy.mp3":"fe8d08a3242d","voice/energy.q.mp3":"ffe8c7fd67bf","voice/enzymes.mp3":"f5fa24a7638f","voice/enzymes.q.mp3":"58426a2f14e4","voice/exodus.mp3":"ed4b9ef2a610","voice/exodus.q.mp3":"6ea471d65f40","voice/expoLn.mp3":"bd072338179f","voice/expoLn.q.mp3":"5a4d78b5b327","voice/expression.mp3":"fb7b307d6899","voice/expression.q.mp3":"53d3bef92141","voice/extrema.mp3":"0fd0979f4e6b","voice/extrema.q.mp3":"1c8cabff8035","voice/feather.mp3":"08e85906cdaf","voice/feather.q.mp3":"02fdbaa31290","voice/geomseq.mp3":"c8efb79d0f4b","voice/geomseq.q.mp3":"74714b8d0a4b","voice/gizrot.mp3":"0fc00b375e8a","voice/gizrot.q.mp3":"0bee26617660","voice/globalization.mp3":"70703eb9d779","voice/globalization.q.mp3":"8fef202a9b22","voice/growth.mp3":"0c3673719eb5","voice/growth.q.mp3":"aaa1274eec30","voice/hamarot.mp3":"8156b2ea8fec","voice/hamarot.q.mp3":"7da1d2ce8f85","voice/heart.mp3":"56d72df1c534","voice/heart.q.mp3":"883b7ad00478","voice/helkei.mp3":"944e66139373","voice/helkei.q.mp3":"545160dd5f3a","voice/herzl.mp3":"a2bbc702d178","voice/herzl.q.mp3":"2f091665e95d","voice/ichuy.mp3":"2b6336113a4e","voice/ichuy.q.mp3":"25350079d1db","voice/independence.mp3":"0a4da331cbf8","voice/independence.q.mp3":"7d254b746e6a","voice/ineq.mp3":"6d98897aebb7","voice/ineq.q.mp3":"8380adbfbb31","voice/integral.mp3":"c55d6068196c","voice/integral.q.mp3":"e20fb373f85d","voice/irony.mp3":"3a3ee1a08e02","voice/irony.q.mp3":"f914a0be73e2","voice/joseph.mp3":"4ebaa0218e14","voice/joseph.q.mp3":"5d3c152e13e3","voice/judicial.mp3":"fd8599811f91","voice/judicial.q.mp3":"1f8ae70116e7","voice/kefel.mp3":"c4ac8b0f0add","voice/kefel.q.mp3":"7b0b3414d845","voice/kinematics.mp3":"95d1fa2018b5","voice/kinematics.q.mp3":"ab69b0d2256c","voice/kria.mp3":"3fd6819d8877","voice/kria.q.mp3":"939294a8354f","voice/levai.mp3":"2032f5ffe99a","voice/levai.q.mp3":"355ad5798340","voice/linePlane.mp3":"a009e8fb50a4","voice/linePlane.q.mp3":"e7fe0638e6d0","voice/majority.mp3":"694527f2074d","voice/majority.q.mp3":"e029764da223","voice/mandate.mp3":"ab7b15fd2cce","voice/mandate.q.mp3":"7e41a1e7443b","voice/mathind.mp3":"592cc5c9186a","voice/mathind.q.mp3":"e0b37722eaeb","voice/metaphor.mp3":"bfb85205d07f","voice/metaphor.q.mp3":"921090b9c595","voice/midseg.mp3":"f44cad7e6e19","voice/midseg.q.mp3":"69960503eedd","voice/ministers.mp3":"8af2ad109c33","voice/ministers.q.mp3":"840c5e0da69e","voice/minorities.mp3":"2621d55c9289","voice/minorities.q.mp3":"0399899327dc","voice/mishkal.mp3":"e424732a62cf","voice/mishkal.q.mp3":"115a5d809d79","voice/mispar1.mp3":"15ca4a1610ff","voice/mispar1.q.mp3":"e8f0d25ff62f","voice/mispar2.mp3":"8302f8e1d69b","voice/mispar2.q.mp3":"5c09a47786a0","voice/mizug.mp3":"3d9ee3f933d8","voice/mizug.q.mp3":"9ad043b715f4","voice/murkav.mp3":"13590bfd93a7","voice/murkav.q.mp3":"4d35039a0dd5","voice/mushaim.mp3":"82673b87444d","voice/mushaim.q.mp3":"4f5b62b30f54","voice/narrator.mp3":"34b0d114ea78","voice/narrator.q.mp3":"a36850dd21a6","voice/nationKinds.mp3":"f2d17bee9536","voice/nationKinds.q.mp3":"4d041e9c1afe","voice/nationalism.mp3":"12e701aef370","voice/nationalism.q.mp3":"eebf188d54e2","voice/newton.mp3":"72a024995e73","voice/newton.q.mp3":"9033a27e8403","voice/nosenasu.mp3":"f202c6abb582","voice/nosenasu.q.mp3":"c13df07fb8bc","voice/optimize.mp3":"917d1096c0e9","voice/optimize.q.mp3":"32fd5b0433e1","voice/osmosis.mp3":"1f5ee5ebd22e","voice/osmosis.q.mp3":"d0297f4c0189","voice/param.mp3":"bb2a3068f467","voice/param.q.mp3":"17c4fe28ee7e","voice/passive.mp3":"4e7076671255","voice/passive.q.mp3":"1e5533f560c8","voice/periodic.mp3":"7bb5b1271806","voice/periodic.q.mp3":"ab1afe6e98c3","voice/photosynthesis.mp3":"63d3bbb9f0bf","voice/photosynthesis.q.mp3":"c14cc1f1f854","voice/powers.mp3":"4a2ed23eb738","voice/powers.q.mp3":"af0a13a6cdf5","voice/presperfect.mp3":"6d4abf9b23e9","voice/presperfect.q.mp3":"8f59177ed3ea","voice/psukiyot.mp3":"0866e1cbfa55","voice/psukiyot.q.mp3":"08f8af5b36ae","voice/quads.mp3":"781987d308cf","voice/quads.q.mp3":"6e1b6117400e","voice/reading.mp3":"cb51c28784a2","voice/reading.q.mp3":"700fbd2fb6dc","voice/righttri.mp3":"106651d2a2b5","voice/righttri.q.mp3":"5b8107f6ffca","voice/salt.mp3":"46120cbbbf66","voice/salt.q.mp3":"c612de07cdaa","voice/sarajevo.mp3":"f3e1d36a897d","voice/sarajevo.q.mp3":"289b2f34e3db","voice/saul.mp3":"0131f48e10e7","voice/saul.q.mp3":"a8ded9d44478","voice/shemani.mp3":"151e863885cf","voice/shemani.q.mp3":"edbb04fabb5b","voice/shesaim.mp3":"9238ab31df27","voice/shesaim.q.mp3":"4c19d4c2c248","voice/shoresh.mp3":"636528b4af24","voice/shoresh.q.mp3":"9138049ab899","voice/similar.mp3":"fdc684bba9da","voice/similar.q.mp3":"64c4078ad55e","voice/sinegraph.mp3":"45d60a1725c5","voice/sinegraph.q.mp3":"e49467f2a3ae","voice/sines.mp3":"baac769e0cd1","voice/sines.q.mp3":"a4f7078cec84","voice/socialRights.mp3":"45f74de8f557","voice/socialRights.q.mp3":"ad077d13bf39","voice/tangent.mp3":"b0133219f79b","voice/tangent.q.mp3":"fe547f6ee1b8","voice/trig3d.mp3":"61e41cd3a518","voice/trig3d.q.mp3":"d8958bdc88c7","voice/trigeq.mp3":"bdd3cb46172b","voice/trigeq.q.mp3":"d7de2190e987","voice/uganda.mp3":"77673fb9da40","voice/uganda.q.mp3":"1b284f2db6fc","voice/unitcircle.mp3":"cec60cef26ea","voice/unitcircle.q.mp3":"064d9e282bc5","voice/vectors.mp3":"8d0ae9e81dd7","voice/vectors.q.mp3":"ca63937aa93d"}}; // {v, date, clips, notes[], files[], sums{}, audio, apk, apkUrl} written by build.sh
// inside the Android app (window.GalgeletNative) the page is served from the APK, so updates come from the live site
const NATIVE = window.GalgeletNative || null;
let NI = {versionCode: 0, versionName: ''};
try { if (NATIVE) NI = JSON.parse(NATIVE.info()); } catch (e) {}
const $ = s => document.querySelector(s);
const ls = {
  get(k, d) { try { const v = localStorage.getItem('galgelet:' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('galgelet:' + k, JSON.stringify(v)); } catch (e) {} }
};
// a debug build of the app (the emulator test) can point at a local test server
const REMOTE = (NI.debug && /^http:\/\/(127\.0\.0\.1|localhost):\d+\/$/.test(NI.testRemote || '') && NI.testRemote) || 'https://sobbleme.github.io/galgelet/';
const APK_URL = (NI.debug && NI.testApk) || INFO.apkUrl || 'https://github.com/sobbleme/galgelet/releases/latest/download/galgelet.apk';
// app 2.1+: background updates that resume and verify every file, recordings on demand, in-app APK install
const V3 = !!NATIVE && typeof NATIVE.update3 === 'function';
const APK_IN_APP = !!NATIVE && typeof NATIVE.installApk === 'function';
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
#vhint{position:absolute;z-index:8;inset-inline:12px;top:calc(max(14px,env(safe-area-inset-top)) + 118px);display:flex;align-items:center;gap:6px;background:#1d2340f5;border:3px solid #1b1b1b;border-radius:16px;padding-block:6px;padding-inline:14px 6px;font-weight:700;font-size:15px;line-height:1.3;color:#fff;box-shadow:0 5px 0 #0006}
#vhint span{flex:1}
#vhint button{border:0;border-radius:99px;min-height:44px;font-weight:800;flex:none}
#vhint .how{background:none;color:var(--y);padding:0;min-height:36px;font-size:15px;text-decoration:underline;text-underline-offset:3px}
#vhint .x{background:#ffffff26;color:#fff;width:44px;font-size:17px}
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
  else if (b.hasAttribute('data-apk')) apkUpdate();
  else if (b.hasAttribute('data-vget')) { NATIVE && NATIVE.prefetchVoices && NATIVE.prefetchVoices(true); b.disabled = true; b.textContent = 'שומר את הקריינות…'; }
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
const kb = n => n >= 1048576 ? (n / 1048576).toFixed(1) + 'MB' : Math.max(1, Math.round(n / 1024)) + 'KB';
// the files the app needs (icons and the manifest are for the website), with fingerprints
const skip = f => /^icons\/|manifest|^sw\.js$|^download\.html$/.test(f);
const listOf = info => Object.keys(info.sums || {}).filter(f => !skip(f)).map(f => [f, String(info.sums[f])]);
let bg = null;            // a background download in progress: {v}
let stagedV = NI.staged || '', applyOnStage = false;
async function checkUpdate(manual) {
  if (checking) return;
  if (!navigator.onLine) { if (manual) say('אין חיבור לאינטרנט. כל מה שכבר יש באפליקציה עובד גם בלי.', 3600); return; }
  checking = true; drawBars();
  try {
    const r = await fetch((NATIVE ? REMOTE : '') + 'version.json?t=' + Date.now(), {cache: 'no-store'});
    if (!r.ok) throw new Error(r.status);
    const info = await r.json();
    ls.set('checked', Date.now());
    lastInfo = info;
    const fresh = newerV(info.v, INFO.v), apk = apkNewer(info);
    if (fresh && V3 && !manual) { background(info); if (apkUnseen(info)) markReady(info, true); }
    else if (fresh || apkUnseen(info)) { markReady(info); if (manual) updateSheet(info); }
    else if (manual && apk) updateSheet(info);
    else if (manual) say(`יש לכם את הגרסה הכי חדשה ✓ (${INFO.clips} סרטונים)`, 3200);
  } catch (e) {
    if (manual) say('לא הצלחנו לבדוק עדכונים. נסו שוב עוד רגע.', 3200);
  } finally { checking = false; drawBars(); }
}
// a new Android app build (Java side) needs a fresh APK; new clips do not
const apkNewer = info => !!NATIVE && +info.apk > +NI.versionCode;
// apps before 2.1 cannot play the recorded narration: keep asking until 2.1 is installed
const voiceApk = info => apkNewer(info) && +info.apk >= 4 && +NI.versionCode < 4;
const apkUnseen = info => apkNewer(info) && (voiceApk(info) || +ls.get('apkSeen', 0) < +info.apk);

/* app 2.1+: new clips download quietly in the background and are switched in at a calm moment
   (on the start or topic screen, never in the middle of a clip), or at the next launch. */
function background(info) {
  if (bg || stagedV === info.v) { if (stagedV === info.v) whenCalm(); return; }
  bg = {v: info.v};
  hook(false);
  try { NATIVE.update3(REMOTE, JSON.stringify(listOf(info)), JSON.stringify(info.vsums || {}), info.v, false); } catch (e) { bg = null; }
}
const calm = () => !inFeed() && !sheetOpen && document.visibilityState === 'visible';
function whenCalm() {
  if (!stagedV) return;
  if (calm()) {
    say('מעדכן את גלגלת… ✨', 1500);
    setTimeout(() => { if (calm() && stagedV) try { NATIVE.applyUpdate(); } catch (e) {} }, 1200);
  }
}
// native → page callbacks for a download (fg = the update sheet is showing it)
function hook(fg) {
  const s = () => pan.querySelector('.st'), go = () => pan.querySelector('[data-go]');
  window.__nativeProgress = (n, of, bytes) => {
    if (!fg) return;
    const i = pan.querySelector('.bar i'); if (i) i.style.width = Math.round(n / Math.max(1, of) * 100) + '%';
    const st = s(); if (st) st.textContent = n < of ? `מוריד… ${n} מתוך ${of} קבצים${bytes ? ' · ' + kb(bytes) : ''}` : 'מתקין…';
  };
  window.__nativeStaged = v => {
    bg = null; stagedV = v;
    if (fg || applyOnStage) { try { NATIVE.applyUpdate(); } catch (e) {} return; }
    if (!updReady) { updReady = true; drawBars(); }
    whenCalm();
  };
  window.__nativeBusy = () => { applyOnStage = true; if (fg) hook(true); };
  window.__nativeUpdateFailed = msg => {
    bg = null;
    if (!fg) return;
    if (fgTries < 3) { const st = s(); if (st) st.textContent = 'החיבור נקטע, ממשיך מאיפה שעצרנו…'; setTimeout(runFg, 1500 * fgTries); return; }
    const g = go(); if (g) { g.disabled = false; g.textContent = 'לנסות שוב'; }
    const st = s(); if (st) st.textContent = 'ההורדה נכשלה. בדקו שיש אינטרנט ונסו שוב (מה שכבר ירד נשמר).';
  };
}
let fgTries = 0, runFg = () => {};
function markReady(info, quiet) {
  if (info) lastInfo = info;
  if (!updReady) { updReady = true; drawBars(); }
  const voice = !!lastInfo && !newerV(lastInfo.v, INFO.v) && voiceApk(lastInfo);
  const v = (lastInfo?.v || 'next') + (lastInfo?.apk || '') + (voice ? 'voice' : '');
  if (!quiet && ls.get('toldV', '') !== v) { ls.set('toldV', v); say(voice ? 'כדי לשמוע את הקול החדש צריך להתקין את גרסה 2.1: לחצו על ⟳' : 'יש עדכון חדש לגלגלת! לחצו על ⟳ כדי לקבל אותו', voice ? 6000 : 4200); }
}
function updateSheet(info) {
  if (!info) { checkUpdate(true); return; }
  lastInfo = info;
  const add = info.clips - INFO.clips, content = newerV(info.v, INFO.v);
  if (apkNewer(info)) ls.set('apkSeen', +info.apk);
  if (!content && updReady && !apkNewer(info)) { updReady = false; drawBars(); }
  const notes = (info.notes || []).map(n => `<li>${esc(n)}</li>`).join('');
  const ready = content && stagedV === info.v;
  openSheet(`<h2>יש עדכון! 🎉</h2>
    ${content ? `<div class="stat"><span>גרסה ${esc(info.v)}</span><span>${+info.clips} סרטונים</span>${add > 0 ? `<span>‎+${add} חדשים</span>` : ''}</div>
    ${notes ? `<h3>מה חדש</h3><ul>${notes}</ul>` : ''}
    <div class="bar" hidden><i></i></div><p class="st" aria-live="polite">${ready ? 'העדכון כבר ירד ומחכה ✓' : ''}</p>
    <button class="sbtn" data-go>${ready ? 'להפעיל עכשיו' : 'לעדכן עכשיו'}</button>
    <p class="note">${ready ? 'לוקח שנייה.' : 'העדכון לוקח כמה שניות.'} ההתקדמות, ה־XP והשמורים נשארים.</p>` : ''}
    ${apkNewer(info) ? `<h3>גרסה חדשה של האפליקציה עצמה</h3>
    ${+NI.versionCode < 3 && +info.apk >= 3 ? `<p>גלגלת 2: קול קריין מוקלט, תזכורת יומית, ווידג׳ט ״הסרטון של היום״, ועדכונים מהירים יותר.</p>
    <p style="background:#ffd60a26;border-radius:12px;padding:10px 12px;opacity:1"><b>פעם אחת בלבד:</b> לפני ההתקנה מוחקים את גלגלת הישנה (לחיצה ארוכה על הסמל ← הסרה). מכאן והלאה כל גרסה תותקן ישר מעל הקודמת.<br>כדי לשמור XP, רצף ושמורים: קודם ״לעדכן עכשיו״ למעלה, ואז 🔥 ← ״יצירת קוד גיבוי״, מעתיקים, ואחרי ההתקנה ״שחזור מקוד״.</p>` :
    voiceApk(info) ? `<p style="background:#ffd60a26;border-radius:12px;padding:10px 12px;opacity:1"><b>הקול החדש עובד רק בגרסה 2.1.</b> מתקינים אותה פעם אחת מעל הקיימת, בלי למחוק כלום, וההתקדמות נשמרת. מכאן והלאה הכול מתעדכן מתוך האפליקציה.</p>` :
    `<p>${content ? 'זה לא חובה: הסרטונים מתעדכנים בכפתור למעלה. ' : 'הסרטונים כבר מעודכנים ✓ '}יש גם גרסה חדשה של האפליקציה עצמה. ההתקדמות נשמרת.</p>`}
    <div class="bar apkbar" hidden><i></i></div><p class="st2" aria-live="polite"></p>
    <button class="sbtn${content && !voiceApk(info) ? ' alt' : ''}" data-apk>${APK_IN_APP ? 'לעדכן את האפליקציה' : 'להורדת האפליקציה החדשה'}</button>
    ${APK_IN_APP ? '' : `<p class="note">אחרי ההורדה פותחים את הקובץ ומאשרים ״עדכון״. ${+NI.versionCode >= 3 ? 'האפליקציה תותקן מעל הנוכחית, בלי למחוק כלום.' : ''}</p>`}` : ''}`, 'עדכון');
}
async function applyUpdate() {
  const go = pan.querySelector('[data-go]'), s = pan.querySelector('.st'), b = pan.querySelector('.bar');
  if (!go) return;
  const info = lastInfo;
  if (V3 && info && stagedV === info.v) { go.disabled = true; go.textContent = 'מפעיל…'; try { if (NATIVE.applyUpdate()) return; } catch (e) {} stagedV = ''; }
  if (!navigator.onLine) { s.textContent = 'אין חיבור לאינטרנט. התחברו ונסו שוב.'; return; }
  go.disabled = true; go.textContent = 'מוריד את העדכון…'; if (b) b.hidden = false;
  if (NATIVE) {
    if (!info || !info.files || !info.files.length) { go.disabled = false; go.textContent = 'לנסות שוב'; if (s) s.textContent = 'לא הצלחנו לקרוא את העדכון. נסו שוב.'; return; }
    fgTries = 0; hook(true);
    if (V3) {
      if (bg) { applyOnStage = true; if (s) s.textContent = 'מוריד…'; return; } // already downloading in the background: show it and switch in when done
      runFg = () => { fgTries++; NATIVE.update3(REMOTE, JSON.stringify(listOf(info)), JSON.stringify(info.vsums || {}), info.v, true); };
    } else if (info.sums && +NI.versionCode >= 3 && typeof NATIVE.update2 === 'function') {
      runFg = () => { fgTries++; NATIVE.update2(REMOTE, JSON.stringify(listOf(info)), info.v); };
    } else {
      const files = info.files.filter(f => !skip(f));
      runFg = () => { fgTries++; NATIVE.update(REMOTE, JSON.stringify(files), info.v); };
    }
    runFg();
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
/* a new build of the Android app: 2.1+ downloads and installs it from inside the app (Android asks to confirm) */
let apkWaitPerm = false;
function apkUpdate() {
  if (!NATIVE) { location.href = APK_URL; return; }
  if (!APK_IN_APP) { NATIVE.openUrl(APK_URL); return; }
  const btn = pan.querySelector('[data-apk]'), st = pan.querySelector('.st2'), bar = pan.querySelector('.apkbar');
  const set = (t, dis) => { if (st) st.textContent = t; if (btn) btn.disabled = !!dis; };
  window.__apkProgress = (got, total) => {
    if (bar) bar.hidden = false;
    const i = bar && bar.querySelector('i'); if (i && total > 0) i.style.width = Math.round(got / total * 100) + '%';
    set(`מוריד את האפליקציה… ${kb(got)}${total > 0 ? ' מתוך ' + kb(total) : ''}`, true);
  };
  window.__apkNeedsPermission = () => { apkWaitPerm = true; set('פעם אחת: מאשרים לגלגלת להתקין עדכונים (״לאפשר ממקור זה״), וחוזרים לכאן.', false); };
  window.__apkResult = (code, msg) => {
    if (code === -4) set('אשרו ״עדכון״ בחלון של אנדרואיד ✓', true);
    else if (code === 0) set('עודכן ✓', true);
    else if (code === -3) set('האפליקציה כבר מעודכנת ✓', true);
    else if (code === 3) { set('בוטל. אפשר לנסות שוב מתי שרוצים.', false); }
    else { set('העדכון לא הצליח. נסו שוב, או הורידו מהאתר.', false); if (btn) { btn.textContent = 'לנסות שוב'; } }
  };
  set('מתחיל…', true);
  NATIVE.installApk(APK_URL);
}
window.__nativeResume = () => {
  if (apkWaitPerm && NATIVE.canInstall && NATIVE.canInstall()) { apkWaitPerm = false; if (sheetOpen && pan.querySelector('[data-apk]')) apkUpdate(); }
  whenCalm();
};
// quiet checks: on launch, when coming back online, and when the app returns after a few hours
// (the phone test's debug build can switch them off, so that only its own taps start an update)
const quietCheck = () => { if (!(NI.debug && NI.noAuto)) checkUpdate(false); };
setTimeout(quietCheck, 2500);
addEventListener('online', () => { say('חזרתם לאינטרנט ✓'); quietCheck(); });
addEventListener('offline', () => say('אין אינטרנט, ממשיכים במצב לא מקוון. הכול שמור בטלפון.', 3600));
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && Date.now() - ls.get('checked', 0) > (V3 ? 1 : 4) * 3600e3) quietCheck();
});
// recordings: kept on the phone the first time a clip plays; on Wi-Fi the rest are saved quietly in the background
if (V3 && NATIVE.prefetchVoices) setTimeout(() => { try { if (!JSON.parse(NATIVE.info()).metered) NATIVE.prefetchVoices(false); } catch (e) {} }, 9000);
window.__voiceProgress = st => { const el = pan.querySelector('[data-vstat]'); if (el && st) el.textContent = voiceLine(st); };
const voiceLine = st => st.total ? `${st.have} מתוך ${st.total} קטעי קריינות שמורים בטלפון (${kb(st.bytes || 0)})${st.busy ? ' · שומר…' : ''}` : 'אין עדיין קריינות מוקלטת';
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
    ${V3 && NATIVE.voiceStatus ? (() => { let st = {}; try { st = JSON.parse(NATIVE.voiceStatus()); } catch (e) {} return `<h3>קריינות בלי אינטרנט</h3>
    <p data-vstat>${esc(voiceLine(st))}</p>${st.total && st.have < st.total ? `<button class="sbtn alt" data-vget>לשמור את כל הקריינות עכשיו</button><p class="note">בלי זה הקריינות נשמרת לבד בכל פעם שמחוברים ל־Wi-Fi.</p>` : ''}`; })() : ''}
    <h3>עדכונים</h3>
    <div class="stat"><span>סרטונים: גרסה ${esc(INFO.v)}</span><span>${INFO.clips} סרטונים</span><span>עודכן ב־${esc(fmtDate(INFO.date))}</span>${NATIVE ? `<span>אפליקציה ${esc(NI.versionName)}</span>` : ''}</div>
    <button class="sbtn" data-upd>⟳ בדיקת עדכונים</button>
    ${standalone() ? '' : `<h3>התקנה</h3><button class="sbtn alt" data-inst>להתקין כאפליקציה</button>`}
    <h3>במצב לא מקוון</h3>
    <p>כל הסרטונים שמורים בטלפון ועובדים גם בטיסה, ברכבת ובלי חבילת גלישה.</p>`, 'הגדרות');
}
// no Hebrew voice on this device: said only when a clip that has no recording opens (once per visit), never on the start screen
let vhintShown = false;
const vhintOff = () => $('#vhint')?.remove();
addEventListener('galgelet:play', e => {
  vhintOff();
  const {recorded, wantsVoice, id} = e.detail;
  if (recorded || !wantsVoice || vhintShown || ls.get('vhint', false)) return;
  setTimeout(() => { // the phone's list of voices can arrive late
    const G = window.Galgelet;
    if (vhintShown || !G || !G.now || G.now.id !== id || G.now.engine !== 'timer' || heVoices().length) return;
    vhintShown = true;
    const b = document.createElement('div'); b.id = 'vhint'; b.setAttribute('role', 'status');
    b.innerHTML = '<span>🔇 לסרטון הזה אין עדיין הקלטה, ובמכשיר אין קול עברי.<br><button class="how">איך מוסיפים קול?</button></span><button class="x" aria-label="סגירה">✕</button>';
    b.addEventListener('click', ev => { ev.stopPropagation(); const t = ev.target.closest('button'); if (!t) return; ls.set('vhint', true); vhintOff(); if (t.classList.contains('how')) voiceHelp(); });
    $('#app').appendChild(b); setTimeout(vhintOff, 9000);
  }, 1200);
});
addEventListener('galgelet:browse', vhintOff);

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
  if (!f && V3) setTimeout(whenCalm, 400);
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
