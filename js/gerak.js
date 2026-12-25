// Gerak motor dan pengendara saat balapan. Hanya tampilan: tidak ada angka di sini yang masuk ke fisika, waktu tempuh, atau rekor.
const Gerak = (() => {
  const jepit = (x,a,b) => Math.max(a, Math.min(b, x)), halus = (u,t,dt,k) => u + (t-u)*(1-Math.exp(-dt*k));
  let Yatas, va, vb, vc, vd; // dibuat saat pertama dipakai, karena three.js dimuat belakangan
  const siapkan = () => { if (!Yatas) { Yatas = new THREE.Vector3(0,1,0); [va,vb,vc,vd] = [0,0,0,0].map(() => new THREE.Vector3()); } };
  // tulang: mesh yang memanjang dari titik asal ke +Y
  const pasang = (o,a,b) => { o.position.copy(a); vd.subVectors(b,a).normalize(); o.quaternion.setFromUnitVectors(Yatas,vd); };
  // dua tulang dari a ke b dengan arah tekuk 'tekuk'. Ujungnya ditahan sejauh jangkauan kalau b terlalu jauh
  function duaTulang(o1,o2,a,b,l1,l2,tekuk) {
    va.subVectors(b,a); let d = va.length(); const maks = (l1+l2)*.999; if (d > maks) { va.multiplyScalar(maks/d); d = maks; } if (d < 1e-4) return b; const ujung = vb.copy(a).add(va).clone(); va.normalize();
    const t = jepit((l1*l1 - l2*l2 + d*d)/(2*d), -l1, l1), h = Math.sqrt(Math.max(0, l1*l1 - t*t)); vc.copy(tekuk).addScaledVector(va, -tekuk.dot(va)).normalize();
    const siku = new THREE.Vector3().copy(a).addScaledVector(va,t).addScaledVector(vc,h); pasang(o1,a,siku); pasang(o2,siku,ujung); return ujung;
  }

  function mulai(a) { // catat keadaan diam sekali saja
    siapkan();
    const u = a.userData, R = u.rig || {}, id = u.jenis, cvt = !!(MOTOR[id] && MOTOR[id].cvt), as = u.poros, engsel = u.badan.parent;
    a.updateMatrixWorld(true); const asB = u.badan.worldToLocal(as.getWorldPosition(new THREE.Vector3())), asD = u.badan.worldToLocal(u.depan.getWorldPosition(new THREE.Vector3()));
    const ikut = []; for (const n of cvt ? ['swingarmOrCvtCase','exhaust','mesin'] : ['swingarmOrCvtCase']) if (R[n]) { const D = R[n].position.x - asB.x; ikut.push({o:R[n], y:R[n].position.y, r:R[n].rotation.z, D}); }
    const tarik = (n,b) => R[n] && R[n].position.y-b.y > .12 ? {o:R[n], h:R[n].position.y-b.y} : null;
    u.gr = {engsel, r0:engsel.rotation.z, y0:u.badan.position.y, LP:u.wb, ikut, shock:tarik('rearShock',asB), garpu:tarik('frontFork',asD), zb:0, vb:0, zd:0, vd:0, v:0, a:0, t:Math.random()*9, x:0, ndk:.0, kaki:1, lipat:0, maju:0, gas:0, kop:0, rayakan:0, goyang:0, miring:0, lantai:u.badan.worldToLocal(a.localToWorld(new THREE.Vector3(0,0,0))).y};
    return u.gr;
  }

  // c: {gas, kop, fase, menang, badan, bump, tenang}
  function langkah(a, x, s, c, dt) {
    const u = a.userData, G = u.gr || mulai(a); if (!(dt > 0)) dt = .001; G.t += dt; const v = s.v || 0, jalan = c.fase === 'lari' || c.fase === 'lewat';
    const mentah = jepit((v-G.v)/dt, -14, 14); G.v = v; G.a = halus(G.a, mentah, dt, 9); const w = s.w || 0, spin = s.spin || 0, cepat = Math.min(1, v/12);

    // ---- suspensi: pegas dan peredam per roda. Belakang ambles saat menarik, depan menukik saat melambat
    const keras = c.keras || 5, lunak = 1.25 - keras*.05, B = (c.bump || 1)*.0042*cepat, jln = q => Math.sin(q*1.7)+.7*Math.sin(q*4.3+1)+.5*Math.sin(q*9.1+2);
    const tb = jepit(G.a*.0036*lunak, -.02, .034) + (c.fase === 'lampu' && c.gas > .3 ? .006 : 0) + B*jln(x)*lunak, td = w > .05 ? -.026 : jepit(-G.a*.0038, -.022, .036) + B*jln(x+G.LP);
    for (let i = 0, n = Math.ceil(dt/.012), h = dt/n; i < n; i++) { G.vb += ((tb-G.zb)*260 - G.vb*15)*h; G.zb += G.vb*h; G.vd += ((td-G.zd)*300 - G.vd*16)*h; G.zd += G.vd*h; }
    const zb = jepit(G.zb,-.03,.045), zd = jepit(G.zd,-.03,.045);
    G.engsel.rotation.z = G.r0 + (zb-zd)/G.LP; u.badan.position.y = G.y0 - zd;
    for (const q of G.ikut) if (q.D > .15) q.o.rotation.z = q.r - zb/q.D; else q.o.position.y = q.y + zb; // as belakang tetap di tempatnya
    if (G.shock) G.shock.o.scale.y = 1 - zb/G.shock.h; if (G.garpu) G.garpu.o.scale.y = 1 - zd/G.garpu.h;
    // getaran mesin: kasar saat langsam, halus dan rapat saat putaran tinggi
    const z = jepit((s.rpm||1500)/(c.red||10000),0,1), gt = c.tenang ? 0 : .0007 + .0016*z*z + (z < .25 ? .0006 : 0); u.badan.rotation.z = (Math.random()-.5)*gt*1.6; u.badan.position.z = (Math.random()-.5)*gt;
    // buntut mengayun saat ban selip, dan motor sedikit rebah ke kaki yang turun di garis start
    G.goyang = halus(G.goyang, jalan && spin > .05 ? Math.min(.05,spin*.16) : 0, dt, 7); a.rotation.y = c.tenang ? 0 : Math.sin(G.t*10.5)*G.goyang;
    G.miring = halus(G.miring, !jalan && c.satuKaki ? -.05 : 0, dt, 5);

    // ---- pengendara
    const o = u.orang && u.orang.userData.tubuh; if (!o || !u.orang.visible) return;
    const lewat = c.fase === 'lewat' || c.fase === 'selesai', bd = c.badan || 0;
    G.kaki = halus(G.kaki, v < 1.4 && !lewat ? 1 : 0, dt, v > .3 ? 5 : 8); G.gas = halus(G.gas, c.gas, dt, 16); G.kop = halus(G.kop, c.kop ? 1 : 0, dt, 14); G.rayakan = halus(G.rayakan, lewat && c.menang ? 1 : 0, dt, 5);
    G.lipat = halus(G.lipat, lewat ? -.5 : jepit((v-7)/22,0,1), dt, lewat ? 2.4 : 2); // merunduk menembus angin, tegak lagi sesudah finis
    G.maju = halus(G.maju, jepit(G.a*.011,-.1,.09) + jepit(w,0,.6)*.42 + bd*.13 + (s.jeda > 0 ? .05 : 0), dt, 7);
    const sudut = -(G.lipat*(o.lentur) + G.maju) + (c.tenang ? 0 : Math.sin(G.t*2.1)*.008*(1-cepat)), mundur = Math.max(0,G.lipat)*.035 - G.maju*.12;
    o.pinggul.position.set(o.pg.x - mundur, o.pg.y - zb*.25, 0); o.pinggul.rotation.z = sudut;
    // kepala tetap melihat ke depan walau badan merunduk atau roda depan terangkat
    o.kepala.rotation.z = -sudut*.82 - w*.7 - .04 + (lewat && !c.menang ? -.35*Math.min(1,G.t) : 0);
    const cos = Math.cos(sudut), sin = Math.sin(sudut), P = o.pinggul.position, dari = q => new THREE.Vector3(P.x + (q.x-o.pg.x)*cos - (q.y-o.pg.y)*sin, P.y + (q.x-o.pg.x)*sin + (q.y-o.pg.y)*cos, q.z);
    for (const L of o.lengan) { // kanan memutar gas, kiri menarik kopling (atau rem pada matic)
      const b = dari(L.bahu), kanan = L.s > 0, tk = L.tekuk.clone(), genggam = L.tangan.clone(); if (kanan) { tk.y -= G.gas*.5; genggam.y -= G.gas*.006; } else tk.z -= G.kop*.35;
      if (!kanan && G.rayakan > .02) genggam.lerp(new THREE.Vector3(b.x+.1, b.y+.5+Math.sin(G.t*9)*.04, b.z-.16), G.rayakan);
      const e = duaTulang(L.atas, L.bawah, b, genggam, L.l1, L.l2, tk); L.sarung.position.copy(e); L.sarung.rotation.z = kanan ? -.25 + G.gas*.75 : G.kop*-.3;
    }
    for (const K of o.kaki) {
      const turun = c.satuKaki && K.s > 0 ? 0 : G.kaki, a0 = new THREE.Vector3(P.x, P.y - .01, K.s*.08), t = K.tapak.clone(), tk = K.tekuk.clone(); let jinjit = 0;
      if (turun > .01) { const y = G.lantai + .062, z = K.s*(Math.abs(K.tapak.z)+.12); vd.set(P.x+.13, y, z); const naik = Math.sin(Math.min(1,turun)*Math.PI)*.05; t.lerp(vd, turun); t.y += naik; tk.z += K.s*.4*turun; jinjit = turun; }
      if (s.jeda > 0 && K.s < 0 && !c.cvt) t.y += Math.sin(Math.min(1,s.jeda/.12)*Math.PI)*.03; // ungkit gigi
      const e = duaTulang(K.paha, K.betis, a0, t, K.l1, K.l2, tk); K.sepatu.position.set(e.x+.055, e.y-.014, e.z); K.sepatu.rotation.z = -jinjit*jepit((e.y-t.y)*5,0,.7);
    }
  }
  return {langkah, miring:a => a.userData.gr ? a.userData.gr.miring : 0};
})();
