// Menyimpan seluruh game supaya bisa dimainkan tanpa internet.
// Ganti VERSI setiap mengubah isi www/, supaya HP mengambil berkas yang baru.
const VERSI = 'rtm-8882542771';
const BERKAS = [
  "./",
  "css/font.css",
  "css/gaya.css",
  "css/wadah.css",
  "font/barlow-500.woff2",
  "font/barlow-700.woff2",
  "font/changa-one.woff2",
  "gambar/trek-basah.jpg",
  "gambar/trek-kampung.jpg",
  "gambar/trek-kota.jpg",
  "gambar/trek-pantai.jpg",
  "gambar/trek-sirkuit.jpg",
  "ikon/ikon-180.png",
  "ikon/ikon-192.png",
  "ikon/ikon-512.png",
  "ikon/ikon-maskable-512.png",
  "index.html",
  "js/gambar.js",
  "js/game.js",
  "js/inti.js",
  "js/matik3d.js",
  "js/miring.js",
  "js/motor.js",
  "js/motor3d.js",
  "js/rangka3d.js",
  "js/tiga.js",
  "js/wadah.js",
  "lib/three.min.js",
  "manifest.webmanifest"
];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSI).then(c => c.addAll(BERKAS.map(b => new Request(b, {cache: 'reload'})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('rtm-') && n !== VERSI).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSI).then(c => c.match(e.request, {ignoreSearch: true})).then(r => r || fetch(e.request)));
});
