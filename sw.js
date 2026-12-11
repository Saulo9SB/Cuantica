// Service worker de QuantumLab ES: hace que el curso funcione sin conexión e instalable como app.
// Estrategia "stale-while-revalidate": responde al instante desde la caché y actualiza en segundo plano,
// así cada publicación nueva en GitHub Pages llega en la siguiente visita.
// Si agregas o renombras archivos, actualiza ASSETS y sube la versión de CACHE.
const CACHE = 'qlab-v7';
const ASSETS = [
  "./",
  "index.html",
  "icon.svg",
  "manifest.webmanifest",
  "css/styles.css",
  "js/app.js",
  "js/aprendizaje.js",
  "js/content/ayuda.js",
  "js/content/ciber-niveles.js",
  "js/content/compuertas.js",
  "js/content/ejercicios-check.js",
  "js/content/ejercicios.js",
  "js/content/explorar.js",
  "js/content/extras.js",
  "js/content/glosario.js",
  "js/content/modulos-1.js",
  "js/content/modulos-2.js",
  "js/content/modulos-3.js",
  "js/content/modulos-4.js",
  "js/content/nivel.js",
  "js/content/novedades.js",
  "js/content/plan-matematicas.js",
  "js/content/postcuantica.js",
  "js/content/resumenes.js",
  "js/content/ruta.js",
  "js/content/retos.js",
  "js/content/tests.js",
  "js/labs/bb84.js",
  "js/labs/bloch.js",
  "js/labs/chsh.js",
  "js/labs/compositor.js",
  "js/labs/cripto.js",
  "js/labs/grover.js",
  "js/labs/qasm.js",
  "js/labs/teleport.js",
  "js/pages-aprendizaje.js",
  "js/pages-explorar.js",
  "js/pages-manual.js",
  "js/pages-matematicas.js",
  "js/pages-novedades.js",
  "js/pages-ruta.js",
  "js/pages-postcuantica.js",
  "js/pages.js",
  "js/quantum.js",
  "js/ui.js"
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith('qlab-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async (cache) => {
    const cached = await cache.match(req, { ignoreSearch: true });
    const network = fetch(req).then((res) => {
      if (res && res.ok) cache.put(req, res.clone());
      return res;
    }).catch(() => cached || (req.mode === 'navigate' ? cache.match('index.html') : Response.error()));
    if (cached) { e.waitUntil(network); return cached; }
    return network;
  }));
});
