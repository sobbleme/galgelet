/* גלגלת — app layer, loaded only in the installable build (app/).
   Offline cache, install button, update button, narrator voice picker, "new" badges, Android back button, screen awake. */
(() => {
'use strict';
const INFO = {"v":"2026.12.24-3","date":"2026-12-24","clips":189,"rec":179,"notes":["כתוביות וכותרות באנגלית ובמספרים נקראות בסדר הנכון","הדגמות שזזות יחד עם הקריינות","מפות ב־12 סצנות בהיסטוריה","קוד שרץ על המסך במדעי המחשב","ציורים מדויקים יותר במתמטיקה, בפיזיקה, בכימיה ובביולוגיה","מקומות ודמויות חדשים","תוויות קריאות גם בטלפון קטן"],"apk":4,"apkUrl":"https://github.com/sobbleme/galgelet/releases/latest/download/galgelet.apk","audio":360,"files":["app.js","data/audio.js","data/g10.js","data/g11.js","data/g12.js","data/lashon.js","data/lit.js","data/practice.js","data/selfcheck.js","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png","icons/maskable-192.png","icons/maskable-512.png","index.html","learn.js","manifest.webmanifest","native.js"],"sums":{"audio/music/lofi.ogg":"cd63589538d4","audio/music/music.json":"24ab600b6d92","audio/music/piano.ogg":"c0127238aeef","audio/music/rain.ogg":"21493a06a274","audio/music/upbeat.ogg":"974518c4ada7","data/audio.js":"95b46491e79c","data/g10.js":"b2cf6629d037","data/g11.js":"353fc40a7fb8","data/g12.js":"00fca1f21076","data/lashon.js":"b98b46da88f4","data/lit.js":"764411d69cb4","data/practice.js":"b8647076d635","data/selfcheck.js":"dab48de8caf0","icons/icon-180.png":"5e5cb73eda6c","icons/icon-192.png":"054f365801e7","icons/icon-512.png":"fa66e4fb363a","icons/maskable-192.png":"ced29ed6cd69","icons/maskable-512.png":"075dc55e6469","index.html":"ab25ecb4c126","learn.js":"00a4cd73fdfc","manifest.webmanifest":"0a1f10aa1222","native.js":"31e07a826096","app.js":"2026.12.24-3"},"vsums":{"voice/_no.mp3":"cd86c9c0d541","voice/_ok.mp3":"7bc91261e622","voice/acids.mp3":"e24e96cad3bf","voice/acids.q.mp3":"0a95166940ee","voice/acircle.mp3":"dae04fdcff9d","voice/acircle.q.mp3":"54e55429f0d2","voice/akeda.mp3":"d97f06962fca","voice/akeda.q.mp3":"22fbc6db57f3","voice/algorithm.mp3":"a08e4265ead9","voice/algorithm.q.mp3":"f727751c4b1d","voice/aline.mp3":"ddc4c1bb79b9","voice/aline.q.mp3":"4cc37e85284d","voice/aliyah1.mp3":"e50698a45a9a","voice/aliyah1.q.mp3":"03dff85079ab","voice/aliyah2.mp3":"186ef5468965","voice/aliyah2.q.mp3":"981c7d3b3771","voice/altalena.mp3":"9564d7677670","voice/altalena.q.mp3":"ea0cc7be644f","voice/amos.mp3":"de2ed2153716","voice/amos.q.mp3":"852fa8dd6356","voice/antigone.mp3":"19e75203bae9","voice/antigone.q.mp3":"63e07661241e","voice/argue1.mp3":"6e2fef31726c","voice/argue1.q.mp3":"58bb3d068404","voice/argue2.mp3":"8f5430f0c7fa","voice/argue2.q.mp3":"e7a1628b4341","voice/argue3.mp3":"61e29854dcad","voice/argue3.q.mp3":"763fb6a8d1d3","voice/argue4.mp3":"5e005ca9618c","voice/argue4.q.mp3":"c308f00ecc47","voice/arith.mp3":"f4539397e82b","voice/arith.q.mp3":"5ae67d5ff979","voice/atomstructure.mp3":"1d3f6a29f1c8","voice/atomstructure.q.mp3":"09c1a514c15d","voice/bacteria.mp3":"3a983d7dde55","voice/bacteria.q.mp3":"133b27fbda32","voice/balfour.mp3":"85c4cd347af5","voice/balfour.q.mp3":"bb18015831be","voice/bernoulli.mp3":"c8823b237df7","voice/bernoulli.q.mp3":"45e8b5bbe89e","voice/bialik.mp3":"3f9340a8bfeb","voice/bialik.q.mp3":"c2449a7dff6d","voice/binary.mp3":"f442973b1b10","voice/binary.q.mp3":"d01ed0a6ad38","voice/binyan1.mp3":"35b3a45d4f95","voice/binyan1.q.mp3":"93413beb8aa9","voice/binyan2.mp3":"33efc8e6e7c0","voice/binyan2.q.mp3":"26fb71e60274","voice/blackflag.mp3":"5613949e4640","voice/blackflag.q.mp3":"1531b1a726ff","voice/bohr.mp3":"a02dbf56cf24","voice/bohr.q.mp3":"cc0e0deb2adb","voice/breathing.mp3":"b2f6660a529c","voice/breathing.q.mp3":"00f8950ded61","voice/case1905.mp3":"a965fb35485b","voice/case1905.q.mp3":"a204529ca0d8","voice/cell.mp3":"445ebb4f348d","voice/cell.q.mp3":"9a1cf7622725","voice/circang.mp3":"3581f50017d7","voice/circang.q.mp3":"c9adf269eda9","voice/circtan.mp3":"281c7022e528","voice/circtan.q.mp3":"1b74e0181ba1","voice/circular.mp3":"7379a215fad4","voice/circular.q.mp3":"e308e0b59ea7","voice/clerk.mp3":"e588f3c592e2","voice/clerk.q.mp3":"40d527082750","voice/cobe.mp3":"3b11132d4d69","voice/cobe.q.mp3":"bdcbc7058079","voice/complex.mp3":"b1eaaf4c3e0b","voice/complex.q.mp3":"f92cee6425e4","voice/conditionals.mp3":"b85d3457fbdc","voice/conditionals.q.mp3":"3b55d31014a1","voice/condprob.mp3":"f13c87f1d0dc","voice/condprob.q.mp3":"ef3ea94beba8","voice/congr.mp3":"c11ec0e95cdd","voice/congr.q.mp3":"ce8ba37fdf44","voice/constitution.mp3":"be3bbd3ce7f4","voice/constitution.q.mp3":"233c123e6e9b","voice/cosines.mp3":"541317e75aaf","voice/cosines.q.mp3":"6c3ee9cc9df2","voice/coulomb.mp3":"50417aa91b7d","voice/coulomb.q.mp3":"1f38e4ab9d5d","voice/covalent.mp3":"bd7d6f774995","voice/covalent.q.mp3":"fe7adf06eee2","voice/creation.mp3":"f40c2aae7c9d","voice/creation.q.mp3":"065b2dee5692","voice/cycle.mp3":"f24e59407b0f","voice/cycle.q.mp3":"861c19aab3a2","voice/david.mp3":"463b9f82585d","voice/david.q.mp3":"c3257f96f39c","voice/decalogue.mp3":"63f2649e3cdd","voice/decalogue.q.mp3":"23747ffc6616","voice/declaration.mp3":"be6a9b0eb077","voice/declaration.q.mp3":"1c28b76ac384","voice/defensive.mp3":"57ee2c17d552","voice/defensive.q.mp3":"137f4bae8f36","voice/deltaH.mp3":"ee4e52a35dd9","voice/deltaH.q.mp3":"d77ba45c2056","voice/derivative.mp3":"d109f90e56fd","voice/derivative.q.mp3":"3e900807bcf0","voice/dna.mp3":"5292e05818c3","voice/dna.q.mp3":"31179818375b","voice/dreyfus.mp3":"0d9a6eca02ed","voice/dreyfus.q.mp3":"932b6db35077","voice/economyViews.mp3":"f643aa5d875c","voice/economyViews.q.mp3":"f8de9712faa9","voice/elections.mp3":"03d4a3aa205f","voice/elections.q.mp3":"377bcb47885f","voice/elijah.mp3":"1b1277f7e52b","voice/elijah.q.mp3":"c1502a866e1d","voice/emf.mp3":"efe724424055","voice/emf.q.mp3":"4bfc7e01796b","voice/energy.mp3":"5e8a0a385365","voice/energy.q.mp3":"ddd248ff18a6","voice/enzymes.mp3":"073674ccb875","voice/enzymes.q.mp3":"fa9055c8808c","voice/equil.mp3":"5b33b312aa2e","voice/equil.q.mp3":"9b81b8484ac6","voice/evoMyths.mp3":"d7358ecddd4f","voice/evoMyths.q.mp3":"d081cbed286f","voice/evolution.mp3":"3a5e9a21865f","voice/evolution.q.mp3":"0be44d92f9e6","voice/exodus.mp3":"bcd6981f30dc","voice/exodus.q.mp3":"cf3f1c47ab4f","voice/expoLn.mp3":"9afb77f6ab29","voice/expoLn.q.mp3":"41bd96187520","voice/expression.mp3":"ad495529c877","voice/expression.q.mp3":"be8be315aa61","voice/extrema.mp3":"005a02c13977","voice/extrema.q.mp3":"9d921c7d5797","voice/fats.mp3":"710c0433c548","voice/fats.q.mp3":"30798602f888","voice/feather.mp3":"141909965806","voice/feather.q.mp3":"5771b14d4493","voice/foodweb.mp3":"c70f7601c542","voice/foodweb.q.mp3":"52671f06456f","voice/forAgainst.mp3":"6b09c1436a0b","voice/forAgainst.q.mp3":"6d4b8c832790","voice/formalLetter.mp3":"43c99403b41a","voice/formalLetter.q.mp3":"0727eb2b7f6b","voice/geomseq.mp3":"32e615738661","voice/geomseq.q.mp3":"74714b8d0a4b","voice/gizrot.mp3":"0fc00b375e8a","voice/gizrot.q.mp3":"6aa4fda519ba","voice/globalization.mp3":"a1460c6bd3c1","voice/globalization.q.mp3":"8fef202a9b22","voice/gmo.mp3":"092ea52b3f5a","voice/gmo.q.mp3":"80cd7f8c09b1","voice/growth.mp3":"53d60670b4dc","voice/growth.q.mp3":"2d123e07711f","voice/hamarot.mp3":"798b70946055","voice/hamarot.q.mp3":"279077780614","voice/heart.mp3":"2b7ad3a70a3c","voice/heart.q.mp3":"ee00eb0f04f9","voice/helkei.mp3":"35233f5061eb","voice/helkei.q.mp3":"ff1f7b5b3700","voice/herzl.mp3":"fbef62008d61","voice/herzl.q.mp3":"953ebf05e667","voice/hormones.mp3":"031caa97d926","voice/hormones.q.mp3":"97d2b6c82cb4","voice/ichuy.mp3":"20a6620a0056","voice/ichuy.q.mp3":"0dd52d263d97","voice/immune.mp3":"005f04ad7278","voice/immune.q.mp3":"68ed3c28a5e2","voice/independence.mp3":"f9463ff442b0","voice/independence.q.mp3":"f976d0d68d01","voice/induction.mp3":"cd69f201a9db","voice/induction.q.mp3":"7a3d8b51977a","voice/ineq.mp3":"c8855238cf21","voice/ineq.q.mp3":"6c58ce5d0abf","voice/integral.mp3":"555ef376c636","voice/integral.q.mp3":"2bbcf9c6dca0","voice/irony.mp3":"7c5875569a0f","voice/irony.q.mp3":"f914a0be73e2","voice/islamJews.mp3":"dfe583893e47","voice/islamJews.q.mp3":"a881ca466f43","voice/joseph.mp3":"6f2295ee1896","voice/joseph.q.mp3":"c6f9b5cedc55","voice/judicial.mp3":"2eaf9000a706","voice/judicial.q.mp3":"660fbdfe9657","voice/kafka.mp3":"e805f6ca58e1","voice/kafka.q.mp3":"9ef2668885d6","voice/kefel.mp3":"9967f410f1e5","voice/kefel.q.mp3":"266ad10ea95e","voice/kidney.mp3":"9127276e59fb","voice/kidney.q.mp3":"ebf7a6f7400d","voice/kinematics.mp3":"f77f657707f9","voice/kinematics.q.mp3":"276435b121ba","voice/kria.mp3":"4624cb9a13f6","voice/kria.q.mp3":"aa045a674781","voice/levai.mp3":"8b54bf2c6f2f","voice/levai.q.mp3":"49306a3d848c","voice/linePlane.mp3":"92cb94a7a5be","voice/linePlane.q.mp3":"23acf462c530","voice/litAnswer.mp3":"ca9607631fa0","voice/litAnswer.q.mp3":"d0eb0a1f60bf","voice/lorentz.mp3":"b7f53bd1b79c","voice/lorentz.q.mp3":"595bda4c5446","voice/majority.mp3":"bd8ba4ab28a1","voice/majority.q.mp3":"b6633d958695","voice/mandate.mp3":"f43c5dbeee89","voice/mandate.q.mp3":"1cb3a88f9579","voice/massAliyah.mp3":"c4c7543176f1","voice/massAliyah.q.mp3":"1564b0b7550d","voice/mathind.mp3":"271c7f48039f","voice/mathind.q.mp3":"d2a63656616b","voice/mendel.mp3":"a7418b20f1ed","voice/mendel.q.mp3":"b94c55962004","voice/meri.mp3":"add9b5c88ae2","voice/meri.q.mp3":"9b7e9bef4c78","voice/metaphor.mp3":"9fbafc777296","voice/metaphor.q.mp3":"8320826b2971","voice/midseg.mp3":"fa8a504c5702","voice/midseg.q.mp3":"426c13e6e7d0","voice/ministers.mp3":"8b77bc1702ef","voice/ministers.q.mp3":"7bce42df3c63","voice/minorities.mp3":"4c6a99f30ccd","voice/minorities.q.mp3":"a87960166869","voice/mishkal.mp3":"a21e21391d96","voice/mishkal.q.mp3":"bbf9e35148f5","voice/mispar1.mp3":"b4ca32fa7aed","voice/mispar1.q.mp3":"3f9a96572a85","voice/mispar2.mp3":"228c5c05b435","voice/mispar2.q.mp3":"1f0af1491395","voice/mizug.mp3":"a166a73a977c","voice/mizug.q.mp3":"f1c0b854a63a","voice/mole.mp3":"4be8c9deeb5d","voice/mole.q.mp3":"bd578a066a88","voice/momentum.mp3":"bffaf61cdb8f","voice/momentum.q.mp3":"80b422b95f7d","voice/murkav.mp3":"e1f1cb9b7a71","voice/murkav.q.mp3":"97012a2db904","voice/mushaim.mp3":"b48233d5adc0","voice/mushaim.q.mp3":"b85d4638a3ad","voice/narrator.mp3":"22c997d1e24f","voice/narrator.q.mp3":"c3bc6a89a596","voice/nationKinds.mp3":"c205d11e2494","voice/nationKinds.q.mp3":"e7c5b5e18f6a","voice/nationalism.mp3":"1aa0fb452583","voice/nationalism.q.mp3":"eebf188d54e2","voice/necklace1.mp3":"72d4e3eda587","voice/necklace1.q.mp3":"d98a3d2d80ce","voice/necklace2.mp3":"85fe1bfc72ce","voice/necklace2.q.mp3":"506555d39d9e","voice/neurons.mp3":"2ada515a2d19","voice/neurons.q.mp3":"890755cd3716","voice/newton.mp3":"5bd8836c547f","voice/newton.q.mp3":"9033a27e8403","voice/nosenasu.mp3":"f202c6abb582","voice/nosenasu.q.mp3":"ec4b2bdd53bb","voice/ohm.mp3":"a0998678974a","voice/ohm.q.mp3":"da5a88e3eef2","voice/opinionEssay.mp3":"9db9ce7a41aa","voice/opinionEssay.q.mp3":"49e4e77dbc80","voice/optimize.mp3":"6d5bbdcf9074","voice/optimize.q.mp3":"9537de38e2eb","voice/osmosis.mp3":"ff44468d2a1b","voice/osmosis.q.mp3":"9dd644fecafd","voice/param.mp3":"1187b235e56b","voice/param.q.mp3":"95af17e66d9c","voice/passive.mp3":"9bdde7c753dc","voice/passive.q.mp3":"4ce771c6f2d3","voice/periodic.mp3":"c26ab50ff697","voice/periodic.q.mp3":"54871441d514","voice/photoelectric.mp3":"3883d324c2fe","voice/photoelectric.q.mp3":"e4cf2f61f29c","voice/photosynthesis.mp3":"b12169010fa0","voice/photosynthesis.q.mp3":"2905d135130a","voice/pipes.mp3":"f160ecc2637b","voice/pipes.q.mp3":"a5ba01869cdb","voice/powers.mp3":"650b371cde95","voice/powers.q.mp3":"04ea1fc66b94","voice/presperfect.mp3":"91229c16c7e8","voice/presperfect.q.mp3":"f9c078fafee3","voice/projectile.mp3":"3fb7e19bf573","voice/projectile.q.mp3":"4178dc9ba383","voice/psukiyot.mp3":"4045e59fcbac","voice/psukiyot.q.mp3":"873eca56fdb7","voice/quads.mp3":"64be1264866e","voice/quads.q.mp3":"a40e71973ea2","voice/rate.mp3":"3ffb185548b0","voice/rate.q.mp3":"2702e336aa74","voice/reading.mp3":"f65be9b6c3b9","voice/reading.q.mp3":"0c7d780d54c0","voice/recursion.mp3":"5bb0e1ebada0","voice/recursion.q.mp3":"e63b94fdc4f3","voice/redox.mp3":"bbb3dd8b694d","voice/redox.q.mp3":"d384df1b0753","voice/reparDebate.mp3":"5c44bc09bbd9","voice/reparDebate.q.mp3":"1bcec43bb522","voice/reparations.mp3":"1f8f9002a6cc","voice/reparations.q.mp3":"868a340af870","voice/righttri.mp3":"fd7bccbf1a99","voice/righttri.q.mp3":"7dd749f71126","voice/romeo1.mp3":"72a1fca81ab1","voice/romeo1.q.mp3":"23954e414576","voice/romeo2.mp3":"bae9e9a2fe38","voice/romeo2.q.mp3":"fc72486b063c","voice/salt.mp3":"b1a06cabd1fa","voice/salt.q.mp3":"aa68561ddb20","voice/sarajevo.mp3":"858069f83ee3","voice/sarajevo.q.mp3":"c806c33bb35a","voice/saul.mp3":"76bb0286781b","voice/saul.q.mp3":"aaa047993730","voice/shavui.mp3":"4a40f79471e5","voice/shavui.q.mp3":"2fd5cd730d67","voice/shemani.mp3":"083a5b459aa8","voice/shemani.q.mp3":"1dae31771569","voice/shesaim.mp3":"d6f3dc1c7d66","voice/shesaim.q.mp3":"a4fbb3167160","voice/shoresh.mp3":"6f4da33e4111","voice/shoresh.q.mp3":"2ff3811d0cdf","voice/similar.mp3":"d5543deea1a2","voice/similar.q.mp3":"64c4078ad55e","voice/sinai56.mp3":"253c07f7e4e1","voice/sinai56.q.mp3":"230a585ce5ca","voice/sinegraph.mp3":"8148f9ca2915","voice/sinegraph.q.mp3":"8ff9e9b6819b","voice/sines.mp3":"cdcfffd20b6f","voice/sines.q.mp3":"894c0c00cd18","voice/sixDay.mp3":"5f930c7677c8","voice/sixDay.q.mp3":"2780e5acf9cb","voice/socialRights.mp3":"70d51e06fd4c","voice/socialRights.q.mp3":"07391bac550a","voice/tangent.mp3":"a664ad373a42","voice/tangent.q.mp3":"fe547f6ee1b8","voice/trace.mp3":"e617fdc3bd90","voice/trace.q.mp3":"912599e1f120","voice/trig3d.mp3":"ddae6fafbfdb","voice/trig3d.q.mp3":"af193ea454e1","voice/trigeq.mp3":"436007e27059","voice/trigeq.q.mp3":"d7de2190e987","voice/trueFalse.mp3":"1fe898be2f24","voice/trueFalse.q.mp3":"6ad44dc5d68b","voice/uganda.mp3":"d854eb43fc67","voice/uganda.q.mp3":"dae21342c146","voice/unitcircle.mp3":"181dda1a7f79","voice/unitcircle.q.mp3":"064d9e282bc5","voice/vecArrow.mp3":"4dda10519286","voice/vecArrow.q.mp3":"f2548af5e819","voice/vecDot.mp3":"8b6b4bb38d66","voice/vecDot.q.mp3":"ed11398f40de","voice/vecExam.mp3":"1000c559ea2d","voice/vecExam.q.mp3":"ee34513594fa","voice/vecLine.mp3":"7d4a385a9509","voice/vecLine.q.mp3":"a7565f5287ae","voice/vecUvw.mp3":"2374b2d8e03d","voice/vecUvw.q.mp3":"c055c9ed67e3","voice/vectors.mp3":"a93b1fb63a26","voice/vectors.q.mp3":"8bdb917f772d","voice/vocabE.mp3":"c3295b61a1ac","voice/vocabE.q.mp3":"e69e03e109f2","voice/wadiSalib.mp3":"e4639c9e1942","voice/wadiSalib.q.mp3":"11c2d855fd8a","voice/warIndep.mp3":"135f934c0974","voice/warIndep.q.mp3":"122d6726aa55","voice/yachas.mp3":"918e33bd7a4c","voice/yachas.q.mp3":"c027f31c8e46","voice/yomKippur.mp3":"be24cd74477e","voice/yomKippur.q.mp3":"ad0c2198aaf9"}}; // {v, date, clips, notes[], files[], sums{}, audio, apk, apkUrl} written by build.sh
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
const ios = /iPhone|iPad|iPod/i.test(navigator.userAgent) || (/Macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1); // (an iPad says it is a Mac)
const NARR = INFO.rec ? `קריין מוקלט בעברית ב־${INFO.rec} מתוך ${INFO.clips} סרטונים` : 'קריין מוקלט בעברית ברוב הסרטונים';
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
#vhint{position:absolute;z-index:8;inset-inline:12px;bottom:max(8px,env(safe-area-inset-bottom));display:flex;align-items:center;gap:6px;background:#1d2340f5;border:3px solid #1b1b1b;border-radius:16px;padding-block:6px;padding-inline:14px 6px;font-weight:700;font-size:15px;line-height:1.3;color:#fff;box-shadow:0 5px 0 #0006}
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
#sheet .ic svg{width:20px;height:20px;vertical-align:-4px}
`;
document.head.appendChild(st);

const IC = {
  upd: '<path d="M4 12a8 8 0 1 0 2.3-5.7M4 4v4.5h4.5"/>',
  gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.6M12 18.6v2.6M21.2 12h-2.6M5.4 12H2.8M18.5 5.5l-1.8 1.8M7.3 16.7l-1.8 1.8M18.5 18.5l-1.8-1.8M7.3 7.3L5.5 5.5"/>',
  get: '<path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/>',
  share: '<path d="M12 15V3.5M7.5 7.5L12 3l4.5 4.5M6 11H4.5v9.5h15V11H18"/>'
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
    const start = el.dataset.where === 'start'; // (the topics screen has less room: only the picture)
    el.innerHTML =
      (standalone() ? '' : start ? `<button data-a="inst">${ico(IC.get)}התקנה</button>` : `<button class="i" data-a="inst" aria-label="התקנה">${ico(IC.get)}</button>`) +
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
addEventListener('offline', () => say('אין אינטרנט, ממשיכים במצב לא מקוון. הסרטונים שמורים, והקריינות נשמעת במה שכבר נשמר.', 3600));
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
new MutationObserver(badges).observe($('#subs'), {childList: true}); badges();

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
  // the button names are the ones in Apple's Hebrew iPhone guide
  const saf = `<h3>באייפון, ב־Safari</h3><ol>
    <li>לוחצים על כפתור השיתוף <span class="ic">${ico(IC.share)}</span>. אם לא רואים אותו: לוחצים על ⋯ ואז על ״שיתוף״.</li>
    <li>גוללים למטה ברשימה ולוחצים על ״הוספה למסך הבית״.</li>
    <li>לוחצים על ״הוסף״.</li></ol>
    <p class="note">״הוספה למסך הבית״ לא מופיעה? בתחתית הרשימה לוחצים על ״עריכת פעולות״ ומוסיפים אותה. פתחתם את גלגלת מתוך אפליקציה אחרת? פותחים קודם את האתר ב־Safari.</p>
    <p class="note">הגרסה שבמסך הבית שומרת התקדמות בנפרד מ־Safari. כבר צברתם נקודות? מעבירים אותן עם ״יעד יומי״ ואז ״גיבוי והעברה״.</p>`;
  const apk = /Android/i.test(navigator.userAgent) ? `<h3>הכי מומלץ: האפליקציה לאנדרואיד</h3>
    <p>אפליקציה אמיתית עם ${NARR} (בשאר: הקול של הטלפון). היא עובדת גם בלי אינטרנט ומתעדכנת בכפתור ⟳.</p>
    <button class="sbtn" data-apk>📥 להורדת גלגלת לאנדרואיד</button>
    <p class="note">אחרי ההורדה פותחים את הקובץ ומאשרים התקנה. אם הטלפון שואל, מאשרים התקנה ״ממקור זה״.</p>
    <h3>או: להוסיף את האתר למסך הבית</h3>` : '';
  openSheet(`<h2>מתקינים את גלגלת 📲</h2>
    <p>ככה היא תופיע במסך הבית כמו כל אפליקציה, תיפתח במסך מלא, תעבוד גם בלי אינטרנט ותתעדכן בלחיצה אחת.</p>
    ${ios ? saf : apk + (samsung ? sam + chr : chr + sam)}`, 'התקנה');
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
    <p>יש ${NARR}. בשאר גלגלת משתמשת בקול העברי של הטלפון, ואם הוא חסר מורידים אותו פעם אחת:</p>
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
    : `<p>לא מצאנו בטלפון קול בעברית, ולכן סרטונים שעוד לא הוקלטו יוצגו עם כתוביות בלבד.</p><button class="sbtn" data-vhelp>איך מוסיפים קול עברי</button>`;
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
    <p>כל הסרטונים, הכתוביות והבוחן שמורים במכשיר ועובדים גם בטיסה, ברכבת ובלי חבילת גלישה.</p>
    <p>${V3 ? 'הקריינות המוקלטת נשמרת לבד כשמחוברים ל־Wi-Fi. כמה כבר נשמר כתוב למעלה, ב״קריינות בלי אינטרנט״.' : 'הקריינות המוקלטת של סרטון נשמרת אחרי שצופים בו פעם אחת עם אינטרנט, כולל הבוחן. רוצים קול בטיסה? צפו בסרטונים שבחרתם לפני כן. סרטון שהקריינות שלו עוד לא נשמרה מוצג עם כתוביות, או בקול של הטלפון אם יש.'}</p>`, 'הגדרות');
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
if ($('#start').hidden) sync(); // a saved grade opened the topics screen before this file was loaded
addEventListener('popstate', () => {
  if (ignorePop) { ignorePop--; return; }
  if (sheetOpen) { closeSheet(true); return; }
  if (feedEntry && inFeed()) { feedEntry = false; $('#back').click(); }
});
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') wake(inFeed()); });
})();
