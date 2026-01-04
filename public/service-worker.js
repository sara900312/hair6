const CACHE_NAME = "clinic-app-v1";
const RUNTIME_CACHE = "clinic-runtime";

const STATIC_ASSETS = [
  "/",
  "/index.html",
  "/manifest.json",
  "/favicon.ico",
];

// Install event - cache static assets
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => {
        console.log("Caching static assets");
        return cache.addAll(STATIC_ASSETS);
      })
      .then(() => self.skipWaiting())
  );
});

// Activate event - clean up old caches
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            if (cacheName !== CACHE_NAME && cacheName !== RUNTIME_CACHE) {
              console.log("Deleting old cache:", cacheName);
              return caches.delete(cacheName);
            }
          })
        );
      })
      .then(() => self.clients.claim())
  );
});

// Fetch event - implement offline-first strategy with fallback
self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip cross-origin requests
  if (url.origin !== location.origin) {
    return;
  }

  // Strategy: Network first, fall back to cache for navigation and documents
  if (request.method === "GET") {
    if (
      request.mode === "navigate" ||
      request.headers.get("accept").includes("text/html")
    ) {
      event.respondWith(
        fetch(request)
          .then((response) => {
            if (response.ok) {
              const cache = caches.open(CACHE_NAME);
              cache.then((c) => c.put(request, response.clone()));
            }
            return response;
          })
          .catch(() => {
            return caches.match(request).then((response) => {
              return response || caches.match("/index.html");
            });
          })
      );
    } else {
      // For other assets (CSS, JS, images), use cache-first strategy
      event.respondWith(
        caches
          .match(request)
          .then((response) => {
            if (response) {
              // Refresh cache in background
              fetch(request).then((networkResponse) => {
                if (networkResponse && networkResponse.ok) {
                  caches.open(RUNTIME_CACHE).then((cache) => {
                    cache.put(request, networkResponse);
                  });
                }
              });
              return response;
            }

            return fetch(request)
              .then((networkResponse) => {
                if (!networkResponse || networkResponse.status !== 200) {
                  return networkResponse;
                }

                const responseToCache = networkResponse.clone();
                caches
                  .open(RUNTIME_CACHE)
                  .then((cache) => {
                    cache.put(request, responseToCache);
                  });

                return networkResponse;
              })
              .catch(() => {
                // Return offline page or cached response
                return caches.match(request);
              });
          })
      );
    }
  }
});

// Background sync for offline data
self.addEventListener("sync", (event) => {
  if (event.tag === "sync-data") {
    event.waitUntil(
      // Implement your data sync logic here
      Promise.resolve()
    );
  }
});

// Handle messages from clients
self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});
