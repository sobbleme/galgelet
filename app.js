/* גלגלת — app layer, loaded only in the installable build (app/).
   Offline cache, install button, update button, narrator voice picker, "new" badges, Android back button, screen awake. */
(() => {
'use strict';
const INFO = {"v":"2026.12.26-2","date":"2026-12-26","clips":189,"rec":179,"notes":["הקריינות בכל הסרטונים נכתבה מחדש, כמו הסבר לחבר","ההקלטות חדשות, עם הגייה מתוקנת של מאות מילים"],"apk":4,"apkUrl":"https://github.com/sobbleme/galgelet/releases/latest/download/galgelet.apk","audio":360,"files":["app.js","data/audio.js","data/g10.js","data/g11.js","data/g12.js","data/lashon.js","data/lit.js","data/practice.js","data/selfcheck.js","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png","icons/maskable-192.png","icons/maskable-512.png","index.html","learn.js","manifest.webmanifest","native.js"],"sums":{"audio/music/lofi.ogg":"cd63589538d4","audio/music/music.json":"24ab600b6d92","audio/music/piano.ogg":"c0127238aeef","audio/music/rain.ogg":"21493a06a274","audio/music/upbeat.ogg":"974518c4ada7","data/audio.js":"c976aed09408","data/g10.js":"3e808b8960fd","data/g11.js":"d37aaf90cdd4","data/g12.js":"fc3de305166a","data/lashon.js":"c2197ae796f4","data/lit.js":"01b475ea2e83","data/practice.js":"b8647076d635","data/selfcheck.js":"dab48de8caf0","icons/icon-180.png":"5e5cb73eda6c","icons/icon-192.png":"054f365801e7","icons/icon-512.png":"fa66e4fb363a","icons/maskable-192.png":"ced29ed6cd69","icons/maskable-512.png":"075dc55e6469","index.html":"f7b5f3e9056b","learn.js":"00a4cd73fdfc","manifest.webmanifest":"0a1f10aa1222","native.js":"31e07a826096","app.js":"2026.12.26-2"},"vsums":{"voice/_no.mp3":"cd86c9c0d541","voice/_ok.mp3":"7bc91261e622","voice/acids.mp3":"c98a2b214771","voice/acids.q.mp3":"62718a956552","voice/acircle.mp3":"3bfa85b6af7c","voice/acircle.q.mp3":"6b5bb9c2c5c7","voice/akeda.mp3":"98d419f53ef9","voice/akeda.q.mp3":"0c68c5a9fbd3","voice/algorithm.mp3":"525eb872d76b","voice/algorithm.q.mp3":"9efe6f9e9954","voice/aline.mp3":"88a1834cd440","voice/aline.q.mp3":"09f75e8b2a0e","voice/aliyah1.mp3":"24e7e8e1d06e","voice/aliyah1.q.mp3":"8383d459e73c","voice/aliyah2.mp3":"3da38197c839","voice/aliyah2.q.mp3":"96f7310cd98d","voice/altalena.mp3":"db3416b8041b","voice/altalena.q.mp3":"e3275cd0a47e","voice/amos.mp3":"a32ed634208a","voice/amos.q.mp3":"d6a55a6021dd","voice/antigone.mp3":"844b1a028313","voice/antigone.q.mp3":"971c607b86af","voice/argue1.mp3":"f650b3356fee","voice/argue1.q.mp3":"0858a560ad4b","voice/argue2.mp3":"3302b7f69f35","voice/argue2.q.mp3":"ff2007e688a7","voice/argue3.mp3":"1769c95a5aed","voice/argue3.q.mp3":"95d9cc33d3c7","voice/argue4.mp3":"4936dafae473","voice/argue4.q.mp3":"29c21025dc0e","voice/arith.mp3":"e6482ed01f7a","voice/arith.q.mp3":"868247f17b98","voice/atomstructure.mp3":"1c390603e98e","voice/atomstructure.q.mp3":"0672e34551cd","voice/bacteria.mp3":"cec507786369","voice/bacteria.q.mp3":"b2e93510e8b1","voice/balfour.mp3":"307420b6623d","voice/balfour.q.mp3":"46f24c5a4461","voice/bernoulli.mp3":"5ac2c4090322","voice/bernoulli.q.mp3":"78b245afd066","voice/bialik.mp3":"314d32753673","voice/bialik.q.mp3":"9ef4f7372756","voice/binary.mp3":"991004e923fe","voice/binary.q.mp3":"ab7766d7a09a","voice/binyan1.mp3":"22bea8b1f61a","voice/binyan1.q.mp3":"22a9bb6b849f","voice/binyan2.mp3":"b98f7294cacf","voice/binyan2.q.mp3":"77713ebab57e","voice/blackflag.mp3":"adb2509cda3a","voice/blackflag.q.mp3":"fa06a8389f06","voice/bohr.mp3":"c6388e9a8bf7","voice/bohr.q.mp3":"cd1d83aa9293","voice/breathing.mp3":"f717cd8ab9a3","voice/breathing.q.mp3":"71f80cd5960c","voice/case1905.mp3":"c50fd7471a32","voice/case1905.q.mp3":"aa8c89303a42","voice/cell.mp3":"6d2a9363d037","voice/cell.q.mp3":"952bead9c88e","voice/circang.mp3":"27485fe6eb67","voice/circang.q.mp3":"f65053d06098","voice/circtan.mp3":"54e88fcf97cd","voice/circtan.q.mp3":"f9c82071a7b0","voice/circular.mp3":"e720da219f35","voice/circular.q.mp3":"635ec533b8be","voice/clerk.mp3":"3cf12c058b86","voice/clerk.q.mp3":"f921162ed98e","voice/cobe.mp3":"c1aec11e8d70","voice/cobe.q.mp3":"0296147452c9","voice/complex.mp3":"c9f8ba1c8d85","voice/complex.q.mp3":"c665ce5d8a55","voice/conditionals.mp3":"b5a6ae83eea3","voice/conditionals.q.mp3":"cfefa1e9a9e5","voice/condprob.mp3":"8f578c48c824","voice/condprob.q.mp3":"7f24aec596d6","voice/congr.mp3":"99b4f8ef32fb","voice/congr.q.mp3":"09f74cf0d5fc","voice/constitution.mp3":"c7b1c44332ff","voice/constitution.q.mp3":"b8a0c8eb5469","voice/cosines.mp3":"67bf7df97be0","voice/cosines.q.mp3":"d5cddd59c710","voice/coulomb.mp3":"16cac522732f","voice/coulomb.q.mp3":"7fe1fefe2e69","voice/covalent.mp3":"88762e43bea1","voice/covalent.q.mp3":"ec752ded9c97","voice/creation.mp3":"e331fb1e9256","voice/creation.q.mp3":"256f84fa0bf6","voice/cycle.mp3":"478311b6b267","voice/cycle.q.mp3":"158e073f8124","voice/david.mp3":"9350621e5c71","voice/david.q.mp3":"4a543297b3e1","voice/decalogue.mp3":"85108bea1f35","voice/decalogue.q.mp3":"fb1ad8b6955e","voice/declaration.mp3":"5bb61b98e6e1","voice/declaration.q.mp3":"4b8d772c825e","voice/defensive.mp3":"17adae3aec31","voice/defensive.q.mp3":"0ae6982797b3","voice/deltaH.mp3":"3334a4a9f04f","voice/deltaH.q.mp3":"b11804cd618d","voice/derivative.mp3":"2bba0154c66b","voice/derivative.q.mp3":"88a2eb8e8522","voice/dna.mp3":"a1df981944bc","voice/dna.q.mp3":"88e06c68af01","voice/dreyfus.mp3":"9aa94e25cc6e","voice/dreyfus.q.mp3":"cbbc7b0aaede","voice/economyViews.mp3":"ff56371dfad3","voice/economyViews.q.mp3":"4f4af243b76e","voice/elections.mp3":"e37b84d8f75d","voice/elections.q.mp3":"39ed3bcca8c9","voice/elijah.mp3":"df145902e2da","voice/elijah.q.mp3":"d198b2c42c27","voice/emf.mp3":"5c8be4c632a7","voice/emf.q.mp3":"f894914dc0c6","voice/energy.mp3":"1cc3d23389d2","voice/energy.q.mp3":"5aba1be59df8","voice/enzymes.mp3":"287a10ce5602","voice/enzymes.q.mp3":"754151dfebae","voice/equil.mp3":"e3532eabfa6b","voice/equil.q.mp3":"20d3c4991384","voice/evoMyths.mp3":"210a2bcb6efd","voice/evoMyths.q.mp3":"a1ca354da03c","voice/evolution.mp3":"921559310ba4","voice/evolution.q.mp3":"40081751be00","voice/exodus.mp3":"10c0d03293fc","voice/exodus.q.mp3":"6302ca120d32","voice/expoLn.mp3":"30516d09a582","voice/expoLn.q.mp3":"4fa9f9c635b9","voice/expression.mp3":"92cc5837ff78","voice/expression.q.mp3":"060fac55fa59","voice/extrema.mp3":"b309d1520a39","voice/extrema.q.mp3":"a255fc03d1f0","voice/fats.mp3":"0b65339cb326","voice/fats.q.mp3":"39c18dc12482","voice/feather.mp3":"9895da54db10","voice/feather.q.mp3":"490e376cff04","voice/foodweb.mp3":"79826ffadbfd","voice/foodweb.q.mp3":"f4c8d2200b66","voice/forAgainst.mp3":"f605cfc06c43","voice/forAgainst.q.mp3":"0b82bd446749","voice/formalLetter.mp3":"b1a271f90620","voice/formalLetter.q.mp3":"2fc7feb48f65","voice/geomseq.mp3":"c7c7af04d39d","voice/geomseq.q.mp3":"452eb0498b00","voice/gizrot.mp3":"7128cfe3821b","voice/gizrot.q.mp3":"56fba59440b3","voice/globalization.mp3":"d237135af219","voice/globalization.q.mp3":"49609c40051a","voice/gmo.mp3":"dd765233fecf","voice/gmo.q.mp3":"9cf670278acb","voice/growth.mp3":"bc96079d42a0","voice/growth.q.mp3":"175477411357","voice/hamarot.mp3":"6037555fb19d","voice/hamarot.q.mp3":"882fcff9ae36","voice/heart.mp3":"9a55cf0feb2f","voice/heart.q.mp3":"4b70fc7b3597","voice/helkei.mp3":"7358a4e5bdab","voice/helkei.q.mp3":"61ad70c17fcb","voice/herzl.mp3":"ea4075b83aa2","voice/herzl.q.mp3":"5f2cb85e82a5","voice/hormones.mp3":"ece8a0aa8efd","voice/hormones.q.mp3":"27ab6e4aebbe","voice/ichuy.mp3":"e2312a754ff5","voice/ichuy.q.mp3":"79d5adf8e993","voice/immune.mp3":"d3370d56b277","voice/immune.q.mp3":"5310e83069f7","voice/independence.mp3":"61f77d534307","voice/independence.q.mp3":"ee9ca34aeb5e","voice/induction.mp3":"d332246ec7e3","voice/induction.q.mp3":"4e9ecc4eeb80","voice/ineq.mp3":"ad359dc222a9","voice/ineq.q.mp3":"00ef3fce7721","voice/integral.mp3":"46460644f66d","voice/integral.q.mp3":"e0db7cca270f","voice/irony.mp3":"65d882340ac6","voice/irony.q.mp3":"28dba20bef6f","voice/islamJews.mp3":"a9b110faf729","voice/islamJews.q.mp3":"e4cf0c5594f1","voice/joseph.mp3":"c63b8bb77028","voice/joseph.q.mp3":"078b6f5f15df","voice/judicial.mp3":"68845ab42884","voice/judicial.q.mp3":"fe8276be585a","voice/kafka.mp3":"bc581f070ece","voice/kafka.q.mp3":"201677c36fd9","voice/kefel.mp3":"dd09c18ff6f8","voice/kefel.q.mp3":"a71eab17a7c0","voice/kidney.mp3":"1120b0c57b48","voice/kidney.q.mp3":"d7825175e676","voice/kinematics.mp3":"7bcb2c077e1d","voice/kinematics.q.mp3":"d7317e4be377","voice/kria.mp3":"b9d5ff99d29b","voice/kria.q.mp3":"0b19135b29a0","voice/levai.mp3":"e19aee70ee36","voice/levai.q.mp3":"5ff5c1b09e7a","voice/linePlane.mp3":"4096459550aa","voice/linePlane.q.mp3":"3cb931609d9f","voice/litAnswer.mp3":"c2ca3f1e37c1","voice/litAnswer.q.mp3":"e57b7fbb38f7","voice/lorentz.mp3":"eb17f8469e1d","voice/lorentz.q.mp3":"05d3b9461d4d","voice/majority.mp3":"f93e5b8494f0","voice/majority.q.mp3":"a42930361dbf","voice/mandate.mp3":"878acce47386","voice/mandate.q.mp3":"4a7e1f477f09","voice/massAliyah.mp3":"4d7214c6b6a0","voice/massAliyah.q.mp3":"4af65a80327a","voice/mathind.mp3":"d3a3d6b3faf6","voice/mathind.q.mp3":"532db240a65a","voice/mendel.mp3":"e7d436ea6a27","voice/mendel.q.mp3":"37921f4db920","voice/meri.mp3":"eb98b87d018d","voice/meri.q.mp3":"a0256f9786cc","voice/metaphor.mp3":"5c88dd5037e5","voice/metaphor.q.mp3":"5eb65ae5aa4d","voice/midseg.mp3":"69c35ac3873c","voice/midseg.q.mp3":"0ed407af52ff","voice/ministers.mp3":"9c8c0b9db2e9","voice/ministers.q.mp3":"dd4d13e16c2a","voice/minorities.mp3":"ff58a42ea5bf","voice/minorities.q.mp3":"90b2efade592","voice/mishkal.mp3":"6eab765e1a19","voice/mishkal.q.mp3":"d423a3dfaab3","voice/mispar1.mp3":"0b556f22bbb3","voice/mispar1.q.mp3":"ac047714d7ef","voice/mispar2.mp3":"bc1c5050befe","voice/mispar2.q.mp3":"a04db09f9ef9","voice/mizug.mp3":"179d6a92f50e","voice/mizug.q.mp3":"2193ac33d6cc","voice/mole.mp3":"413604467a6c","voice/mole.q.mp3":"7a28cbf6d489","voice/momentum.mp3":"8ea63c0341a3","voice/momentum.q.mp3":"b3aca491d135","voice/murkav.mp3":"34c6c1ea05f2","voice/murkav.q.mp3":"9d3ebc8c8daf","voice/mushaim.mp3":"4e4cfcd66592","voice/mushaim.q.mp3":"ffa2f74de717","voice/narrator.mp3":"c005c00676c2","voice/narrator.q.mp3":"3f0de277b9ca","voice/nationKinds.mp3":"98b37797cd36","voice/nationKinds.q.mp3":"ca07208fc871","voice/nationalism.mp3":"65ea5b315608","voice/nationalism.q.mp3":"2ba002a6b3a6","voice/necklace1.mp3":"2fb0af44f8e4","voice/necklace1.q.mp3":"655013c1a036","voice/necklace2.mp3":"de5cf92bc8a3","voice/necklace2.q.mp3":"b347ee00933f","voice/neurons.mp3":"ed34cbeddd78","voice/neurons.q.mp3":"f273761d0fa8","voice/newton.mp3":"ea0e3f820f4d","voice/newton.q.mp3":"346fc20eff68","voice/nosenasu.mp3":"1e5152e6ece4","voice/nosenasu.q.mp3":"a5481f7c23e7","voice/ohm.mp3":"09bacf2d3793","voice/ohm.q.mp3":"76c5a8569447","voice/opinionEssay.mp3":"5c75cf6bb4e8","voice/opinionEssay.q.mp3":"97ed3bf4f090","voice/optimize.mp3":"263e4bcebbc3","voice/optimize.q.mp3":"2c0a4cc49524","voice/osmosis.mp3":"3b9b2d69269c","voice/osmosis.q.mp3":"b3fbef704de2","voice/param.mp3":"81b890466920","voice/param.q.mp3":"a3062f39faa6","voice/passive.mp3":"b12062e18443","voice/passive.q.mp3":"9ddbad5a1d34","voice/periodic.mp3":"aca4b68cc269","voice/periodic.q.mp3":"4418e63da636","voice/photoelectric.mp3":"fa51f2c10f18","voice/photoelectric.q.mp3":"6a637be138cb","voice/photosynthesis.mp3":"e83ae252b42e","voice/photosynthesis.q.mp3":"f7031d0b51bd","voice/pipes.mp3":"7f52534afcc5","voice/pipes.q.mp3":"c864dc3dd03b","voice/powers.mp3":"46b4b13daf0a","voice/powers.q.mp3":"6567145e123d","voice/presperfect.mp3":"d53ebb98a6e4","voice/presperfect.q.mp3":"2c56a5d89769","voice/projectile.mp3":"a9a7f2ed3709","voice/projectile.q.mp3":"b976b5eea8d3","voice/psukiyot.mp3":"0512e9c0a5ff","voice/psukiyot.q.mp3":"52e48c060b99","voice/quads.mp3":"9376db160429","voice/quads.q.mp3":"144d68a098ed","voice/rate.mp3":"b81d76107cde","voice/rate.q.mp3":"9d124117a78b","voice/reading.mp3":"374ed6f6bd7d","voice/reading.q.mp3":"82654f7fcd39","voice/recursion.mp3":"d90c8d6f7ef9","voice/recursion.q.mp3":"4ec0d96f614e","voice/redox.mp3":"f248d729750d","voice/redox.q.mp3":"86acb4f4bbd3","voice/reparDebate.mp3":"27e3b14da98b","voice/reparDebate.q.mp3":"4b9526c4b0c1","voice/reparations.mp3":"48557427704e","voice/reparations.q.mp3":"42a08a3d96f2","voice/righttri.mp3":"88aaeb1b235b","voice/righttri.q.mp3":"642213e5544e","voice/romeo1.mp3":"3ddcfe070238","voice/romeo1.q.mp3":"8bcf8af28ce4","voice/romeo2.mp3":"7c3aa21acd53","voice/romeo2.q.mp3":"08db45c80bf3","voice/salt.mp3":"bbba3c9e38f6","voice/salt.q.mp3":"910fd717c39a","voice/sarajevo.mp3":"3edb5f8a34f4","voice/sarajevo.q.mp3":"d53615a5c987","voice/saul.mp3":"81431003fe73","voice/saul.q.mp3":"483943c15553","voice/shavui.mp3":"effe2e380559","voice/shavui.q.mp3":"52fa37b4a8bc","voice/shemani.mp3":"8d449f87529d","voice/shemani.q.mp3":"916d98916c64","voice/shesaim.mp3":"28e03e3ef8c7","voice/shesaim.q.mp3":"63e22e247aa6","voice/shoresh.mp3":"4bc92a181825","voice/shoresh.q.mp3":"29d304e96406","voice/similar.mp3":"53da4c0841fd","voice/similar.q.mp3":"709f68c62d5a","voice/sinai56.mp3":"4cff8a2d4619","voice/sinai56.q.mp3":"d74a434724cf","voice/sinegraph.mp3":"910bbf27a146","voice/sinegraph.q.mp3":"40e1a80cf4c9","voice/sines.mp3":"45b188cf3e02","voice/sines.q.mp3":"550705708990","voice/sixDay.mp3":"fbd3f657a48a","voice/sixDay.q.mp3":"66a0e0142265","voice/socialRights.mp3":"4dc3007f1609","voice/socialRights.q.mp3":"8360019b36c1","voice/tangent.mp3":"3493f098ab6f","voice/tangent.q.mp3":"22f975c08e4b","voice/trace.mp3":"900ba4c851b6","voice/trace.q.mp3":"9a171e528f6a","voice/trig3d.mp3":"0c17eb862ade","voice/trig3d.q.mp3":"95d73bb6a2b6","voice/trigeq.mp3":"23008e70dce0","voice/trigeq.q.mp3":"d6cd68e6bfd9","voice/trueFalse.mp3":"299374907c64","voice/trueFalse.q.mp3":"c553783db9fb","voice/uganda.mp3":"524a718c44d8","voice/uganda.q.mp3":"c329094d1548","voice/unitcircle.mp3":"35b9bd84bcff","voice/unitcircle.q.mp3":"bae2213991b9","voice/vecArrow.mp3":"c35af724ea7b","voice/vecArrow.q.mp3":"50d496c84b12","voice/vecDot.mp3":"a3de0d706faa","voice/vecDot.q.mp3":"2336e5e31cd1","voice/vecExam.mp3":"f3281ac8d3ff","voice/vecExam.q.mp3":"6272eff62c65","voice/vecLine.mp3":"8dd712f7f498","voice/vecLine.q.mp3":"b432ff46ce21","voice/vecUvw.mp3":"ba1b9a5ac77e","voice/vecUvw.q.mp3":"6404cd0e3c1f","voice/vectors.mp3":"5f75fabebcb7","voice/vectors.q.mp3":"6d9c173288a5","voice/vocabE.mp3":"e094268480a6","voice/vocabE.q.mp3":"abe4783f5f49","voice/wadiSalib.mp3":"4468262160f5","voice/wadiSalib.q.mp3":"06a32ad6bc3f","voice/warIndep.mp3":"362c003e4c13","voice/warIndep.q.mp3":"896029bd848a","voice/yachas.mp3":"d8ccde14ad46","voice/yachas.q.mp3":"40f931bdacc7","voice/yomKippur.mp3":"983285beddd0","voice/yomKippur.q.mp3":"b7f6a95070e7"}}; // {v, date, clips, notes[], files[], sums{}, audio, apk, apkUrl} written by build.sh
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
