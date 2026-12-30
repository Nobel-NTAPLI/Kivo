// Garde la page et ses fichiers sur le téléphone : KIVO s'ouvre vite, même avec une mauvaise connexion.
const CACHE = "kivo-v4";

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(["/", "/magasin/soleya", "/magasin/ndolele", "/magasin/kamoa"])).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((noms) => Promise.all(noms.filter((n) => n.startsWith("kivo-") && n !== CACHE).map((n) => caches.delete(n))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (e) => {
  const { request } = e;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== location.origin) return;

  const garder = (rep) => {
    if (rep.ok) {
      const copie = rep.clone();
      e.waitUntil(caches.open(CACHE).then((c) => c.put(request, copie)));
    }
    return rep;
  };

  if (request.mode === "navigate") {
    // Réseau d'abord, copie enregistrée si la connexion manque.
    e.respondWith(fetch(request).then(garder).catch(async () => (await caches.match(request)) || caches.match("/")));
  } else if (url.pathname.startsWith("/_next/static/")) {
    // Ces fichiers changent de nom à chaque version : la copie suffit.
    e.respondWith(caches.match(request).then((copie) => copie || fetch(request).then(garder)));
  } else if (/\.(webp|png)$/.test(url.pathname)) {
    // Images : la copie tout de suite, puis une mise à jour en arrière-plan.
    const reseau = fetch(request).then(garder);
    e.waitUntil(reseau.catch(() => {}));
    e.respondWith(caches.match(request).then((copie) => copie || reseau));
  }
});
