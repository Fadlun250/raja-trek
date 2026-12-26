// Model motor dari luar: ./models/<motor_id>.glb. Kalau berkasnya tidak ada, rusak, atau gagal dimuat, motor memakai bentuk prosedural.
// Hasil buat() punya kontrak userData yang sama dengan matik3d.js dan rangka3d.js, jadi kamera, fisika, dan simpanan tidak perlu tahu bedanya.
const Model3D = (() => {
  const FOLDER = './models/', GUDANG = 'rtm-model-1', TEKSTUR_MAKS = 1024, SIMPAN_NGANGGUR = 1;
  const WAJIB = ['bodyShell','frontMask','deckOrSpine','seat','frontWheel','rearWheel','swingarmOrCvtCase','exhaust'], OPSIONAL = ['frontFork','rearShock'];
  // nama dicocokkan tanpa membedakan huruf besar, spasi, garis, titik, dan nomor urut: "Front_Wheel.001" = frontWheel
  const rapikan = s => (s || '').toLowerCase().replace(/[^a-z0-9]/g, '').replace(/\d+$/, '');
  const NAMA = new Map(); for (const n of [...WAJIB, ...OPSIONAL]) NAMA.set(rapikan(n), n);
  for (const [n, L] of Object.entries({frontWheel:['wheelfront','wheelf','rodadepan'], rearWheel:['wheelrear','wheelr','backwheel','wheelback','rodabelakang'], swingarmOrCvtCase:['swingarm','cvtcase','cvt'], exhaust:['muffler','knalpot'], deckOrSpine:['deck','spine'], bodyShell:['body','bodi'], seat:['jok'], frontFork:['fork','forks'], rearShock:['shock','shocks']})) for (const x of L) NAMA.set(x, n);
  const sudah = new Set(), catat = (id, t) => { if (sudah.has(id+t)) return; sudah.add(id+t); console.warn(`[model ${id}] ${t}`); }; // tiap pesan cukup sekali
  const data = new Map(); // id -> {st:'muat'|'siap'|'tiada', T, pakai, kapan}
  let jam = 0, pustaka = null, kabar = () => {};

  // ---------- mengambil berkas ----------
  // motor lama boleh memakai nama ID panjang dari dokumen acuan (gembul_125.glb) atau ID di simpanan (gembul.glb)
  const calon = id => [...Object.keys(ALIAS).filter(k => ALIAS[k] === id), id];
  async function ambil(id) {
    for (const n of calon(id)) {
      const url = FOLDER + n + '.glb', r = await fetch(url); if (!r.ok) { if (r.status === 404 || r.status === 410) continue; throw new Error('HTTP ' + r.status); }
      const salinan = r.clone(), b = await r.arrayBuffer();
      if (b.byteLength < 20 || new DataView(b).getUint32(0, true) !== 0x46546C67) { catat(id, `${n}.glb bukan berkas GLB, dilewati`); continue; }
      // pada kunjungan pertama service worker belum memegang halaman, jadi simpan sendiri untuk main tanpa internet
      if (window.Wadah && !Wadah.asli && typeof caches !== 'undefined') caches.open(GUDANG).then(c => c.put(url, salinan)).catch(() => {});
      return b;
    }
    return null;
  }
  const muatPustaka = () => pustaka || (pustaka = new Promise((ok, gagal) => { if (window.GLTFLoader) return ok(); const e = document.createElement('script'); e.src = window.Wadah ? 'lib/GLTFLoader.js' : 'GLTFLoader.js'; e.onload = ok; e.onerror = () => { pustaka = null; e.remove(); gagal(new Error('GLTFLoader gagal dimuat')); }; document.head.append(e); }));
  const urai = b => new Promise((ok, gagal) => { try { new GLTFLoader().parse(b, FOLDER, ok, gagal); } catch (e) { gagal(e); } });

  function minta(id) {
    if (data.has(id)) return; const D = {st:'muat', T:null, pakai:0, kapan:++jam}; data.set(id, D);
    (async () => {
      const b = await ambil(id); if (!b) { D.st = 'tiada'; return; }
      await muatPustaka(); const g = await urai(b);
      try { D.T = olah(id, g); } finally { buangAsal(g, D.T); }
      D.st = 'siap'; kabar(id);
    })().catch(e => { D.st = 'tiada'; if (navigator.onLine === false) D.ulang = true; else catat(id, `tidak bisa dipakai, kembali ke bentuk bawaan: ${e && e.message || e}`); });
  }
  addEventListener('online', () => { for (const [k, D] of data) if (D.ulang) data.delete(k); });

  // ---------- menyiapkan cetakan ----------
  // salin atribut ke Float32 (berkas bisa memakai angka bulat terkuantisasi), terapkan matriks, dan betulkan arah segitiga bila dicerminkan
  function bakar(m, M) {
    const a = m.geometry, n = a.attributes.position.count, o = new THREE.BufferGeometry();
    for (const [k, s] of [['position',3],['normal',3],['uv',2],['uv1',2],['color',3]]) { const q = a.attributes[k]; if (!q) continue; const A = new Float32Array(n*s); for (let i = 0; i < n; i++) { A[i*s] = q.getX(i); A[i*s+1] = q.getY(i); if (s > 2) A[i*s+2] = q.getZ(i); } o.setAttribute(k, new THREE.BufferAttribute(A, s)); }
    const I = a.index ? Uint32Array.from({length:a.index.count}, (_, i) => a.index.getX(i)) : Uint32Array.from({length:n}, (_, i) => i);
    if (M.determinant() < 0) for (let i = 0; i + 2 < I.length; i += 3) { const t = I[i]; I[i] = I[i+1]; I[i+1] = t; }
    o.setIndex(new THREE.BufferAttribute(I, 1)); if (!o.attributes.normal) o.computeVertexNormals(); o.applyMatrix4(M); return o;
  }
  function satukan(L) { // geometri sebahan di satu sub-grup menjadi satu
    if (L.length === 1) return L[0]; const n = L.reduce((s, g) => s + g.attributes.position.count, 0), ni = L.reduce((s, g) => s + g.index.count, 0), o = new THREE.BufferGeometry();
    for (const [k, s] of [['position',3],['normal',3],['uv',2],['uv1',2],['color',3]]) { if (!L.some(g => g.attributes[k])) continue; const A = new Float32Array(n*s); if (k === 'color') A.fill(1); let i = 0; for (const g of L) { if (g.attributes[k]) A.set(g.attributes[k].array, i); i += g.attributes.position.count*s; } o.setAttribute(k, new THREE.BufferAttribute(A, s)); }
    const I = new Uint32Array(ni); let i = 0, d = 0; for (const g of L) { const q = g.index.array; for (let j = 0; j < q.length; j++) I[i++] = q[j] + d; d += g.attributes.position.count; } o.setIndex(new THREE.BufferAttribute(I, 1)); return o;
  }
  const PETA = ['map','normalMap','roughnessMap','metalnessMap','aoMap','emissiveMap','alphaMap','bumpMap','clearcoatMap','clearcoatNormalMap','clearcoatRoughnessMap','specularColorMap','specularIntensityMap','sheenColorMap','sheenRoughnessMap','transmissionMap','thicknessMap','iridescenceMap','iridescenceThicknessMap'];
  const kecilkan = new WeakSet();
  function ringankan(m) { // tekstur besar dan kaca transmisi paling cepat menghabiskan memori Safari
    for (const k of PETA) { const t = m[k]; if (!t || kecilkan.has(t)) continue; kecilkan.add(t); const g = t.image, w = g && g.width, h = g && g.height; t.anisotropy = 4; if (!w || Math.max(w, h) <= TEKSTUR_MAKS) continue;
      const s = TEKSTUR_MAKS/Math.max(w, h), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w*s)); c.height = Math.max(1, Math.round(h*s)); c.getContext('2d').drawImage(g, 0, 0, c.width, c.height); t.image = c; t.needsUpdate = true; if (g.close) g.close(); }
    if (m.transmission > 0) { m.transmission = 0; m.transmissionMap = m.thicknessMap = null; m.transparent = true; m.opacity = Math.min(m.opacity, .4); }
    return m;
  }
  // peran warna sebuah material: dari extras.peran, lalu dari namanya
  function peran(m) { const x = m.userData && (m.userData.peran || m.userData.role), s = String(x || m.name || '').toLowerCase(); if (/aksen|accent|secondary|stripe|garis/.test(s)) return 'aksen'; if (/velg|\brim|rim\b|_rim/.test(s)) return 'velg'; if (/jok|seat|leather/.test(s)) return 'jok'; if (/(^|[^a-z])cat([^a-z]|$)|paint|primary|bodycolor|body_color|livery/.test(s)) return 'cat'; return ''; }

  function kotakDari(L) { const b = new THREE.Box3(), v = new THREE.Vector3(); for (const {m, W} of L) { const p = m.geometry.attributes.position; for (let i = 0; i < p.count; i++) b.expandByPoint(v.fromBufferAttribute(p, i).applyMatrix4(W)); } return b; }

  function olah(id, gltf) {
    const akar = gltf.scene || (gltf.scenes && gltf.scenes[0]); if (!akar) throw new Error('tidak ada scene'); akar.updateMatrixWorld(true);
    const WB = wbDari(id), simpul = {}, bagian = {}, asing = []; // simpul: Object3D pertama untuk tiap nama
    akar.traverse(o => { const n = NAMA.get(rapikan(o.name)); if (n && !simpul[n]) simpul[n] = o; });
    let kulit = false;
    akar.traverse(o => { if (!o.isMesh || !o.geometry.attributes.position) return; if (o.isSkinnedMesh) kulit = true; let n = ''; for (let q = o; q; q = q.parent) { const k = NAMA.get(rapikan(q.name)); if (k) { n = k; break; } } if (!n) { asing.push(o.name || '(tanpa nama)'); n = 'bodyShell'; } (bagian[n] || (bagian[n] = [])).push({m:o, W:o.matrixWorld.clone()}); });
    if (!Object.keys(bagian).length) throw new Error('tidak ada mesh');
    const hilang = WAJIB.filter(n => !bagian[n]); if (hilang.length) catat(id, `node tidak ditemukan: ${hilang.join(', ')}. Bagian itu tidak ikut bergerak, sisanya tetap jalan`);
    if (asing.length) catat(id, `${asing.length} mesh di luar kontrak nama ikut ke bodyShell: ${asing.slice(0, 6).join(', ')}${asing.length > 6 ? ', ...' : ''}`);
    if (kulit) catat(id, 'mesh dengan tulang (skin) dipakai dalam pose diamnya');

    // ---- normalisasi: depan ke +X, as roda belakang di x = 0, wheelbase sesuai data motor, kedua ban tepat di Y = 0
    const N = new THREE.Matrix4(), kali = M => N.premultiply(M), T = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z), rd0 = jariRoda(id)/100, dp0 = id === 'lumpur' ? .34 : id === 'gahar_160' ? .255 : rd0; let r = rd0, rd = dp0;
    if (bagian.frontWheel && bagian.rearWheel) {
      const jari = (L, c, u) => { let q = 0; const v = new THREE.Vector3(); for (const {m, W} of L) { const p = m.geometry.attributes.position; for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(W).sub(c); q = Math.max(q, Math.hypot(v.x*u.x + v.z*u.z, v.y)); } } return q; };
      const a = kotakDari(bagian.rearWheel).getCenter(new THREE.Vector3()), b = kotakDari(bagian.frontWheel).getCenter(new THREE.Vector3()), d = b.clone().sub(a), datar = Math.hypot(d.x, d.z); if (!(datar > 1e-6) || Math.abs(d.y) > datar) throw new Error('posisi frontWheel dan rearWheel tidak masuk akal');
      const u = {x:d.x/datar, z:d.z/datar}, ra = jari(bagian.rearWheel, a, u), rb = jari(bagian.frontWheel, b, u), L = Math.hypot(datar, d.y), beda = rb - ra; if (!(ra > 0 && rb > 0) || Math.abs(beda) >= L) throw new Error('ukuran roda tidak masuk akal');
      const s = WB/Math.sqrt(L*L - beda*beda); r = ra*s; rd = rb*s;
      kali(T(-a.x, -a.y, -a.z)); kali(new THREE.Matrix4().makeRotationY(Math.atan2(u.z, u.x))); kali(new THREE.Matrix4().makeRotationZ(Math.asin(beda/L) - Math.atan2(d.y, datar))); kali(new THREE.Matrix4().makeScale(s, s, s)); // setelah ini as belakang = (0,0)
      if (r < .15 || r > .5 || rd < .15 || rd > .5) catat(id, `jari-jari roda ${(r*100).toFixed(0)}/${(rd*100).toFixed(0)} cm di luar kebiasaan, periksa isi node roda`);
    } else { // tanpa dua roda bernama: pakai kotak batas seluruh model
      const semua = kotakDari(Object.values(bagian).flat()), u = semua.getSize(new THREE.Vector3()), keZ = u.z > u.x, pj = keZ ? u.z : u.x, s = (WB + rd0 + dp0)/pj, c = semua.getCenter(new THREE.Vector3()); if (!(pj > 0)) throw new Error('model kosong');
      kali(T(-c.x, -semua.min.y, -c.z)); if (keZ) kali(new THREE.Matrix4().makeRotationY(Math.PI/2)); kali(new THREE.Matrix4().makeScale(s, s, s)); kali(T((WB + dp0 - rd0)/2, -rd0, 0)); // glTF menghadap +Z
      // satu roda bernama sudah cukup untuk skala dan letak yang benar: jari-jarinya disamakan dengan data motor
      const n = bagian.rearWheel ? 'rearWheel' : bagian.frontWheel ? 'frontWheel' : ''; if (n) { const b = kotakDari(bagian[n].map(({m, W}) => ({m, W:W.clone().premultiply(N)}))), q = (b.max.y-b.min.y)/2, R = n === 'rearWheel' ? rd0 : dp0, o = b.getCenter(new THREE.Vector3()); if (q > 0) { kali(T(-o.x, -o.y, -o.z)); kali(new THREE.Matrix4().makeScale(R/q, R/q, R/q)); kali(T(n === 'rearWheel' ? 0 : WB, R-rd0, 0)); } }
    }

    // ---- bakar tiap sub-grup di sekitar porosnya sendiri
    const O = {id, WB, r, rd, sub:{}, geo:[], bahan:new Set(), tekstur:new Set(), peran:new Map(), tri:0}, titik = new THREE.Vector3();
    for (const [n, L] of Object.entries(bagian)) {
      const W = L.map(({m, W}) => ({m, W:W.clone().premultiply(N)})), kb = kotakDari(W), c = kb.getCenter(new THREE.Vector3()); let p;
      if (n === 'frontWheel' || n === 'rearWheel') p = c.clone();
      else if (n === 'frontFork' || n === 'rearShock') p = new THREE.Vector3(n === 'frontFork' ? kb.min.x + (kb.max.x-kb.min.x)*.12 : c.x, kb.max.y, c.z);
      else { p = c.clone(); if (simpul[n]) { titik.setFromMatrixPosition(simpul[n].matrixWorld).applyMatrix4(N); if (kb.clone().expandByScalar(.05).containsPoint(titik)) p.copy(titik); } }
      const per = new Map(), I = T(-p.x, -p.y, -p.z);
      for (const {m, W:w} of W) { const M = w.clone().premultiply(I), g = bakar(m, M), B = Array.isArray(m.material) ? m.material : [m.material]; 
        if (B.length > 1 && m.geometry.groups.length) for (const q of m.geometry.groups) { const h = g.clone(); h.setIndex(new THREE.BufferAttribute(g.index.array.slice(q.start, q.start+q.count), 1)); const b = B[q.materialIndex] || B[0]; (per.get(b) || per.set(b, []).get(b)).push(h); }
        else (per.get(B[0]) || per.set(B[0], []).get(B[0])).push(g); }
      const mesh = []; for (const [b, G] of per) { const g = satukan(G); if (G.length > 1) G.forEach(q => q.dispose()); g.computeBoundingSphere(); O.tri += g.index.count/3; ringankan(b); if (g.attributes.color && !b.vertexColors) g.deleteAttribute('color'); O.bahan.add(b); for (const k of PETA) if (b[k]) O.tekstur.add(b[k]); O.geo.push(g); mesh.push({g, b}); }
      O.sub[n] = {p, kb, mesh};
    }
    // peran warna: nama material dulu. Kalau tidak ada yang bernama cat, pilih material polos terluas di bodyShell
    for (const b of O.bahan) { const q = peran(b); if (q) O.peran.set(b, q); }
    if (![...O.peran.values()].includes('cat')) { let luas = 0, pilih = null; for (const n of ['bodyShell','frontMask']) for (const {g, b} of O.sub[n] ? O.sub[n].mesh : []) if (!b.map && !b.transparent && b.color && !O.peran.has(b) && g.index.count > luas) { luas = g.index.count; pilih = b; } if (pilih) O.peran.set(pilih, 'cat'); else catat(id, 'tidak ada material cat. Beri nama "cat" atau "paint" supaya warna motor bisa diganti'); }
    akar.traverse(o => { if (o.userData && o.userData.buntut === 'game') O.buntutGame = true; }); // pelat, sein, dan lampu belakang diserahkan ke game supaya nomornya bisa diganti
    if (O.tri > 120000) catat(id, `${Math.round(O.tri/1000)} ribu segitiga, bisa berat di HP. Sasarannya di bawah 60 ribu`);
    if (O.sub.exhaust) O.ujung = ujungKnalpot(O.sub.exhaust); return O;
  }
  const wbDari = id => (Tajam3D.bisa(id) ? Tajam3D.wb : Gahar3D.bisa(id) ? Gahar3D.wb : Matik3D.bisa(id) ? (Matik3D.SLOT[id].wb || Matik3D.SILUET[Matik3D.SLOT[id].siluet].wb) : Rangka3D.MODEL[id].wb)/100;
  function ujungKnalpot({p, kb, mesh}) { const v = new THREE.Vector3(), c = new THREE.Vector3(); let n = 0; for (const {g} of mesh) { const q = g.attributes.position; for (let i = 0; i < q.count; i++) { v.fromBufferAttribute(q, i).add(p); if (v.x < kb.min.x + .02) { c.add(v); n++; } } } return c.divideScalar(n || 1); }
  // berkas asal tidak dipakai lagi sesudah dibakar. Material dan tekstur yang terpakai jangan ikut dibuang
  function buangAsal(g, O) { for (const s of g.scenes || [g.scene]) s && s.traverse(o => { if (!o.isMesh) return; o.geometry.dispose(); for (const b of [].concat(o.material)) if (!O || !O.bahan.has(b)) { for (const k of PETA) if (b[k] && !(O && O.tekstur.has(b[k]))) b[k].dispose(); b.dispose(); } }); }
  function buangCetakan(O) { O.geo.forEach(g => g.dispose()); O.bahan.forEach(b => b.dispose()); O.tekstur.forEach(t => { t.dispose(); if (t.image && t.image.close) t.image.close(); }); }

  // ban cacing: hanya karet di lingkar luar yang dirapatkan ke tengah. Hub, cakram, jari-jari, dan poros as tidak bergeser
  function rampingkan(O, n) { const S = O.sub[n]; if (S.ramping) return S.ramping; const R = n === 'rearWheel' ? O.r : O.rd; let w = 0; const tiap = f => { for (const {g} of S.mesh) f(g.attributes.position); }; tiap(p => { for (let i = 0; i < p.count; i++) if (Math.hypot(p.getX(i), p.getY(i)) > R*.86) w = Math.max(w, Math.abs(p.getZ(i))); });
    const k = w > 0 ? Math.min(1, .027/w) : 1; return S.ramping = S.mesh.map(({g, b}) => { const h = g.clone(), p = h.attributes.position; for (let i = 0; i < p.count; i++) { const t = Math.min(1, Math.max(0, (Math.hypot(p.getX(i), p.getY(i))/R - .66)/.12)); p.setZ(i, p.getZ(i)*(1 - (1-k)*t)); } h.computeVertexNormals(); h.computeBoundingSphere(); O.geo.push(h); return {g:h, b}; }); }

  // ---------- modifikasi pada model luar ----------
  // Bagian yang diubah di menu Tampilan diambil dari bentuk buatan game, sisanya tetap dari .glb. Hasil: daftar node yang diganti
  function diganti(g, O) {
    const x = copot(g), b = k => !g[k] || g[k] === 'bawaan', livery = g.livery && g.livery !== 'polos', remLain = rem(g).jenis !== remPabrik(g.jenis), rodaUmum = !b('warnaLis') || !b('warnaTromol') || remLain || (O.buntutGame && g.ban === 'cacing'), G = new Set(), kalau = (n, s) => { if (s) G.add(n); };
    kalau('bodyShell', x.belakang || livery); kalau('frontMask', x.depan || x.kaca || livery); kalau('deckOrSpine', x.apa || !b('warnaRangka')); kalau('seat', x.behel);
    kalau('frontWheel', velgD(g) !== 'pabrik' || warnaVelgD(g) !== g.warnaVelg || rodaUmum || (g.piringan && g.piringan !== 'bulat')); kalau('rearWheel', velgB(g) !== 'pabrik' || warnaVelgB(g) !== g.warnaVelg || rodaUmum || (rem(g).cakramB && g.piringan && g.piringan !== 'bulat'));
    kalau('frontFork', x.apa || x.spatborD || x.batok || spion(g) !== 'standar' || g.setang === 'jepit' || (g.garpuD && g.garpuD !== 'pabrik') || !b('warnaGarpu') || !b('warnaGrip') || !b('warnaTuas') || !b('warnaKaliper') || !b('warnaRangka'));
    kalau('rearShock', (g.shockB && g.shockB !== 'pabrik') || !!g.warnaShock); kalau('swingarmOrCvtCase', x.spatborB || remLain || !b('warnaMesin') || (rem(g).cakramB && !b('warnaKaliper'))); kalau('exhaust', (g.knalpot || 0) > 1 || !b('warnaKnalpot'));
    if (O.buntutGame) G.add('buntut'); return G;
  }
  const IKUT = {bodyShell:[], frontFork:['kemudi'], swingarmOrCvtCase:['mesin'], buntut:['buntut']}; // sub-grup tambahan milik bentuk game yang ikut dengan tiap node

  // ---------- merakit satu motor ----------
  function buat(g, opsi = {}) {
    const id = g.jenis, D = data.get(id), O = D.T, {pengendara, semburan, jadiHantu, batang, gabung} = Motor3D.alat, {WB, r, rd} = O, K = RANGKA[id];
    const cp = g.ceper === 'ya' ? .05 : 0, kk = {mount:0, tinggi:0, keras:5, ...g.kaki}, mt = kk.mount/100, LP = WB + mt, miring = kk.tinggi/100/LP, cacing = g.ban === 'cacing', buang = [];
    const luar = new THREE.Group(), poros = new THREE.Group(), engsel = new THREE.Group(), badan = new THREE.Group(); luar.add(poros); poros.position.y = r; poros.add(engsel); engsel.position.set(LP, rd-r, 0); engsel.rotation.z = -miring; engsel.add(badan); badan.position.set(-WB, -cp-(rd-r), 0);
    const cs = Math.cos(miring), sn = Math.sin(miring), dx = -LP, dy = -(rd-r), A = new THREE.Vector3(WB + dx*cs - dy*sn, dx*sn + dy*cs + cp + (rd-r), 0); // as belakang dilihat dari badan
    const warnaMat = new Map(), bahanUntuk = b => { const q = O.peran.get(b); if (!q) return b; if (!warnaMat.has(b) && O.buntutGame && (q === 'cat' || q === 'aksen')) { const m = Motor3D.alat.cat(q === 'cat' ? g.cat : g.aksen); m.side = b.side; buang.push(m); warnaMat.set(b, m); } // cat yang sama persis dengan bagian buatan game
      if (!warnaMat.has(b)) { const m = b.clone(); m.color.set({cat:g.cat, aksen:g.aksen, jok:g.jok, velg:g.warnaVelg}[q] || '#888'); if (q === 'cat' || q === 'aksen') m.color.multiplyScalar(.8); buang.push(m); warnaMat.set(b, m); } return warnaMat.get(b); };
    const isi = (G, L) => { for (const {g:geo, b} of L) { const o = new THREE.Mesh(geo, bahanUntuk(b)); o.castShadow = !(b.transparent && b.opacity < .9); o.receiveShadow = true; G.add(o); } return G; };
    const rig = {}, grup = n => { const G = new THREE.Group(); G.name = n; rig[n] = G; return G; };

    for (const n of ['bodyShell','frontMask','deckOrSpine','seat']) { const S = O.sub[n], G = grup(n); if (S) { G.position.copy(S.p); isi(G, S.mesh); } badan.add(G); }
    // roda berputar di as masing-masing
    for (const n of ['rearWheel','frontWheel']) { const S = O.sub[n], G = grup(n); if (S) isi(G, cacing ? rampingkan(O, n) : S.mesh); poros.add(G); } rig.frontWheel.position.set(LP, rd-r, 0); if (O.sub.rearWheel) rig.rearWheel.position.copy(O.sub.rearWheel.p); if (O.sub.frontWheel) { rig.frontWheel.position.copy(O.sub.frontWheel.p); rig.frontWheel.position.x += mt; }
    // lengan ayun/CVT dan knalpot terikat ke as belakang
    for (const n of ['swingarmOrCvtCase','exhaust']) { const S = O.sub[n], G = grup(n); G.rotation.z = miring; if (S) { G.position.set(A.x + S.p.x*cs - S.p.y*sn, A.y + S.p.x*sn + S.p.y*cs, S.p.z); isi(G, S.mesh); } badan.add(G); }
    // garpu dan sokbreker: ujung atas di badan, ujung bawah tetap di as atau lengan ayun, jadi memendek saat ceper
    const regang = (n, bawah, baru) => { const S = O.sub[n], G = grup(n); badan.add(G); if (!S) return; G.position.copy(S.p); const a = bawah.clone().sub(S.p), b = baru.clone().sub(S.p), sa = Math.atan2(a.x, -a.y), sb = Math.atan2(b.x, -b.y), t = new THREE.Group(), d = new THREE.Group(); G.rotation.z = sb; t.scale.y = Math.hypot(b.x, b.y)/(Math.hypot(a.x, a.y) || 1); d.rotation.z = -sa; G.add(t); t.add(d); isi(d, S.mesh); };
    { const as = new THREE.Vector3(WB, rd-r, 0); regang('frontFork', as, as.clone().setY(as.y+cp)); const S = O.sub.rearShock, q = S ? new THREE.Vector3((S.kb.min.x+S.kb.max.x)/2, S.kb.min.y, 0) : as; regang('rearShock', q, new THREE.Vector3(A.x + q.x*cs - q.y*sn, A.y + q.x*sn + q.y*cs, 0)); }

    // pasang bagian hasil modifikasi. Kerangka koordinatnya sama: as roda belakang dan jarak sumbu roda sudah disamakan saat model dibaca
    const G = diganti(g, O); let lain = null;
    if (G.size) { lain = Motor3D.prosedural({...g, neon:'mati'}, {}); const q = lain.userData, ambil = (n, induk) => { const o = q.rig[n]; if (!o) return; if (rig[n]) rig[n].removeFromParent(); induk.add(o); rig[n] = o; };
      for (const n of G) { if (n === 'frontWheel' || n === 'rearWheel') { ambil(n, poros); continue; } if (n !== 'buntut') ambil(n, badan); for (const t of IKUT[n] || []) ambil(t, badan); }
      const bersamaGeo = Motor3D.geoBersama(); q.poros.traverse(o => { if (o.isMesh && !bersamaGeo.has(o.geometry)) o.geometry.dispose(); }); buang.push(...q.buang); }
    if (g.neon && g.neon !== 'mati') { const n = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 1.3), new THREE.MeshBasicMaterial({color:g.neon, map:Motor3D.glow(), transparent:true, blending:THREE.AdditiveBlending, depthWrite:false})); n.rotation.x = -Math.PI/2; n.position.set(LP/2, .012, 0); luar.add(n); }
    // pengendara duduk di tinggi jok model
    let org = null; if (opsi.orang) { let pg = K.pg; const S = O.sub.seat; if (S) { let y = -9; for (const {g:geo} of S.mesh) { const p = geo.attributes.position; for (let i = 0; i < p.count; i++) if (Math.abs((p.getX(i)+S.p.x)*100 - pg[0]) < 10) y = Math.max(y, p.getY(i)+S.p.y); } if (y > -9) pg = [pg[0], Math.min(pg[1]+20, Math.max(pg[1]-20, -(y*100+9)))]; } org = pengendara(g, {...K, pg}, K.st, 11); org.name = 'rider'; badan.add(org); }
    const e = O.ujung || new THREE.Vector3(-.3, .08, .13), api = semburan([(A.x + e.x)*100, -(A.y + e.y)*100, e.z*100]); if (G.has('exhaust')) api.position.copy(lain.userData.api.position); badan.add(api);
    const M = O.sub.frontMask || O.sub.bodyShell, lampu = new THREE.Vector3(M.kb.max.x, (M.kb.min.y+M.kb.max.y)/2, 0); if (G.has('frontMask') || G.has('frontFork')) lampu.copy(lain.userData.lampu);
    D.pakai++; D.kapan = ++jam; const bersama = {geo:new Set(O.geo), bahan:new Set(O.bahan)}; if (opsi.hantu) jadiHantu(luar);
    Object.assign(luar.userData, {depan:rig.frontWheel, belakang:rig.rearWheel, poros, badan, orang:org, api, lampu, r, rd, wb:LP, buang, rig, glb:{id, D, bersama}, mata:org ? org.userData.kepala.position.clone() : null}); return luar;
  }

  // ---------- melepas memori ----------
  function lepaskan(o, tetap) { const {D, bersama, id} = o.userData.glb; o.traverse(q => { if (!q.isMesh) return; if (!bersama.geo.has(q.geometry) && !tetap.geo.has(q.geometry)) q.geometry.dispose(); if (!bersama.bahan.has(q.material) && !tetap.bahan.has(q.material)) q.material.dispose(); }); o.userData.buang.forEach(m => m.dispose()); D.pakai = Math.max(0, D.pakai-1); o.userData.glb = null; sisihkan(); }
  // cetakan yang tidak dipakai motor mana pun dibuang, sisakan yang terakhir supaya bolak-balik bengkel dan trek tidak memuat ulang
  function sisihkan() { const L = [...data].filter(([, D]) => D.st === 'siap' && !D.pakai).sort((a, b) => b[1].kapan - a[1].kapan); for (const [k, D] of L.slice(SIMPAN_NGANGGUR)) { buangCetakan(D.T); data.delete(k); } }
  const gagalkan = (id, e) => { const D = data.get(id); catat(id, `gagal dirakit, kembali ke bentuk bawaan: ${e && e.message || e}`); if (D) { if (D.T) buangCetakan(D.T); D.T = null; D.st = 'tiada'; } };
  return {minta, buat, lepaskan, gagalkan, ada:id => { const D = data.get(id); return !!D && D.st === 'siap'; }, status:id => (data.get(id) || {}).st || 'belum', set kabar(f) { kabar = f; }, daftar:() => [...data].map(([k, D]) => ({id:k, st:D.st, pakai:D.pakai, segitiga:D.T ? D.T.tri : 0}))};
})();
