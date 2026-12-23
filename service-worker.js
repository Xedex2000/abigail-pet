const CACHE_NAME = "abigail-v2";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./images/background-day.png",
  "./images/background-night.png",
  "./images/background-rain.png",
  "./images/abigail-neutral.png",
  "./images/abigail-eating-apple.png",
  "./images/abigail-eating-burger.png",
  "./images/abigail-eating-chicken.png",
  "./images/abigail-drinking-energy.png",
  "./images/abigail-happy.png",
  "./images/abigail-playing.png",
  "./images/abigail-sleeping.png",
  "./images/abigail-sad.png",
  "./images/abigail-homeoffice.png"
  "./images/abigail-walk.png",
  "./images/walk-meadow.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;

      return fetch(event.request)
        .then((response) => {
          const url = new URL(event.request.url);
          if (response.ok && url.origin === self.location.origin) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => caches.match("./index.html"));
    })
  );
});
