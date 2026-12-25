// Mode Eksplor: rumah bengkel, jalan penghubung, dan trek drag dalam satu dunia. Berkas ini berisi denah, gerak santai, dan bangunannya.
// Sumbu sama dengan trek: garis start di x = 0, trek memanjang ke +x. Jalan dan rumah ada di belakang garis start.
// Tidak ada yang disimpan dari sini: simpanan, rekor, dan fisika balapan tidak disentuh.
const Dunia = (() => {
  const UJUNG = -45;                                   // tempat jalan penghubung bertemu aspal trek
  const HAL = {x0:-106, x1:-88.5, z0:9.2, z1:22.8};    // halaman yang boleh dilewati motor
  const TITIK = {bengkel:{x:-103.6, z:16, r:2.7}, start:{x:-1.4, z:0, r:4.4}}, LAHIR = {x:-95.5, z:16, h:0};
  const VMAKS = 15, VMUNDUR = 1.6, jepit = (x,a,b) => Math.max(a, Math.min(b, x)), halus = (u,t,dt,k) => u + (t-u)*(1-Math.exp(-dt*k)), sudut = a => Math.atan2(Math.sin(a), Math.cos(a));
  // garis tengah jalan: kurva dari ujung trek ke halaman rumah, dengan setengah lebar yang menyempit dari lebar trek
  const JALAN = Array.from({length:49}, (_,i) => { const t = i/48, u = 1-t, b = (p,q,r,s) => u*u*u*p + 3*u*u*t*q + 3*u*t*t*r + t*t*t*s; return {x:b(UJUNG,-67,-67,-90), z:b(0,0,16,16), w:3.4 + 1.1*Math.max(0, 1-t*5)}; });
  JALAN.forEach((p,i) => { const a = JALAN[Math.max(0,i-1)], b = JALAN[Math.min(48,i+1)]; p.h = Math.atan2(b.z-a.z, b.x-a.x); }); // arah dari trek ke rumah
  const PANJANG = JALAN.reduce((a,p,i) => i ? a + Math.hypot(p.x-JALAN[i-1].x, p.z-JALAN[i-1].z) : 0, 0);
  // titik setiap 'jarak' meter di sepanjang jalan
  function sepanjang(jarak, mulai = 0) { const L = []; let sisa = mulai; for (let i = 1; i < JALAN.length; i++) { const a = JALAN[i-1], b = JALAN[i], d = Math.hypot(b.x-a.x, b.z-a.z); while (sisa <= d) { const t = sisa/d; L.push({x:a.x+(b.x-a.x)*t, z:a.z+(b.z-a.z)*t, w:a.w+(b.w-a.w)*t, h:a.h+(b.h-a.h)*t}); sisa += jarak; } sisa -= d; } return L; }

  // tahan motor di dalam trek, jalan, atau halaman. arah = garis singgung batas yang disentuh
  function tahan(x, z, ujung) {
    const C = [{x:jepit(x,UJUNG-1,ujung), z:jepit(z,-3.9,3.9), arah:0}, {x:jepit(x,HAL.x0,HAL.x1), z:jepit(z,HAL.z0,HAL.z1), arah:null}];
    let n = 0, dn = 1e9; for (let i = 0; i < JALAN.length; i++) { const p = JALAN[i], d = (p.x-x)**2 + (p.z-z)**2; if (d < dn) { dn = d; n = i; } }
    const p = JALAN[n], sx = -Math.sin(p.h), sz = Math.cos(p.h), l = (x-p.x)*sx + (z-p.z)*sz, m = p.w-.55, dl = l - jepit(l,-m,m); // hanya komponen menyamping yang dipotong
    if (!(n === 0 && x > p.x) && !(n === JALAN.length-1 && x < p.x)) C.push({x:x-dl*sx, z:z-dl*sz, arah:p.h});
    let pilih = null, jr = 1e9; for (const c of C) { const d = Math.hypot(c.x-x, c.z-z); if (d < jr) { jr = d; pilih = c; } }
    return {x:pilih.x, z:pilih.z, arah:pilih.arah, kena:jr > 1e-4};
  }
  const zona = s => s.x < HAL.x1 ? 'rumah' : s.x < UJUNG ? 'jalan' : 'trek';
  const dekat = (s, t) => Math.hypot(s.x + Math.cos(s.h)*.6 - TITIK[t].x, s.z + Math.sin(s.h)*.6 - TITIK[t].z) < TITIK[t].r;
  const pemicu = s => Math.abs(s.v) > 5 ? null : dekat(s,'bengkel') ? 'bengkel' : dekat(s,'start') ? 'start' : null;
  const baru = (a = LAHIR) => ({x:a.x, z:a.z, h:a.h, v:a.v || 0, setir:0, gas:0, miring:0, jarak:0, rpm:1500, w:0, spin:0, jeda:0, letup:0});

  // gerak santai: x, z = as roda belakang, h = arah hadap. c: {gas, rem, setir -1..1}, ujung = batas x di trek
  function langkah(s, c, dt, ujung) {
    s.gas = halus(s.gas, c.gas && !c.rem ? 1 : 0, dt, c.gas ? 2.6 : 7); s.setir = halus(s.setir, jepit(c.setir || 0,-1,1), dt, 6);
    if (c.rem) { if (s.v > .12) s.v = Math.max(0, s.v - 6.5*dt); else s.v = Math.max(-VMUNDUR, s.v - 1.5*dt); }
    else if (s.v < 0) s.v = Math.min(0, s.v + (c.gas ? 4 : 2.4)*dt);
    else s.v += 4.6*s.gas*(1 - s.v/VMAKS)*dt;
    if (!c.gas && !c.rem && s.v > 0) s.v = Math.max(0, s.v - (.5 + s.v*.22)*dt);
    const a = Math.abs(s.v), belok = s.setir*.62/(1 + Math.pow(a/4.2, 1.4)); let putar = s.v*Math.tan(belok)/1.28; const maks = 5.5/Math.max(1, a); putar = jepit(putar, -maks, maks);
    s.h = sudut(s.h + putar*dt); s.miring = halus(s.miring, Math.atan(s.v*putar/9.8), dt, 7);
    const dx = Math.cos(s.h)*s.v*dt, dz = Math.sin(s.h)*s.v*dt, t = tahan(s.x+dx, s.z+dz, ujung); s.x = t.x; s.z = t.z; s.jarak += s.v*dt;
    if (t.kena) { s.v -= s.v*Math.min(1, dt*2.2); if (t.arah !== null && a > .8) { let d = sudut(t.arah - s.h); if (Math.abs(d) > Math.PI/2) d = sudut(d + Math.PI); s.h = sudut(s.h + d*Math.min(1, dt*2.4)); } } // menyenggol batas: melambat dan diluruskan pelan
    s.kena = t.kena; return s;
  }
  // putaran mesin untuk suara dan jarum: naik turun seperti ganti gigi pada motor bergigi
  function putaran(s, p, dt) { const a = Math.abs(s.v), z = p.cvt ? .2 + s.gas*.22 + a/VMAKS*.24 : (() => { const B = [0,4.2,8,VMAKS+3], g = a < B[1] ? 1 : a < B[2] ? 2 : 3; return .2 + s.gas*.08 + (a-B[g-1]*.45)/(B[g]-B[g-1]*.45)*.4; })(); s.rpm = halus(s.rpm, Math.max(1400, p.red*(a < .3 ? .16 + s.gas*.16 : z)), dt, 9); return s.rpm; }

  // langit malam untuk lintasan yang aslinya sore atau siang
  const malamkan = A => A.malam ? A : {...A, langit:['#04060f','#121a3a','#2a2c58','#3b3152'], kabut:'#20243f', mat:'#ccd6ff', mk:1.25, arah:[5,9,6], hemi:['#8791cf','#2b2a2e',.62], malam:1, matahari:A.hujan ? null : ['#f6eccd',14,.42,-.6]};

  // ---------- bangunan. alat dari tiga.js: {S, kv, kotak, tab, G, ulang, pohon, pohonL, tinggi} ----------
  function bangun(s, alat) {
    const {S, kv, kotak, tab, G, ulang, pohon, pohonL, tinggi} = alat, T = (geo, mat, x, y, z, o = {}) => { const m = new THREE.Mesh(geo, mat); m.position.set(x,y,z); if (o.ry) m.rotation.y = o.ry; m.castShadow = !!o.bayang; m.receiveShadow = true; s.add(m); return m; };
    const pancar = (warna, k = 2.6) => S('#ffffff', .4, {emissive:warna, emissiveIntensity:k}), cahaya = (warna, opacity) => new THREE.MeshBasicMaterial({map:Motor3D.glow(), color:warna, transparent:true, opacity, blending:THREE.AdditiveBlending, depthWrite:false});
    // --- jalan penghubung: pita aspal mengikuti kurva
    const bintik = (dasar, n) => { const t = kv(256,256,(x,w,h) => { x.fillStyle = dasar; x.fillRect(0,0,w,h); for (let i = 0; i < n; i++) { const v = acak(i); x.fillStyle = v > .5 ? `rgba(200,200,205,${.04+v*.07})` : 'rgba(0,0,0,.17)'; x.fillRect(acak(i+.21)*w, acak(i+.63)*h, 1.6, 1.6); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
    { const P = [], UV = [], I = []; let d = 0; JALAN.forEach((p,i) => { if (i) d += Math.hypot(p.x-JALAN[i-1].x, p.z-JALAN[i-1].z); const sx = -Math.sin(p.h), sz = Math.cos(p.h); for (const k of [-1,1]) { P.push(p.x+k*p.w*sx+(i ? 0 : 1.2), 0, p.z+k*p.w*sz); UV.push(d/4, k*p.w/4); } if (i) { const a = i*2; I.push(a-2,a-1,a, a,a-1,a+1); } });
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P,3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(UV,2)); g.setIndex(I); g.computeVertexNormals(); if (g.attributes.normal.getY(0) < 0) { for (let i = 0; i < I.length; i += 3) [I[i+1],I[i+2]] = [I[i+2],I[i+1]]; g.setIndex(I); g.computeVertexNormals(); }
      T(g, S('#ffffff', .8, {map:bintik('#3f3e42',9000)}), 0, -.004, 0); }
    // batas jalan merah putih, garis tengah, dan tiang lampu: semuanya InstancedMesh
    const tepi = []; sepanjang(1.7,.9).forEach((p,i) => { for (const k of [-1,1]) tepi.push({x:p.x-Math.sin(p.h)*k*(p.w+.12), z:p.z+Math.cos(p.h)*k*(p.w+.12), a:-p.h, s:1, w:[i%2 ? '#d81e2c' : '#efede6']}); });
    ulang(s, [[kotak(1.62,.34,.2,0,.17,0), S('#ffffff',.65), 0]], tepi, false);
    ulang(s, [[new THREE.PlaneGeometry(1.7,.1).rotateX(-Math.PI/2).translate(0,.006,0), S('#eceae0',.7)]], sepanjang(4.2,2).map(p => ({x:p.x, z:p.z, a:-p.h})), false);
    const tiang = sepanjang(10.5,4).map((p,i) => { const k = i%2 ? 1 : -1; return {x:p.x-Math.sin(p.h)*k*(p.w+.95), z:p.z+Math.cos(p.h)*k*(p.w+.95), a:-p.h+(k > 0 ? 0 : Math.PI)}; });
    ulang(s, [[G(tab(.05,.09,5.4,8,0,2.7,0), kotak(.07,.07,1.6,0,5.4,-.75), tab(.16,.2,.3,8,0,.15,0)), S('#6f7482',.45,{metalness:.7})], [kotak(.22,.07,.55,0,5.34,-1.4), pancar('#ffe0a6',3.2)]], tiang, false);
    ulang(s, [[new THREE.PlaneGeometry(8,7.4).rotateX(-Math.PI/2).translate(0,.014,-2.7), cahaya('#ffc77e',.36)]], tiang, false);
    ulang(s, pohon('#2b4f34'), [[-52,9.5],[-58,-8],[-70,-3],[-61,15],[-72,24],[-80,6.5],[-84,27],[-97,28.5],[-111,29],[-119,20],[-118,8],[-98,3.5]].map(([x,z],i) => ({x, z, a:i*1.7, s:.95+acak(i)*.4})), false, pohonL('#2b4f34'));

    // --- rumah bengkel
    { const g = new THREE.PlaneGeometry(HAL.x1-HAL.x0+3.6, HAL.z1-HAL.z0+3), t = bintik('#57534d',7000); t.repeat.set(5,4); g.rotateX(-Math.PI/2); T(g, S('#ffffff',.8,{map:t}), (HAL.x0+HAL.x1)/2-.4, -.008, 16); }
    const X = -107.2, dinding = S('#d9b98c',.9), kusen = S('#5e3d2a',.85), besi = S('#c9ccd2',.4,{metalness:.7});
    // badan rumah berlubang di tengah: garasi terbuka selebar 5 m
    T(G(kotak(7,3.5,4.2,-3.5,1.75,-4.9), kotak(7,3.5,4.2,-3.5,1.75,4.9), kotak(7,.7,5.6,-3.5,3.15,0), kotak(.3,2.8,5.6,-6.85,1.4,0)), dinding, X, 0, 16);
    T(new THREE.CylinderGeometry(.01,1,1,4,1).rotateY(Math.PI/4).scale(6.1,2.1,10.6), S('#a5402c',.85), X-3.5, 4.5, 16);
    T(G(kotak(.08,.12,5.7,0,2.8,0), kotak(.1,2.8,.12,0,1.4,-2.8), kotak(.1,2.8,.12,0,1.4,2.8), kotak(.08,1.5,.1,.02,1.75,-5.9), kotak(.08,1.5,.1,.02,1.75,-3.9), kotak(.08,.1,2.1,.02,2.5,-4.9), kotak(.08,.1,2.1,.02,1,-4.9), kotak(.08,1.5,.1,.02,1.75,5.9), kotak(.08,1.5,.1,.02,1.75,3.9), kotak(.08,.1,2.1,.02,2.5,4.9), kotak(.08,.1,2.1,.02,1,4.9)), kusen, X, 0, 16);
    T(G(kotak(.05,1.4,1.9,0,1.75,-4.9), kotak(.05,1.4,1.9,0,1.75,4.9)), S('#8a5a24',.5,{emissive:'#ff9430',emissiveIntensity:.75}), X+.01, 0, 16);
    // isi garasi: lantai, rak merah, papan alat, ban
    T(kotak(.1,2.6,5.4,-6.6,1.4,0), S('#128b8d',.6,{metalness:.2,emissive:'#0f5f5d',emissiveIntensity:.5}), X, 0, 16);
    T(G(kotak(.6,1,1.1,-6,.5,-1.9), kotak(.6,1,1.1,-6,.5,1.9)), S('#d81e2c',.4,{metalness:.3}), X, 0, 16); T(kotak(.05,.9,1.6,-6.5,1.95,0), S('#d9c391',.9), X, 0, 16);
    ulang(s, [[new THREE.TorusGeometry(.24,.08,8,18).rotateX(Math.PI/2), S('#17171a',.9)]], [0,1,2,3].flatMap(i => [{x:X-5.9, y:.1+i*.16, z:16.6, a:i}, ...(i < 3 ? [{x:X+.6, y:.1+i*.16, z:10.6, a:i}] : [])]), false);
    // kanopi seng, empat tiang, lampu gantung hangat
    { const g = new THREE.PlaneGeometry(6.6,11,1,tinggi ? 90 : 45), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getY(i)*16)*.04); g.computeVertexNormals(); g.rotateX(-Math.PI/2); g.rotateZ(-.06); T(g, S('#128b8d',.5,{metalness:.35,side:THREE.DoubleSide}), X+3.3, 3.22, 16, {bayang:true}); }
    T(G(...[[.3,-5.2],[.3,5.2],[6.3,-5.2],[6.3,5.2]].map(([x,z]) => tab(.06,.06,x > 3 ? 3 : 3.3,10,x,x > 3 ? 1.5 : 1.65,z)), kotak(6.4,.08,.08,3.3,3.08,-5.2), kotak(6.4,.08,.08,3.3,3.08,5.2), kotak(.08,.08,10.5,6.3,2.98,0)), besi, X, 0, 16, {bayang:true});
    ulang(s, [[G(new THREE.SphereGeometry(.09,10,8), tab(.05,.05,.1,8,0,.12,0)), pancar('#ffc56a',4)]], Array.from({length:12}, (_,i) => ({x:X+6.36, y:2.84-Math.sin((i%4)/3*Math.PI)*.12, z:16-5+i*.91})), false);
    T(G(kotak(.12,.05,1.3,2.4,2.9,-1.9), kotak(.12,.05,1.3,2.4,2.9,1.9)), pancar('#ffdca0',3), X, 0, 16);
    T(new THREE.PlaneGeometry(13,14).rotateX(-Math.PI/2), cahaya('#ffb35c',.5), X+4, .012, 16);
    const hangat = new THREE.PointLight('#ffb968', 1.8, 17, 1.3); hangat.position.set(X+3, 2.7, 16); s.add(hangat);
    // papan nama di atas kanopi, penunjuk arah, dan pagar halaman
    const papan = (t, b, f, w = 1024) => kv(w,200,(x,W,h) => { x.fillStyle = b; x.fillRect(0,0,W,h); x.fillStyle = f; x.fillRect(0,h-22,W,22); x.font = '126px "Changa One",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t,W/2,h/2-4,W-50); }), nyala = (t, k) => S('#ffffff',.55,{map:t,emissive:'#ffffff',emissiveMap:t,emissiveIntensity:k});
    T(new THREE.PlaneGeometry(5.2,1.02).rotateY(Math.PI/2), nyala(papan('BENGKEL MALAM','#ffd21f','#d81e2c'),.8), X+6.45, 3.62, 16); T(kotak(.06,1.1,5.3,0,0,0), S('#17181a',.7), X+6.38, 3.62, 16);
    const rambu = (teks, x, z, ry) => { T(tab(.04,.04,2.1,8,0,1.05,0), besi, x, 0, z); T(new THREE.PlaneGeometry(2.1,.42), nyala(papan(teks,'#0c7577','#ffffff'),.55), x, 2.05, z, {ry}).translateZ(.05); }; // muka papan searah sumbu z lokal
    rambu('TREK DRAG  ›', -87.2, 11.2, -Math.PI/2); rambu('BENGKEL  ›', -49, 5.7, Math.PI/2);
    const pagar = []; for (let x = HAL.x0-1; x <= HAL.x1+.6; x += .55) pagar.push({x, z:HAL.z0-1.1, a:0}, {x, z:HAL.z1+1.1, a:0}); for (let z = HAL.z0-.8; z <= HAL.z1+.9; z += .55) if (Math.abs(z-16) > 4.2) pagar.push({x:HAL.x1+.9, z, a:Math.PI/2});
    ulang(s, [[G(kotak(.09,1.05,.04,0,.52,0), kotak(.56,.06,.03,0,.32,0), kotak(.56,.06,.03,0,.82,0)), S('#c9ad84',.85)]], pagar, false);
    // lingkaran penanda: masuk bengkel dan garis start
    const ring = Object.entries(TITIK).map(([k,t]) => { const m = new THREE.Mesh(new THREE.RingGeometry(t.r*.8,t.r*.92,44).rotateX(-Math.PI/2), new THREE.MeshBasicMaterial({color:k === 'start' ? '#5ff08f' : '#ffd21f', transparent:true, opacity:.6, depthWrite:false})); if (k === 'start') m.scale.z = .82; m.position.set(t.x,.02,t.z); s.add(m); return m; });
    s.userData.ring = ring; s.userData.hangat = hangat;
  }
  return {bangun, malamkan, langkah, putaran, tahan, zona, pemicu, baru, sepanjang, JALAN, PANJANG, TITIK, LAHIR, HAL, VMAKS, NAMA:{rumah:'Rumah Bengkel', jalan:'Jalan Penghubung', trek:'Trek Drag'}};
})();
