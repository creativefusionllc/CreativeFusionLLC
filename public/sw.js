const CACHE_NAME = "creative-fusion-v1"
const urlsToCache = ["/", "/client/dashboard", "/client/bookings", "/client/wallet", "/login", "/manifest.json"]

// Install event
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => {
        console.log("Opened cache")
        return cache.addAll(urlsToCache)
      })
      .catch((err) => {
        console.log("Cache install failed:", err)
      }),
  )
  self.skipWaiting()
})

// Activate event
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log("Deleting old cache:", cacheName)
            return caches.delete(cacheName)
          }
        }),
      )
    }),
  )
  self.clients.claim()
})

// Fetch event - Network first, fallback to cache
self.addEventListener("fetch", (event) => {
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        // Clone the response
        const responseClone = response.clone()

        // Cache the fetched response
        caches.open(CACHE_NAME).then((cache) => {
          if (event.request.method === "GET") {
            cache.put(event.request, responseClone)
          }
        })

        return response
      })
      .catch(() => {
        return caches.match(event.request)
      }),
  )
})

// Push notification event
self.addEventListener("push", (event) => {
  const options = {
    body: event.data ? event.data.text() : "New notification from Creative Fusion",
    icon: "/icons/icon-192x192.jpg",
    badge: "/icons/icon-72x72.png",
    vibrate: [100, 50, 100],
    data: {
      dateOfArrival: Date.now(),
      primaryKey: 1,
    },
    actions: [
      { action: "explore", title: "View Details", icon: "/icons/checkmark.png" },
      { action: "close", title: "Close", icon: "/icons/xmark.png" },
    ],
  }

  event.waitUntil(self.registration.showNotification("Creative Fusion", options))
})

// Notification click event
self.addEventListener("notificationclick", (event) => {
  event.notification.close()

  if (event.action === "explore") {
    event.waitUntil(clients.openWindow("/client/dashboard"))
  } else if (event.action === "close") {
    // Just close
  } else {
    event.waitUntil(clients.openWindow("/client/dashboard"))
  }
})

// Background sync for offline actions
self.addEventListener("sync", (event) => {
  if (event.tag === "sync-bookings") {
    event.waitUntil(syncBookings())
  }
})

async function syncBookings() {
  // Implement offline booking sync when back online
  console.log("Syncing offline bookings...")
}
