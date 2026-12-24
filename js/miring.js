// Kontrol miring HP. Tidak menyentuh gas, kopling, oper gigi, atau nitro: hasilnya hanya dua angka -1..1.
//   maju  : tepi atas HP didorong menjauh = badan pengendara condong ke depan
//   kanan : sisi kanan HP turun = geser ke kanan
const Miring = (() => {
  const RAD = 180/Math.PI, PENUH = 22; // derajat untuk nilai penuh
  let nyala = false, dengar = false, mentah = null, nol = null, mintaNol = true, terakhir = 0, mati = 4, arahLayar = null;
  const nilai = {maju:0, kanan:0}, jepit = (v,a,b) => Math.min(b, Math.max(a, v));
  const sudutLayar = () => (screen.orientation && typeof screen.orientation.angle === 'number' ? screen.orientation.angle : +window.orientation || 0);
  // ubah beta/gamma menjadi arah "atas" dalam sumbu layar, sehingga posisi tegak dan mendatar sama-sama benar
  function sudut(beta, gamma, layar) {
    const b = beta/RAD, g = gamma/RAD, t = layar/RAD, x = -Math.cos(b)*Math.sin(g), y = Math.sin(b), z = Math.cos(b)*Math.cos(g);
    const xs = x*Math.cos(t) - y*Math.sin(t), ys = x*Math.sin(t) + y*Math.cos(t);
    return {maju: Math.atan2(z, ys)*RAD, kanan: Math.asin(jepit(-xs, -1, 1))*RAD};
  }
  function terima(e) {
    if (e.beta === null || e.gamma === null || e.beta === undefined) return;
    const l = sudutLayar(); if (l !== arahLayar) { arahLayar = l; mintaNol = true; } // HP diputar: posisi nol diambil ulang
    mentah = sudut(e.beta, e.gamma, l); terakhir = performance.now(); if (mintaNol) { nol = {...mentah}; mintaNol = false; }
  }
  const beda = (a, b) => ((a-b+540)%360) - 180;
  // di dalam zona mati hasilnya nol, di luarnya naik halus dari nol sampai penuh
  function kurva(d) { const a = Math.abs(d); return a <= mati ? 0 : Math.sign(d)*Math.min(1, (a-mati)/(PENUH-mati)); }
  // panggil sekali per gambar. Pelunakan (lerp) tidak bergantung pada kecepatan layar
  function baca(dt) {
    const hidup = nyala && mentah && nol && performance.now()-terakhir < 500, k = 1 - Math.exp(-dt*11);
    nilai.maju += ((hidup ? kurva(beda(mentah.maju, nol.maju)) : 0) - nilai.maju)*k; nilai.kanan += ((hidup ? kurva(beda(mentah.kanan, nol.kanan)) : 0) - nilai.kanan)*k;
    return nilai;
  }
  const perluIzin = () => typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function';
  // HARUS dipanggil langsung dari sentuhan: iOS menolak permintaan izin di luar itu, jadi tidak ada await sebelum requestPermission
  function aktifkan() {
    if (typeof DeviceOrientationEvent === 'undefined') return Promise.resolve('tidak-ada');
    const izin = perluIzin() ? DeviceOrientationEvent.requestPermission() : Promise.resolve('granted');
    return Promise.resolve(izin).then(h => {
      if (h !== 'granted') return 'ditolak';
      if (!dengar) { addEventListener('deviceorientation', terima); dengar = true; } mintaNol = true; const mulai = performance.now();
      return new Promise(selesai => { const cek = () => terakhir >= mulai ? (nyala = true, selesai('aktif')) : performance.now()-mulai > 1200 ? (matikan(), selesai('tanpa-sensor')) : setTimeout(cek, 60); cek(); });
    }).catch(() => 'diblokir');
  }
  function matikan() { nyala = false; if (dengar) { removeEventListener('deviceorientation', terima); dengar = false; } nilai.maju = nilai.kanan = 0; }
  return {aktifkan, matikan, baca, perluIzin, sudut, kurva, kalibrasi() { mintaNol = true; nilai.maju = nilai.kanan = 0; }, get nyala() { return nyala; }, get zonaMati() { return mati; }, set zonaMati(v) { mati = jepit(+v || 4, 3, 5); }, nilai};
})();
