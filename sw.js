// Opens the reader page without internet. It only ever keeps the page itself, never a narrative.
const KEEP = 'qnarra-reader';
const PAGE = './index.html';
const fresh = async () => {
  const r = await fetch(PAGE, { cache: 'no-cache' });
  if (r.ok) await (await caches.open(KEEP)).put(PAGE, r.clone());
  return r;
};
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(fresh()); });
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  if (e.request.mode !== 'navigate') return;
  // The kept copy opens at once, and a newer one is picked up for the next visit.
  const newer = fresh().catch(() => null);
  e.waitUntil(newer);
  e.respondWith(caches.open(KEEP).then((c) => c.match(PAGE)).then(async (kept) => kept || (await newer) || Response.error()));
});
