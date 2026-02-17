const CACHE_NAME = 'goldenboy-v3';
const ASSETS = [
    './',
    './index.html',
    './xlsx.full.min.js',
    './manifest.json',
    './icon-192.png',
    './icon-512.png',
    './apple-touch-icon.png',
    './assets/fonts.css',
    './assets/fonts/6xKtdSZaM9iE8KbpRA_hJFQNcOM.woff2',
    './assets/fonts/6xKtdSZaM9iE8KbpRA_hJVQNcOM.woff2',
    './assets/fonts/6xKtdSZaM9iE8KbpRA_hK1QN.woff2',
    './assets/fonts/wXKrE3kTposypRyd51bcANwr.woff2',
    './assets/fonts/wXKrE3kTposypRyd51fcANwr.woff2',
    './assets/fonts/wXKrE3kTposypRyd51jcAA.woff2',
    './assets/fonts/wXKrE3kTposypRyd51ncANwr.woff2',
    './assets/fonts/yMJRMIlzdpvBhQQL_Qq7dy0.woff2'
];

// Install: cache all assets immediately
self.addEventListener('install', (e) => {
    self.skipWaiting();
    e.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
    );
});

// Activate: delete old caches, claim all clients immediately
self.addEventListener('activate', (e) => {
    e.waitUntil(
        caches.keys().then((keys) =>
            Promise.all(
                keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
            )
        ).then(() => self.clients.claim())
    );
});

// Fetch: CACHE-FIRST strategy — always serve from cache, fall back to network
self.addEventListener('fetch', (e) => {
    e.respondWith(
        caches.match(e.request).then((cached) => {
            if (cached) return cached;
            return fetch(e.request).then((response) => {
                // Cache any new successful requests for future offline use
                if (response && response.status === 200 && response.type === 'basic') {
                    const clone = response.clone();
                    caches.open(CACHE_NAME).then((cache) => cache.put(e.request, clone));
                }
                return response;
            }).catch(() => {
                // If both cache and network fail, return the cached index page
                // (for navigation requests, this lets the app still open)
                if (e.request.mode === 'navigate') {
                    return caches.match('./index.html');
                }
            });
        })
    );
});
