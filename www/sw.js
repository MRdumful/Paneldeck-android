/* PanelDeck live-update cache: the page itself is fetched from the network first (so a new push shows up on the next launch),
   hashed asset files are cached after first use, and everything keeps working offline from the cache. */
const C = 'paneldeck-live-v1';
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  var r = e.request; if (r.method !== 'GET') return;
  var u = new URL(r.url); if (u.origin !== self.location.origin) return;
  var page = r.mode === 'navigate' || /\/(index\.html)?$/.test(u.pathname) || /android-shim\.js$/.test(u.pathname);
  e.respondWith(caches.open(C).then(function (c) {
    if (page) return fetch(r).then(function (n) { if (n && n.ok) c.put(r, n.clone()); return n; }).catch(function () { return c.match(r).then(function (h) { return h || c.match('./index.html') || Response.error(); }); });
    return c.match(r).then(function (h) { return h || fetch(r).then(function (n) { if (n && n.ok) c.put(r, n.clone()); return n; }); });
  }));
});
