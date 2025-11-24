const CACHE_NAME = 'app-cache-v1';
const PRECACHE_URLS = [ '/', '/index.html', '/offline.html'
]; self.addEventListener('install', event => { event.waitUntil( caches.open(CACHE_NAME).then(cache => cache.addAll(PRECACHE_URLS)) ); self.skipWaiting();
}); self.addEventListener('activate', event => { event.waitUntil(self.clients.claim());
}); self.addEventListener('fetch', event => { if (event.request.method !== 'GET') return; event.respondWith( caches.match(event.request).then(cached => { if (cached) return cached; return fetch(event.request).then(response => { if (!response || response.status !== 200 || response.type !== 'basic') return response; const clone = response.clone(); caches.open(CACHE_NAME).then(cache => { cache.put(event.request, clone); }); return response; }).catch(() => { if (event.request.mode === 'navigate') { return caches.match('/offline.html'); } }); }) );
});