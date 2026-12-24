/**
 * ============================================================
 * SERVICE WORKER - FarmaStock (PWA)
 * ============================================================
 * Estrategia honesta para arquitectura Next + GAS:
 *  - Shell (HTML/JS/CSS de la app): Cache First → abre offline.
 *  - Datos de GAS (script.google.com): NO se cachean aquí
 *    (cross-origin). La app offline muestra la última shell;
 *    los datos frescos requieren red.
 *  - Navegaciones: Network First con fallback a cache.
 */
const CACHE_NAME = "farmastock-shell-v1";
const PRECACHE = ["/", "/logo.png", "/icon-192.png", "/icon-512.png"];

// Instalar: precargar shell base
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE)).then(() => self.skipWaiting())
  );
});

// Activar: limpiar versiones anteriores
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// Fetch
self.addEventListener("fetch", (event) => {
  const req = event.request;
  const url = new URL(req.url);

  // 1) Ignorar cross-origin (GAS, Google, etc.) → deja que el navegador maneje.
  if (url.origin !== self.location.origin) return;

  // 2) Navegaciones (HTML): Network First con fallback a cache (offline shell).
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, clone));
          return res;
        })
        .catch(() => caches.match(req).then((r) => r || caches.match("/")))
    );
    return;
  }

  // 3) Mismos origen (JS/CSS/imagen): Cache First con revalidación.
  event.respondWith(
    caches.match(req).then((cached) => {
      const network = fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, clone));
          }
          return res;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});