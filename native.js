/* גלגלת — inside the Android app only (window.GalgeletNative exists): routes the player's speech to
   Android's own Hebrew text-to-speech, through the same speechSynthesis API the player already uses.
   Loaded in <head>, before the player. On the web it does nothing. */
(() => {
  const N = window.GalgeletNative;
  if (!N) return;
  document.documentElement.classList.add('native');
  let voices = [], seq = 0;
  const pending = new Map(), listeners = new Set();
  function load() {
    try {
      voices = JSON.parse(N.voices() || '[]').map(v => ({name: v.name, voiceURI: v.name, lang: v.lang, localService: !!v.local, default: false}));
    } catch (e) { voices = []; }
  }
  function Utterance(text) {
    this.text = String(text == null ? '' : text);
    this.voice = null; this.lang = 'he-IL'; this.rate = 1; this.pitch = 1; this.volume = 1;
    this.onstart = null; this.onend = null; this.onerror = null;
  }
  const synth = {
    get speaking() { return pending.size > 0; },
    pending: false, paused: false, onvoiceschanged: null,
    getVoices: () => voices.slice(),
    speak(u) {
      const id = 'u' + (++seq);
      pending.set(id, u);
      N.speak(u.text, u.voice ? u.voice.name : '', +u.rate || 1, id);
    },
    cancel() { pending.clear(); N.stopSpeaking(); },
    pause() { this.cancel(); },
    resume() {},
    addEventListener(t, f) { if (t === 'voiceschanged') listeners.add(f); },
    removeEventListener(t, f) { listeners.delete(f); }
  };
  window.__ttsReady = () => {
    load();
    listeners.forEach(f => { try { f(); } catch (e) {} });
    try { synth.onvoiceschanged && synth.onvoiceschanged(); } catch (e) {}
  };
  window.__ttsEvent = (id, kind) => {
    const u = pending.get(id); if (!u) return;
    if (kind === 'start') { try { u.onstart && u.onstart({type: 'start'}); } catch (e) {} return; }
    pending.delete(id);
    const f = kind === 'end' ? u.onend : (u.onerror || u.onend);
    try { f && f.call(u, {type: kind}); } catch (e) {}
  };
  Object.defineProperty(window, 'speechSynthesis', {value: synth, configurable: true});
  window.SpeechSynthesisUtterance = Utterance;
  load();
})();
