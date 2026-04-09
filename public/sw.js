// Basic service worker placeholder. Customize caching as needed.
self.addEventListener('install', event => {
  self.skipWaiting();
  console.log('SW installed');
});

self.addEventListener('activate', event => {
  clients.claim();
  console.log('SW activated');
});

self.addEventListener('fetch', event => {
  // Default: network-first for dynamic resources; add caching rules as required.
});
