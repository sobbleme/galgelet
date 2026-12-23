/* גלגלת — service worker: keeps every clip on the phone for offline use, and installs updates when the app asks.
   build.sh writes the version and the file list. Recordings (voice/) and music (audio/) are not in the list: each one is kept
   the first time it plays, in its own cache that survives updates (a re-recorded file has a new ?v= address). */
const V = '2026.12.23-7';
const FILES = ["app.js","data/audio.js","data/g10.js","data/g11.js","data/g12.js","data/lashon.js","data/lit.js","data/practice.js","data/selfcheck.js","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png","icons/maskable-192.png","icons/maskable-512.png","index.html","learn.js","manifest.webmanifest","native.js"];
const CACHE = 'galgelet-' + V, FONTS = 'galgelet-fonts', AUDIO = 'galgelet-audio';

async function tell(msg) {
  (await self.clients.matchAll({includeUncontrolled: true})).forEach(c => c.postMessage(msg));
}

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    let n = 0;
    for (const f of FILES) {
      const r = await fetch(new Request(f, {cache: 'reload'}));
      if (!r.ok) throw new Error('missing ' + f);
      await c.put(f, r);
      tell({t: 'progress', n: ++n, of: FILES.length});
    }
  })());
});

self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('galgelet-') && k !== CACHE && k !== FONTS && k !== AUDIO) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const u = new URL(req.url);
  if (u.origin === location.origin) {
    if (u.pathname.endsWith('/version.json')) return; // always ask the server: that is how updates are found
    if (u.pathname.includes('/audio/') || u.pathname.includes('/voice/')) {
      e.respondWith((async () => {
        const c = await caches.open(AUDIO), hit = await c.match(req);
        if (hit) return hit;
        const r = await fetch(req);
        if (r.ok && r.status === 200) {
          await c.put(req, r.clone());
          // drop older recordings of the same file
          for (const k of await c.keys()) { const ku = new URL(k.url); if (ku.pathname === u.pathname && ku.search !== u.search) c.delete(k); }
        }
        return r;
      })());
      return;
    }
    e.respondWith((async () => {
      const c = await caches.open(CACHE);
      const hit = await c.match(req, {ignoreSearch: true}) || (req.mode === 'navigate' ? await c.match('index.html') : null);
      return hit || fetch(req);
    })());
  } else if (/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) {
    // the Rubik font: use the saved copy, refresh it in the background
    e.respondWith((async () => {
      const c = await caches.open(FONTS), hit = await c.match(req);
      const net = fetch(req).then(r => { if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r; }).catch(() => null);
      return hit || (await net) || new Response('', {status: 504});
    })());
  }
});
