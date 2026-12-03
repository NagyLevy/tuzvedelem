/* Offline (vonatra): az első online megnyitáskor eltárolja az oldalt és minden fájlját, amit az index.html behúz.
   A videók hangja (hang/, ~94 MB) nincs benne: offline a kurzus-videó a böngésző felolvasójára vált.
   Új verziónál (az index.html ?v= számával együtt) emeld a C-t is, hogy a régi tár törlődjön. */
const C = 'kv-v10';

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(C);
    const html = await (await fetch('./', { cache: 'no-cache' })).text();
    const urls = new Set(['./']);
    for (const m of html.matchAll(/(?:src|href)="([^"#:]+)"/g)) urls.add(m[1]);
    await c.addAll([...urls]);
  })());
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== C && k.startsWith('kv-')) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (e) => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/hang/')) return;
  /* az oldal: hálózatról, ha van (mindig a friss); ha nincs net, vagy 3 mp alatt nem jön (vonat), a tárból */
  if (r.mode === 'navigate') {
    const net = fetch(r).then((res) => {
      if (res.ok) { const cp = res.clone(); caches.open(C).then((c) => c.put('./', cp)); }
      return res;
    });
    const slow = new Promise((ok) => setTimeout(ok, 3000));
    e.respondWith(Promise.race([net, slow]).then((res) => res || caches.match('./').then((hit) => hit || net)).catch(() => caches.match('./')));
    return;
  }
  /* a fájlok ?v=-vel verziózottak: előbb a tár, ha nincs benne, hálózat (és eltesszük) */
  e.respondWith(caches.match(r).then((hit) => hit || fetch(r).then((res) => {
    if (res.ok) { const cp = res.clone(); caches.open(C).then((c) => c.put(r, cp)); }
    return res;
  })));
});
