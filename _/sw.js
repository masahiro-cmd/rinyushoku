// 献立アプリ Service Worker — オフライン対応
const CACHE = "kondate-v6";
const APP_SHELL = [
  "./",
  "./index.html",
  "./styles.css?v=2",
  "./app.jsx?v=2",
  "./manifest.webmanifest",
  "./icon.svg",
  "./splash.svg",
  "./data/meals.js?v=7",
  "./data/meals_by_month.js?v=1",
  "./data/patterns.js?v=3",
  "https://unpkg.com/react@18.3.1/umd/react.development.js",
  "https://unpkg.com/react-dom@18.3.1/umd/react-dom.development.js",
  "https://unpkg.com/@babel/standalone@7.29.0/babel.min.js",
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) =>
      // Use addAll with individual Request objects so a single failure doesn't kill install
      Promise.all(
        APP_SHELL.map((u) =>
          c.add(new Request(u, { mode: "no-cors" })).catch(() => null)
        )
      )
    )
  );
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;

  // Stale-while-revalidate for everything
  e.respondWith(
    caches.match(req).then((cached) => {
      const net = fetch(req)
        .then((res) => {
          // Only cache successful responses (incl. opaque for cross-origin CDN/fonts)
          if (res && (res.ok || res.type === "opaque")) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => cached);
      return cached || net;
    })
  );
});
