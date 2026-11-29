/* Offline mód (vonaton): mindig a hálózat az első, a tárolt másolat csak akkor jön,
   ha nincs net, vagy 4 mp alatt nem jön válasz. Így online mindig a friss oldal töltődik be. */
const TAR = 'fiz-offline-v1';
const VAR = 4000;

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET' || !/^https?:$/.test(new URL(r.url).protocol)) return;
  const tarbol = () => caches.match(r, { ignoreSearch: true }).then((m) => m || (r.mode === 'navigate' ? caches.match('./', { ignoreSearch: true }) : undefined));
  e.respondWith(new Promise((resolve) => {
    let kesz = false;
    const ad = (res) => { if (!kesz && res) { kesz = true; resolve(res); } };
    const ido = setTimeout(() => tarbol().then(ad), VAR);
    fetch(r).then((res) => {
      clearTimeout(ido);
      if (res.ok || res.type === 'opaque') { const c = res.clone(); caches.open(TAR).then((t) => t.put(r, c)); }
      ad(res);
    }).catch(() => { clearTimeout(ido); tarbol().then((m) => ad(m || Response.error())); });
  }));
});
