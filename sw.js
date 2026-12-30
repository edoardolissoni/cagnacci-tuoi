// Tiene una copia dell'app sul telefono. Non vede né salva nulla della partita.
const CACHE = 'cagnacci-83bacc698d';
const FILES = ["./","app.webmanifest","icona-180.png","icona-512.png","assets/index-DfRrPxAn.js","assets/drag-measure-Dh9UnSzL.js","assets/layout-fetched-CRpNWwHx.js","assets/measure-CoTPctc2.js","assets/rolldown-runtime-Dl_DZoUm.js","assets/archivo-black-latin-400-normal-7QwfisbE.woff2","assets/index-CZ6E1dMm.css","assets/lilita-one-latin-400-normal-DJTEF1DC.woff2","assets/nunito-latin-600-normal-CR9XP-76.woff2","assets/nunito-latin-800-normal-LYciruku.woff2"];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) =>
  e.waitUntil(
    caches
      .keys()
      .then((all) => Promise.all(all.filter((k) => k.startsWith('cagnacci-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  ),
);
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  // La pagina si prende dalla rete quando c'è, così gli aggiornamenti arrivano subito; il resto dalla copia.
  if (e.request.mode === 'navigate') e.respondWith(fetch(e.request).catch(() => caches.match('./')));
  else e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((hit) => hit ?? fetch(e.request)));
});
