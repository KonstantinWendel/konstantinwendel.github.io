/* sw.js · Offline für konstantinwendel.de — VERSION bei jeder CSS/JS/Icon-Änderung hochzählen */
var VERSION = 'kw-2026-12-06-1';
var CORE = VERSION + '-core', RUNTIME = VERSION + '-runtime';
var PRECACHE = ['/', '/offline.html', '/coach/', '/erkenntnisse/',
  '/assets/app.css?v=1', '/assets/app.js?v=1', '/assets/site.css', '/assets/tool.css?v=3', '/assets/tool.js',
  '/assets/favicon.svg', '/manifest.webmanifest', '/assets/icons/icon-192.png', '/assets/icons/apple-touch-icon.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CORE).then(function (c) { return c.addAll(PRECACHE); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf(VERSION) !== 0; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var req = e.request; if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin || url.pathname === '/sw.js') return;
  if (req.mode === 'navigate') { e.respondWith(networkFirst(req)); return; }
  if (/^(style|script|image|font|manifest)$/.test(req.destination) || url.pathname.indexOf('/assets/') === 0) e.respondWith(cacheFirst(e, req));
});
function put(req, res) { if (res && res.ok && res.type === 'basic') { var c = res.clone(); caches.open(RUNTIME).then(function (ca) { ca.put(req, c); }); } return res; }
/* HTML: network-first → cached copy → offline page */
function networkFirst(req) {
  return fetch(req).then(function (res) { return put(req, res); }).catch(function () {
    return caches.match(req, { ignoreSearch: true }).then(function (hit) { return hit || caches.match('/offline.html'); });
  });
}
/* Assets: cache-first, refreshed in the background (no hashed filenames → keeps CSS/JS fresh on next visit) */
function cacheFirst(e, req) {
  return caches.match(req).then(function (hit) {
    var net = fetch(req).then(function (res) { return put(req, res); });
    if (hit) { e.waitUntil(net.catch(function () {})); return hit; }
    return net;
  });
}
