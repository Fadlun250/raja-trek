// Menyimpan seluruh game supaya bisa dimainkan tanpa internet.
// Ganti VERSI setiap mengubah isi www/, supaya HP mengambil berkas yang baru.
const VERSI = 'rtm-c625e3bbbc';
const BERKAS = [
  "./",
  "css/font.css",
  "css/gaya.css",
  "css/wadah.css",
  "font/barlow-500.woff2",
  "font/barlow-700.woff2",
  "font/bc-700.woff2",
  "font/bc-700i.woff2",
  "font/bc-800i.woff2",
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
  "js/derau.js",
  "js/efek.js",
  "js/eksplor.js",
  "js/gahar3d.js",
  "js/gambar.js",
  "js/game.js",
  "js/gerak.js",
  "js/inti.js",
  "js/matik3d.js",
  "js/miring.js",
  "js/model3d.js",
  "js/motor.js",
  "js/motor3d.js",
  "js/rangka3d.js",
  "js/rebah3d.js",
  "js/tajam3d.js",
  "js/tiga.js",
  "js/wadah.js",
  "lib/GLTFLoader.js",
  "lib/three.min.js",
  "manifest.webmanifest"
];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSI).then(c => c.addAll(BERKAS.map(b => new Request(b, {cache: 'reload'})))).then(() => self.skipWaiting())));
// Model 3D dari ./models/ tidak ikut diunduh di awal karena ukurannya bisa besar. Tiap .glb disimpan saat pertama kali dipakai,
// di gudang terpisah yang tidak ikut terhapus ketika VERSI berganti.
const GUDANG_MODEL = 'rtm-model-1';
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('rtm-') && n !== VERSI && n !== GUDANG_MODEL).map(n => caches.delete(n)))).then(() => self.clients.claim())));
async function model(e) {
  const c = await caches.open(GUDANG_MODEL), url = e.request.url.split('?')[0], lama = await c.match(url);
  // periksa versi baru ke server. Berkas yang tidak berubah hanya dijawab 304 lewat cache HTTP
  const segar = fetch(url, {cache: 'no-cache'}).then(async r => { if (r.ok) await c.put(url, r.clone()); else if (r.status === 404 || r.status === 410) await c.delete(url); return r; });
  if (!lama) return segar;
  e.waitUntil(segar.catch(() => {})); return lama; // langsung pakai simpanan; pembaruan terasa saat game dibuka lagi
}
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (/\/models\/[^/]+\.glb$/i.test(u.pathname)) { e.respondWith(model(e)); return; }
  e.respondWith(caches.open(VERSI).then(c => c.match(e.request, {ignoreSearch: true})).then(r => r || fetch(e.request)));
});
