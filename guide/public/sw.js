/* Keeps a copy of the guide on the phone, so it opens with no signal.

   The guide is one self-contained page, so one saved copy is the whole thing.
   Online, the page always comes from the network and the saved copy is
   refreshed. Offline, or when the network takes too long, the saved copy is
   used instead. Nothing else is touched: the portal, the visit counter and
   every other address go straight to the network as before. */
var CACHE = "sn-guide-v1";
var PAGE = "/";
var SLOW_MS = 4000;

self.addEventListener("install", function (e) {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return c.add(new Request(PAGE, { cache: "reload" }));
  }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; })
                           .map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET" || req.mode !== "navigate") return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname !== "/" && url.pathname !== "/index.html") return;

  e.respondWith(caches.open(CACHE).then(function (cache) {
    return cache.match(PAGE).then(function (saved) {
      var fresh = fetch(req).then(function (res) {
        if (res && res.ok) cache.put(PAGE, res.clone());
        return res;
      });
      if (!saved) return fresh;
      var slow = new Promise(function (resolve) {
        setTimeout(function () { resolve(saved); }, SLOW_MS);
      });
      return Promise.race([fresh.catch(function () { return saved; }), slow]);
    });
  }));
});
