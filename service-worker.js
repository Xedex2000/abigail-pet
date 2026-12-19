
const CACHE_NAME = "abigail-v1";

const FILES_TO_CACHE = [
  "./",
  "./index.html",
  "./manifest.json",
  "./images/abigail tamagochi neutral.png",
  "./images/abigail tamagochi eating.png",
  "./images/abigail tamagochi happy.png",
  "./images/abigail tamagochi playing.png",
  "./images/abigail tamagochi sleeping.png",
  "./images/abigail tamagochi sad.png",
  "./images/background-day.png",
  "./images/background-night.png",
  "./images/background-rain.png",
  "./images/icon-192.png",
  "./images/icon-512.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(FILES_TO_CACHE))
  );
});

self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(cached => {
      return cached || fetch(event.request);
    })
  );
});
