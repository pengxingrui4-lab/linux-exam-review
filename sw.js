const CACHE_NAME = "dual-profile-pxr-myq-v31";
const PRECACHE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./css/styles.css?v=31",
  "./data/subject_cet4.js?v=31",
  "./data/cet4_spoken.js?v=31",
  "./data/subject_ncre3.js?v=31",
  "./data/ncre3_lab.js?v=31",
  "./data/subject_myq_inorg.js?v=31",
  "./data/questions.js?v=31",
  "./js/grader.js?v=31",
  "./js/qrcode-svg.js?v=31",
  "./js/app.js?v=31",
  "./js/myq_app.js?v=31",
  "./assets/myq/q3_screw_conveyor.jpg",
  "./assets/myq/q4_cone_crusher.jpg",
  "./assets/myq/q13_impact_crusher.jpg",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./fonts/MaShanZheng-Regular.ttf"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.all(
        PRECACHE_ASSETS.map((url) =>
          fetch(new Request(url, { cache: "reload" })).then((res) => {
            if (res && res.ok) return cache.put(url, res);
          })
        )
      )
    ).then(() => self.skipWaiting())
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

  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200 && url.origin === self.location.origin) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, clone));
        }
        return res;
      })
      .catch(() => caches.match(req) || caches.match(req, { ignoreSearch: true }))
  );
});
