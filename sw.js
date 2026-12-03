const CACHE = 'allenamento-v10';
const FILES = ["./", "index.html", "manifest.json", "icon-v2-192.png", "icon-v2-512.png", "apple-touch-icon-v2.png", "img/addome-0.jpg", "img/addome-2.jpg", "img/addome-3.jpg", "img/addome-4.jpg", "img/angeli.jpg", "img/braccia-0.jpg", "img/braccia-2.jpg", "img/braccia-3.jpg", "img/braccia-4.jpg", "img/braccia.jpg", "img/calciata.jpg", "img/cardio-0.jpg", "img/cardio-2.jpg", "img/cardio-3.jpg", "img/cardio-4.jpg", "img/cobra.jpg", "img/corsa.jpg", "img/deadbug.jpg", "img/frontali.jpg", "img/gambe-0.jpg", "img/gambe-2.jpg", "img/gambe-3.jpg", "img/gambe-4.jpg", "img/ginocchia.jpg", "img/glutei-0.jpg", "img/glutei-2.jpg", "img/glutei-3.jpg", "img/glutei-4.jpg", "img/glutei.jpg", "img/guerriero1.jpg", "img/indietro.jpg", "img/kickback.jpg", "img/pausa.jpg", "img/petto-0.jpg", "img/petto-2.jpg", "img/petto-3.jpg", "img/petto-4.jpg", "img/pettorale.jpg", "img/piegamenti.jpg", "img/plank.jpg", "img/polpacci.jpg", "img/salti.jpg", "img/scapole.jpg", "img/schiena-0.jpg", "img/schiena-2.jpg", "img/schiena-3.jpg", "img/schiena-4.jpg", "img/schiena.jpg", "img/spalle-0.jpg", "img/spalle-2.jpg", "img/spalle-3.jpg", "img/spalle-4.jpg", "img/spalle.jpg", "img/squat.jpg", "img/stretching-0.jpg", "img/stretching-2.jpg", "img/stretching-3.jpg", "img/stretching-4.jpg", "img/stretching.jpg", "img/yoga-0.jpg", "img/yoga-2.jpg", "img/yoga-3.jpg", "img/yoga-4.jpg", "img/yoga.jpg"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== CACHE).map((x) => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const r = e.request; if (r.method !== 'GET') return;
  const html = r.mode === 'navigate' || /\.(html|json|js)$/.test(new URL(r.url).pathname) || new URL(r.url).pathname.endsWith('/');
  if (html) {
    e.respondWith(fetch(r).then((res) => { const c = res.clone(); caches.open(CACHE).then((k) => k.put(r, c)); return res; }).catch(() => caches.match(r, { ignoreSearch: true }).then((x) => x || caches.match('index.html'))));
    return;
  }
  e.respondWith(caches.match(r, { ignoreSearch: true }).then((x) => x || fetch(r).then((res) => { const c = res.clone(); caches.open(CACHE).then((k) => k.put(r, c)); return res; })));
});
