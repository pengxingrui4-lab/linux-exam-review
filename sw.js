const CACHE_NAME = "tri-subject-review-ios-v12";
const PRECACHE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./css/styles.css",
  "./data/subject_network.js",
  "./data/subject_crypto.js",
  "./data/subject_web.js",
  "./data/questions.js",
  "./js/grader.js",
  "./js/qrcode-svg.js",
  "./js/app.js",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/q19-route-table.png",
  "./icons/q429-topology.png",
  "./icons/q430-topology.png",
  "./icons/q431-topology.png",
  "./icons/q432-topology.png",
  "./icons/q433-topology.png",
  "./fonts/MaShanZheng-Regular.ttf"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.pathname.endsWith("/api/server-info")) return;

  // Network-first for HTML/JS/CSS when online so hot updates take effect immediately; seamless fallback to cache when offline/PC powered off!
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200 && url.origin === self.location.origin) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, clone));
        }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }))
  );
});
