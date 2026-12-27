// Model motor dan pengendara 3D (three.js). Memakai profil samping dari motor.js, lalu diberi lebar dan lengkung.
// 1 satuan = 1 meter. x ke depan, y ke atas, z ke sisi kanan motor. Titik nol = tanah tepat di bawah as belakang.
const Motor3D = (() => {
  const C = .01; let detail = 1; // 1 = penuh, .6 = Mode Hemat
  const lin = (a,b,t) => a+(b-a)*Math.min(1,Math.max(0,t));
  function bentuk(d) {
    const s=new THREE.Shape(), T=d.match(/[MLCQZ]|-?\d*\.?\d+/g); let i=0, c='';
    const n=()=>parseFloat(T[i++])*C, ny=()=>-parseFloat(T[i++])*C;
    while (i<T.length) { if (/[A-Z]/.test(T[i])) c=T[i++]; if (c==='Z') continue;
      if (c==='M') { s.moveTo(n(),ny()); c='L'; } else if (c==='L') s.lineTo(n(),ny());
      else if (c==='C') { const a=n(),b=ny(),e=n(),f=ny(); s.bezierCurveTo(a,b,e,f,n(),ny()); } else if (c==='Q') { const a=n(),b=ny(); s.quadraticCurveTo(a,b,n(),ny()); } }
    return s;
  }
  // haluskan normal, tetapi pertahankan lipatan tajam
  function halus(g, sudut=.9) {
    const p=g.attributes.position, N=p.count, fn=new Float32Array(N*3), m=new Map(), a=new THREE.Vector3(),b=new THREE.Vector3(),c=new THREE.Vector3();
    for (let i=0;i<N;i+=3) { a.fromBufferAttribute(p,i);b.fromBufferAttribute(p,i+1);c.fromBufferAttribute(p,i+2); b.sub(a);c.sub(a);b.cross(c); const L=b.length()||1; for (let k=0;k<3;k++) { fn[(i+k)*3]=b.x/L;fn[(i+k)*3+1]=b.y/L;fn[(i+k)*3+2]=b.z/L; const q=`${Math.round(p.getX(i+k)*4000)},${Math.round(p.getY(i+k)*4000)},${Math.round(p.getZ(i+k)*4000)}`; (m.get(q)||m.set(q,[]).get(q)).push(i+k); } }
    const out=new Float32Array(N*3), cos=Math.cos(sudut);
    for (const L of m.values()) for (const i of L) { let x=0,y=0,z=0; for (const j of L) { const d=fn[i*3]*fn[j*3]+fn[i*3+1]*fn[j*3+1]+fn[i*3+2]*fn[j*3+2]; if (d>cos) { x+=fn[j*3];y+=fn[j*3+1];z+=fn[j*3+2]; } } const l=Math.hypot(x,y,z)||1; out[i*3]=x/l;out[i*3+1]=y/l;out[i*3+2]=z/l; }
    g.setAttribute('normal',new THREE.BufferAttribute(out,3)); return g;
  }
  const simpan = new Map();
  function panel(d, w, tipe='', tepi=2.6) {
    const k=[d,w,tipe,tepi].join('|'); if (simpan.has(k)) return simpan.get(k);
    const bt=Math.min(w*.62,8)*C, bs=tepi*C;
    let g=new THREE.ExtrudeGeometry(bentuk(d),{depth:Math.max(.002,2*(w*C-bt)),bevelEnabled:true,bevelThickness:bt,bevelSize:bs,bevelOffset:-bs,bevelSegments:5,curveSegments:9});
    if (g.index) g=g.toNonIndexed(); g.translate(0,0,-(w*C-bt));
    const p=g.attributes.position, uv=new Float32Array(p.count*2);
    for (let i=0;i<p.count;i++) { const x=p.getX(i)/C, y=p.getY(i)/C; uv[i*2]=(x+60)/230; uv[i*2+1]=(y+30)/130; }
    g.setAttribute('uv',new THREE.BufferAttribute(uv,2)); g.clearGroups(); halus(g); simpan.set(k,g); return g;
  }
  const V=(x,y,z=0)=>new THREE.Vector3(x*C,-y*C,z*C);
  function pipa(pts, r, seg=24, rad=10, tutup=false) { const v=pts.map(p=>V(...p)); return new THREE.TubeGeometry(v.length===2?new THREE.LineCurve3(v[0],v[1]):new THREE.CatmullRomCurve3(v,tutup,'centripetal'),v.length===2?1:seg,r*C,rad,tutup); }
  function batang(a, b, r1, r2=r1, seg=14) { const p=V(...a), q=V(...b), d=q.clone().sub(p), g=new THREE.CylinderGeometry(r2*C,r1*C,d.length(),seg); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.clone().normalize())); g.translate((p.x+q.x)/2,(p.y+q.y)/2,(p.z+q.z)/2); return g; }
  const kapsul=(a,b,r)=>{ const p=V(...a), q=V(...b), d=q.clone().sub(p), g=new THREE.CapsuleGeometry(r*C,d.length(),6,14); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.clone().normalize())); g.translate((p.x+q.x)/2,(p.y+q.y)/2,(p.z+q.z)/2); return g; };
  // gabungkan banyak geometri menjadi satu supaya ringan
  function gabung(L) {
    L=L.map(g=>g.index?g.toNonIndexed():g); const n=L.reduce((a,g)=>a+g.attributes.position.count,0), o=new THREE.BufferGeometry();
    for (const [k,s] of [['position',3],['normal',3],['uv',2]]) { const A=new Float32Array(n*s); let i=0; for (const g of L) { if (g.attributes[k]) A.set(g.attributes[k].array,i); i+=g.attributes.position.count*s; } o.setAttribute(k,new THREE.BufferAttribute(A,s)); } return o;
  }
  // satukan semua mesh sebahan di dalam satu sub-grup, supaya jumlah perintah gambar sedikit. Poros sub-grup tidak berubah
  function ringkas(G) {
    G.updateMatrixWorld(true); const balik=G.matrixWorld.clone().invert(), M=new Map(); G.traverse(o=>{ if (o.isMesh) (M.get(o.material)||M.set(o.material,[]).get(o.material)).push(o); });
    const baru=[]; for (const [m,L] of M) { const o=new THREE.Mesh(gabung(L.map(q=>(q.geometry.index?q.geometry.toNonIndexed():q.geometry.clone()).applyMatrix4(q.matrixWorld.clone().premultiply(balik)))),m); o.castShadow=L.some(q=>q.castShadow); o.receiveShadow=L.some(q=>q.receiveShadow); baru.push(o); }
    G.clear(); if (baru.length) G.add(...baru);
  }
  const putarZ=(g,a)=>g.rotateZ(a);
  const BAHAN = {};
  function bahan(k) {
    if (BAHAN[k]) return BAHAN[k]; const S=(color,metalness,roughness,x)=>new THREE.MeshStandardMaterial({color,metalness,roughness,...x});
    return BAHAN[k]={ karet:()=>S('#121214',0,.88), krom:()=>S('#e4e8ec',1,.16), alu:()=>S('#a7abb2',.9,.38), aluGelap:()=>S('#5c6067',.85,.45), besi:()=>S('#25272b',.6,.5), plastik:()=>S('#17181b',.05,.62), plastik2:()=>S('#17181b',.05,.62,{side:THREE.DoubleSide}), emas:()=>S('#c98f1c',.9,.3),
      cakram:()=>S('#c4c8cd',1,.28), titan:()=>S('#6d7fb3',1,.22), leher:()=>S('#a8683f',.95,.3), kaca:()=>new THREE.MeshPhysicalMaterial({color:'#2b3a42',metalness:0,roughness:.05,transparent:true,opacity:.5,clearcoat:1,side:THREE.DoubleSide}),
      merah:()=>new THREE.MeshPhysicalMaterial({color:'#8d0a0e',roughness:.12,clearcoat:1,emissive:'#ff1010',emissiveIntensity:.55}), lensa:()=>new THREE.MeshPhysicalMaterial({color:'#0b0e11',metalness:.2,roughness:.08,clearcoat:1,clearcoatRoughness:.02}), reflektor:()=>S('#dfe6ea',1,.12), layar:()=>S('#0b1a1c',0,.2,{emissive:'#39d6c0',emissiveIntensity:.5}), kisi:()=>S('#1a1b1e',.4,.7), sein:()=>S('#ff9a22',0,.25,{emissive:'#a34a00',emissiveIntensity:.5}), led:()=>{ const c=document.createElement('canvas'); c.width=256; c.height=128; const x=c.getContext('2d'), q=x.createLinearGradient(0,0,0,128); q.addColorStop(0,'#8d959b'); q.addColorStop(.45,'#4a5157'); q.addColorStop(1,'#aab1b6'); x.fillStyle=q; x.fillRect(0,0,256,128); x.strokeStyle='rgba(15,18,20,.5)'; x.lineWidth=2; for (let i=0;i<256;i+=20) { x.beginPath(); x.moveTo(i,0); x.lineTo(i+22,128); x.stroke(); }
        for (const a of [82,170]) { const p=x.createRadialGradient(a,66,3,a,66,40); p.addColorStop(0,'#ffffff'); p.addColorStop(.42,'#fff4d6'); p.addColorStop(.6,'#c9c4b2'); p.addColorStop(.7,'#22272b'); p.addColorStop(.86,'#7d858b'); p.addColorStop(1,'rgba(125,133,139,0)'); x.fillStyle=p; x.fillRect(a-42,24,84,84); } x.fillStyle='#ffffff'; x.fillRect(0,4,256,9);
        const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; return new THREE.MeshPhysicalMaterial({map:t,emissiveMap:t,emissive:'#fff6e0',emissiveIntensity:.75,roughness:.14,metalness:.1,clearcoat:1}); }, lampuBulat:()=>{ const c=document.createElement('canvas'); c.width=c.height=256; const x=c.getContext('2d'), q=x.createRadialGradient(128,128,6,128,128,128); q.addColorStop(0,'#ffffff'); q.addColorStop(.22,'#fff3cf'); q.addColorStop(.3,'#b9b4a4'); q.addColorStop(.62,'#e9ecee'); q.addColorStop(1,'#84898e'); x.fillStyle=q; x.fillRect(0,0,256,256); x.strokeStyle='rgba(40,46,52,.28)'; x.lineWidth=2.2; for (let i=14;i<256;i+=17) { x.beginPath(); x.moveTo(i,0); x.lineTo(i,256); x.stroke(); } x.strokeStyle='rgba(40,46,52,.35)'; x.beginPath(); x.moveTo(0,92); x.lineTo(256,92); x.moveTo(0,168); x.lineTo(256,168); x.stroke(); const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; return new THREE.MeshPhysicalMaterial({map:t,emissiveMap:t,emissive:'#fff2d0',emissiveIntensity:.5,roughness:.12,clearcoat:1}); }, lampu:()=>S('#ffffff',0,.1,{emissive:'#fff3d0',emissiveIntensity:1.5}), cermin:()=>S('#dfe8ee',1,.03), kulit:()=>S('#a8714e',0,.7), sepatu:()=>S('#efeee8',0,.6), sarung:()=>S('#141518',0,.8), celana:()=>S('#262d40',0,.85), visor:()=>new THREE.MeshPhysicalMaterial({color:'#0c1216',metalness:.4,roughness:.06,clearcoat:1}) }[k]();
  }
  const cat=(w,x)=>new THREE.MeshPhysicalMaterial({color:new THREE.Color(w).multiplyScalar(.74),metalness:.08,roughness:.46,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:.55,...x});
  function teksturBodi(g, lipat) { const c=document.createElement('canvas'); c.width=1150; c.height=650; const x=c.getContext('2d'); x.scale(5,5); x.fillStyle=g.cat; x.fillRect(0,0,230,130); x.translate(60,100); livery(x,g); const B=BODI[RANGKA[g.jenis]?g.jenis:'cempreng']; x.lineCap='round'; for (const l of lipat||B.lekuk) { const p=new Path2D(l); x.strokeStyle='rgba(0,0,0,.62)'; x.lineWidth=.42; x.stroke(p); x.save(); x.translate(0,.5); x.strokeStyle='rgba(255,255,255,.28)'; x.lineWidth=.35; x.stroke(p); x.restore(); } const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=8; return t; }
  function teksturPelat(s) { const c=document.createElement('canvas'); c.width=256; c.height=96; const x=c.getContext('2d'); x.fillStyle='#f4f4f0'; x.fillRect(0,0,256,96); x.strokeStyle='#17181a'; x.lineWidth=5; x.strokeRect(6,6,244,84); x.fillStyle='#17181a'; x.font='700 54px Barlow,sans-serif'; x.textAlign='center'; x.textBaseline='middle'; x.fillText(s||'',128,51,226); const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; return t; }

  // permukaan ban: 'jalan' beralur tipis, 'halus' untuk ban cacing, 'trail' memakai blok karet menonjol
  const BAN={};
  function bahanBan(k) { if (BAN[k]) return BAN[k]; const c=document.createElement('canvas'); c.width=2048; c.height=256; const x=c.getContext('2d'); x.fillStyle='#fff'; x.fillRect(0,0,2048,256);
    const T=120; x.strokeStyle='#000'; x.lineCap='round'; // T = tengah telapak
    if (k==='jalan') { x.lineWidth=5; for (let i=-1;i<33;i++) for (const s of [-1,1]) { const a=i*64+(s>0?32:0); x.beginPath(); x.moveTo(a,T+s*9); x.quadraticCurveTo(a+26,T+s*26,a+34,T+s*58); x.stroke(); } }
    else { x.lineWidth=3; for (const s of [-1,1]) { x.beginPath(); x.moveTo(0,T+s*20); x.lineTo(2048,T+s*20); x.stroke(); } }
    const b=new THREE.CanvasTexture(c); b.wrapS=THREE.RepeatWrapping; b.anisotropy=8;
    const d=document.createElement('canvas'); d.width=2048; d.height=256; const y=d.getContext('2d'); y.fillStyle='#1a1a1c'; y.fillRect(0,0,2048,256); y.globalAlpha=.6; y.globalCompositeOperation='multiply'; y.drawImage(c,0,0); const m=new THREE.CanvasTexture(d); m.colorSpace=THREE.SRGBColorSpace; m.wrapS=THREE.RepeatWrapping; m.anisotropy=8;
    return BAN[k]=new THREE.MeshStandardMaterial({map:m,bumpMap:b,bumpScale:.0016,roughness:.8}); }
  // o: {abs, gelombang, jari: warna jari-jari, lis: warna bibir velg, hub: warna tromol}
  function roda(r, lebar, jenis, warna, cakram, tw=lebar, ban='jalan', o={}) { const warnai=(w,d)=>w&&w!=='bawaan'?new THREE.MeshStandardMaterial({color:w,metalness:.6,roughness:.3}):bahan(d);
    const G=new THREE.Group(), M=(g,m)=>{const o=new THREE.Mesh(g,m);o.castShadow=true;G.add(o);return o}, d=r-lebar, h=tw*.62, P=[];
    for (let i=0;i<=14;i++) { const a=-Math.PI*.12+i/14*Math.PI*1.24; P.push(new THREE.Vector2((d+lebar*.42+Math.sin(a)*lebar*.58)*C,-Math.cos(a)*h*C)); } P.push(P[0].clone());
    M(new THREE.LatheGeometry(P,Math.round(72*detail)).rotateX(Math.PI/2),ban==='trail'?bahan('karet'):bahanBan(ban));
    // alur ban
    if (ban==='trail') { const alur=[]; for (let i=0;i<44;i++) for (const s of [-1,1]) { const g=new THREE.BoxGeometry(.5*C,.55*C,h*.62*C); g.rotateY(s*.5); g.translate(0,(r+.02)*C,s*h*.4*C); alur.push(putarZ(g,(i+(s>0?.5:0))/44*TAU)); } M(gabung(alur),bahan('karet')); }
    const v=new THREE.MeshStandardMaterial({color:warna,metalness:.65,roughness:.28}), q=h*.78;
    M(new THREE.LatheGeometry([[d+1.3,-q],[d+1.6,-q+.6],[d-.6,-q+1.4],[d-1.6,0],[d-.6,q-1.4],[d+1.6,q-.6],[d+1.3,q]].map(a=>new THREE.Vector2(a[0]*C,a[1]*C)),56).rotateX(Math.PI/2),v).material.side=THREE.DoubleSide;
    if (o.lis&&o.lis!=='bawaan') M(gabung([-1,1].map(s=>new THREE.TorusGeometry((d+.9)*C,.62*C,8,Math.round(56*detail)).translate(0,0,s*(q+.1)*C))),warnai(o.lis));
    const J=[]; 
    if (jenis==='jari') { for (let i=0;i<36;i++) { const s=i%2?1:-1,a=i/36*TAU,b=a+((i>>1)%2?.75:-.75); J.push(batang([Math.cos(b)*3.4,Math.sin(b)*3.4,s*3.2],[Math.cos(a)*d,Math.sin(a)*d,s*.4],.16,.16,5)); } M(gabung(J),warnai(o.jari,'krom')); }
    else if (jenis==='cakram') { const g=new THREE.CylinderGeometry(d*C,d*C,2.6*C,40).rotateX(Math.PI/2); M(g,v); for (let i=0;i<6;i++) J.push(new THREE.CylinderGeometry(2*C,2*C,2.9*C,14).rotateX(Math.PI/2).translate(Math.cos(i*TAU/6)*d*.6*C,Math.sin(i*TAU/6)*d*.6*C,0)); M(gabung(J),bahan('plastik')); }
    else { const palang=(a,b,t)=>J.push(batang([Math.cos(a)*3,Math.sin(a)*3,0],[Math.cos(b)*(d+.5),Math.sin(b)*(d+.5),0],t*1.25,t,8)), pelek=(n,t)=>{ for (let i=0;i<n;i++) palang(i*TAU/n,i*TAU/n,t); };
      if (jenis==='palang') pelek(5,1.7); else if (jenis==='palang3') pelek(3,2.5); else if (jenis==='palang6') pelek(6,1.25); else if (jenis==='bintang') for (let i=0;i<10;i++) palang(i*TAU/10,i*TAU/10+(i%2?.1:-.1),.85); else if (jenis==='cabang') for (let i=0;i<3;i++) { palang(i*TAU/3,i*TAU/3-.34,1.5); palang(i*TAU/3,i*TAU/3+.34,1.5); } else for (let i=0;i<5;i++) { palang(i*TAU/5-.35,i*TAU/5-.14,1.05); palang(i*TAU/5+.35,i*TAU/5+.14,1.05); } M(gabung(J),v); }
    M(new THREE.CylinderGeometry(3.8*C,3.8*C,9*C,20).rotateX(Math.PI/2),warnai(o.hub,'alu'));
    if (cakram) { const R=d*.6, L=[]; const s=new THREE.Shape(); if (o.gelombang) for (let i=0;i<=120;i++) { const a=i/120*TAU, e=R*(1.02+.045*Math.cos(a*12))*C; s[i?'lineTo':'moveTo'](Math.cos(a)*e,Math.sin(a)*e); } else for (let i=0;i<=48;i++) s[i?'lineTo':'moveTo'](Math.cos(i/48*TAU)*R*C,Math.sin(i/48*TAU)*R*C); const lb=new THREE.Path(); for (let i=0;i<=40;i++) lb[i?'lineTo':'moveTo'](Math.cos(-i/40*TAU)*R*.66*C,Math.sin(-i/40*TAU)*R*.66*C); s.holes.push(lb); for (let i=0;i<18;i++) { const a=i/18*TAU, h2=new THREE.Path(), e=R*(i%2?.78:.89); h2.absarc(Math.cos(a)*e*C,Math.sin(a)*e*C,.55*C,0,TAU,true); s.holes.push(h2); }
      M(new THREE.ExtrudeGeometry(s,{depth:.45*C,bevelEnabled:false,curveSegments:4}).translate(0,0,5*C),bahan('cakram')); for (let i=0;i<5;i++) L.push(batang([0,0,5.1],[Math.cos(i*TAU/5)*R*.72,Math.sin(i*TAU/5)*R*.72,5.1],.9,.7,6)); M(gabung(L),bahan('besi'));
      // cincin sensor ABS: gelang bergerigi kecil di sisi dalam piringan
      if (o.abs) M(gabung([new THREE.TorusGeometry(R*.5*C,.5*C,6,40).translate(0,0,6.1*C),...Array.from({length:40},(_,i)=>new THREE.BoxGeometry(1.5*C,.62*C,.9*C).translate(R*.56*C,0,6.1*C).rotateZ(i/40*TAU))]),bahan('alu')); }
    else { // tromol: mangkok rem tertutup dengan sirip pendingin
      M(new THREE.CylinderGeometry(d*.46*C,d*.46*C,7.4*C,36).rotateX(Math.PI/2),warnai(o.hub,'aluGelap')); M(gabung([-2.2,0,2.2].map(z=>new THREE.TorusGeometry(d*.46*C,.42*C,6,36).translate(0,0,z*C)).concat(new THREE.CylinderGeometry(d*.36*C,d*.4*C,1*C,30).rotateX(Math.PI/2).translate(0,0,4.1*C))),bahan('alu')); }
    return G;
  }
  function knalpot(tambah, m, lv, gx={}) {
    const lh=lv>3?'leher':lv>1?'krom':'besi', tb=lv>3?'titan':lv>1?'krom':'besi', z=13;
    if (DUATAK.includes(m)) { tambah(pipa([[78,-22,2],[92,-14,5],[88,4,9],[68,11,10]],2.2),lh); const t=lv>1?'alu':'besi';
      const jalur=[[70,10.5,2.3],[52,10,5.4],[34,10,6.2],[16,8,5],[-4,3,2.6],[-20,-4,1.5],[-28,-8,1.5]]; tambah(gabung(jalur.slice(1).map((p,i)=>batang([jalur[i][0],jalur[i][1],z-2],[p[0],p[1],z-2],jalur[i][2],p[2],20)).concat(jalur.map(p=>new THREE.SphereGeometry(p[2]*C,16,10).translate(p[0]*C,-p[1]*C,(z-2)*C)))),t); tambah(batang([-26,-7,z-2],[-46,-15,z-2],2.9,2.7,20),tb); tambah(batang([-46,-15,z-2],[-47.5,-15.6,z-2],2,2,16),'karet'); return [-47,-15.6,z-2]; }
    const cvt=MATIC.includes(m), n=m==='lumpur'?-24:0;
    if (n) tambah(pipa([[82,-28,3],[94,-16,8],[80,-14,14],[44,-20,14],[18,-16,z]],2.1),lh); else tambah(pipa(TIDUR.includes(m)?[[98,-4,0],[97,8,4],[80,12,7],[36,12,8],[14,8,z]]:cvt?[[56,2,6],[42,11,8],[16,8,z]]:[[80,-28,3],[94,-10,6],[84,11,8],[36,12,9],[14,8,z]],2),lh);
    const ar=lv>1?.32:.2, lepasS=lv>1&&gx.silenser==='lepas', p=lepasS?33:lv>1?44:48, t=lepasS?5.2:lv>1?4.3:5.4, A=[14,8+n,z], ut=k=>[A[0]-Math.cos(ar)*k,A[1]-Math.sin(ar)*k,z];
    tambah(batang(ut(-1),ut(9),2,t,24),tb); tambah(batang(ut(9),ut(p),t,t,28),tb); tambah(batang(ut(p),ut(p+3),t,t*.6,24),lv>1?'besi':'aluGelap'); tambah(batang(ut(p+2.8),ut(p+4.6),t*.42,t*.42,16),'karet');
    if (lv<2) { const g=new THREE.BoxGeometry(30*C,5.2*C,.9*C); g.rotateZ(-ar*-1*-1); g.rotateZ(0); const o=ut(28); g.translate(o[0]*C,-o[1]*C,(z+t)*C); tambah(g,'alu'); } else for (const k of [12,p-3]) tambah(batang(ut(k),ut(k+1.6),t*1.06,t*1.06,28),'besi');
    const u=ut(p+5); return u;
  }
  // kepalan yang melingkari grip: empat jari di depan, punggung tangan di belakang, jempol di bawah. Titik nol = sumbu grip
  const kapR=(a,b,r)=>{ const p=V(...a), q=V(...b), d=q.clone().sub(p), g=new THREE.CapsuleGeometry(r*C,d.length(),2,7); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.clone().normalize())); return g.translate((p.x+q.x)/2,(p.y+q.y)/2,(p.z+q.z)/2); };
  const kepalan=s=>gabung([-3.3,-1.1,1.1,3.3].flatMap(z=>[kapR([1.6,-2.6,z],[3.1,-.2,z],1.25),kapR([3.1,-.2,z],[1.2,2.4,z],1.15)]).concat([kapR([-2.6,-1.8,-2.6],[-2.6,-1.8,2.6],2.5),kapR([-.4,-2.6,-2.8],[-.4,-2.6,2.8],1.5),kapR([-1.6,1.6,-s*3.4],[1.4,2.8,-s*5],1.2)]));
  function pengendara(g, K, st, T) {
    const G=new THREE.Group(), M=(geo,m)=>{const o=new THREE.Mesh(geo,typeof m==='string'?bahan(m):m);o.castShadow=true;G.add(o);return o};
    const baju=new THREE.MeshStandardMaterial({color:g.baju,roughness:.72}), helm=cat(g.helm), pg=K.pg, bh=K.bahu||[(pg[0]+st[0])/2+11,Math.min(pg[1],st[1])-22], kp=[bh[0]+15,bh[1]-13];
    const kk=[K.kk[0]+1,K.kk[1]-4], dx=kk[0]-pg[0], dy=kk[1]-pg[1], D=Math.min(76,Math.hypot(dx,dy)), h=Math.sqrt(Math.max(0,1600-(D/2)**2)), lt=[(pg[0]+kk[0])/2+dy*h/D,(pg[1]+kk[1])/2-dx*h/D];
    // badan: beberapa irisan lonjong
    const n=9, geo=new THREE.CylinderGeometry(1,1,1,22,n), pos=geo.attributes.position, ar=new THREE.Vector3(bh[0]-pg[0],-(bh[1]-pg[1]),0), pj=ar.length(); ar.normalize(); const tg=new THREE.Vector3(ar.y,-ar.x,0);
    for (let i=0;i<pos.count;i++) { const t=pos.getY(i)+.5, a=pos.getX(i), z=pos.getZ(i), tutupA=Math.min(1,.35+Math.sqrt(Math.max(0,Math.min(t,1-t)))*2.2), rx=lin(10.5,11.5,t)*tutupA, rz=(t<.5?lin(16,15,t*2):lin(15,20,(t-.5)*2))*tutupA, lk=Math.sin(t*Math.PI)*6, s=t*(pj+8)-4;
      pos.setXYZ(i,(pg[0]+ar.x*s+tg.x*(a*rx-lk))*C,(-pg[1]+ar.y*s+tg.y*(a*rx-lk))*C,z*rz*C); } geo.computeVertexNormals(); M(geo,baju);
    const badanM=G.children[0], tl=(L,q)=>{ const g=new THREE.CapsuleGeometry(q*C,L,6,14); return g.translate(0,L/2,0); }, P3=(x,y,z)=>new THREE.Vector3(x*C,-y*C,z*C);
    // sendi pinggul memegang badan, leher, dan kepala. Lengan dan tungkai berupa tulang lepas yang diposisikan oleh gerak.js
    const pinggul=new THREE.Group(), O=P3(pg[0],pg[1],0); pinggul.position.copy(O); G.add(pinggul); G.remove(badanM); badanM.position.copy(O).negate(); pinggul.add(badanM);
    const tubuh={pinggul,pg:O.clone(),lengan:[],kaki:[],lentur:Math.min(.4,Math.max(.13,.56-Math.atan2(bh[0]-pg[0],pg[1]-bh[1])*.35))};
    for (const s of [-1,1]) { const zl=T+4;
      const a=P3(pg[0],pg[1]+1,s*8), lu=P3(lt[0],lt[1],s*(zl+3)), tp=P3(kk[0]-3,kk[1]-2,s*(zl+2)), l1=.425, l2=.425, paha=M(tl(l1,7.6),'celana'), betis=M(tl(l2,5.4),'celana');
      const sp=new THREE.CapsuleGeometry(3.8*C,14*C,6,12); sp.rotateZ(Math.PI/2); sp.scale(1,.85,1); tubuh.kaki.push({s,paha,betis,sepatu:M(sp,'sepatu'),tapak:tp,l1,l2,tekuk:lu.clone().sub(a.clone().add(tp).multiplyScalar(.5))});
      const b=P3(bh[0]+1,bh[1]+4,s*17), tn=K.genggam?P3(K.genggam[0],K.genggam[1],s*K.genggam[2]):P3(st[0]-1,st[1]-2,s*27), sk=P3((bh[0]+st[0])/2-7,(bh[1]+st[1]+2)/2+7,s*29), n1=b.distanceTo(sk)*1.07, n2=sk.distanceTo(tn)*1.07;
      tubuh.lengan.push({s,atas:M(tl(n1,5),baju),bawah:M(tl(n2,3.9),baju),sarung:M(K.genggam?kepalan(s):new THREE.SphereGeometry(4.6*C,14,12).scale(1.1,1,1.25),'sarung'),bahu:b,tangan:tn,l1:n1,l2:n2,tekuk:sk.clone().sub(b.clone().add(tn).multiplyScalar(.5))}); }
    const leher=M(kapsul([bh[0]+5,bh[1]-2,0],[kp[0]-3,kp[1]+7,0],5),'kulit'); G.remove(leher); leher.position.copy(O).negate(); pinggul.add(leher);
    const kepala=new THREE.Group(); kepala.position.copy(V(kp[0],kp[1])).sub(O);
    const H=(geo,m)=>{const o=new THREE.Mesh(geo,typeof m==='string'?bahan(m):m);o.castShadow=true;kepala.add(o)};
    H(new THREE.SphereGeometry(13.6*C,36,26).scale(1.1,1,.92),helm); H(new THREE.SphereGeometry(13.9*C,32,18,Math.PI-1.12,2.24,1.12,.78).scale(1.1,1,.93),'visor'); H(new THREE.SphereGeometry(10*C,24,16).scale(1.02,.62,.98).translate(6.4*C,-7.6*C,0),helm); H(new THREE.BoxGeometry(5*C,1.1*C,8*C).translate(15.5*C,-7*C,0),'plastik');
    pinggul.add(kepala); tubuh.kepala=kepala; G.userData.kepala=kepala; G.userData.tubuh=tubuh; return G;
  }
  // ---------- bahan dan bagian modifikasi yang dipakai semua perakit ----------
  function racik(g, buang) { const M=new Map(), pakai=(k,d)=>{ const w=g[k]; if (!w||w==='bawaan') return d; if (w==='krom') return 'krom'; if (!M.has(w)) { const q=new THREE.MeshPhysicalMaterial({color:w,metalness:.45,roughness:.32,clearcoat:.7}); buang.push(q); M.set(w,q); } return M.get(w); };
    const kn={hitam:'besi',krom:'krom',titan:'titan',emas:'emas',tembaga:'leher'}[g.warnaKnalpot], R=rem(g), oR={gelombang:g.piringan==='gelombang',jari:g.warnaJari,lis:g.warnaLis,hub:g.warnaTromol,abs:R.abs};
    return {pakai, rem:R, kaliper:pakai('warnaKaliper','emas'), handel:pakai('warnaTuas','krom'), grip:pakai('warnaGrip','karet'), mesin:m=>m==='aluGelap'?pakai('warnaMesin',m):m, knalpot:m=>kn&&['krom','titan','besi','aluGelap','alu'].includes(m)?kn:m, tabung:pakai('warnaTabung','emas'),
      depan:(r,l,ck,tw,b)=>roda(r,l,velgD(g),warnaVelgD(g),ck,tw,b,oR), belakang:(r,l,tw,b)=>roda(r,l,velgB(g),warnaVelgB(g),R.cakramB,tw,b,oR)}; }
  // kaliper belakang untuk cakram, atau tuas dan kawat rem untuk tromol. A = as belakang
  function remBelakang(pas, ke, A, X, zk=6) { const [x,y]=A; if (X.rem.cakramB) { pas(panel(`M${x+3} ${y-17}L${x+12} ${y-14}L${x+10} ${y-5}L${x+3} ${y-8}Z`,2.2,'',.8),X.kaliper,ke).position.z=zk*C; pas(batang([x+6,y-9,zk+1.6],[x+2,y,zk+2.4],1.1,1.1,8),'aluGelap',ke); pas(pipa([[x+10,y-13,zk],[x+20,y-15,zk+1],[x+34,y-10,zk]],.42,16,5),'karet',ke); if (X.rem.abs) pas(pipa([[x+5,y-4,zk+1],[x+14,y-9,zk+2],[x+34,y-8,zk+1]],.3,14,5),'besi',ke); }
    else { pas(batang([x+1,y+5,zk],[x-1,y+13,zk+1],1,.8,8),'krom',ke); pas(batang([x-1,y+13,zk+1],[x+34,y+7,zk],.45,.45,6),'krom',ke); } }
  // garpu pengganti: terbalik (tabung besar di atas) atau memakai karet pelindung. true = sudah dibuat
  function garpuModif(pas, g, pt, z, warna, atas=.86) { const j=g.garpuD; if (!j||j==='pabrik') return false; const B=(a,b,r1,r2,m)=>pas(batang([...pt(a),z],[...pt(b),z],r1,r2,16),m,'frontFork');
    if (j==='usd') { B(0,.1,3.4,2.5,'aluGelap'); B(.08,.36,1.8,1.8,'krom'); B(.34,atas+.1,3,3,warna||'emas'); B(.33,.37,3.4,3.4,'aluGelap'); }
    else { B(0,.44,2.6,3,warna||'aluGelap'); B(.42,atas,1.8,1.8,'krom'); for (let i=0;i<6;i++) B(.44+i*.045,.47+i*.045,3.3,2.5,'karet'); } return true; }
  const adaTabung=g=>g.shockB==='tabung'||g.shockB==='gandatabung', shockGanda=g=>g.shockB==='ganda'||g.shockB==='gandatabung';
  // tabung gas terpisah di samping sokbreker, dengan selang dan kenop setelan. T(t) = titik sepanjang sokbreker
  function tabungShock(pas, T, X, geser=-7.4) { const p=T(.66), q=T(1.02), k=v=>[v[0]+geser,v[1],v[2]]; pas(batang(k(p),k(q),2.3,2.3,18),X.tabung,'rearShock'); pas(gabung([batang(k(q),k(T(1.05)),2.5,2.1,18),batang(k(T(.64)),k(p),2.1,2.5,18)]),'aluGelap','rearShock'); pas(batang(T(.96),k(T(.98)),1.1,1.1,10),'alu','rearShock'); pas(batang(T(.0),[T(.0)[0]-3.4,T(.0)[1],T(0)[2]],1.2,1.2,10),X.tabung,'rearShock'); }
  // spion bulat kecil di ujung setang
  function spionBulat(pas, st, S, ke) { for (const s of [-1,1]) { const x=st[0]-3.4, y=st[1]+1.1, z=s*(S+3); pas(batang([x,y,z],[x-1,y-10,z+s*3],.7,.7,8),'aluGelap',ke); pas(new THREE.CylinderGeometry(4.6*C,4.6*C,1.2*C,22).rotateZ(Math.PI/2).translate((x-1)*C,-(y-13)*C,(z+s*3)*C),'plastik',ke); pas(new THREE.CircleGeometry(4*C,22).rotateY(-Math.PI/2).translate((x-1.7)*C,-(y-13)*C,(z+s*3)*C),'cermin',ke); } }
  // isi kolong jok yang terlihat saat bodi belakang dicopot: boks bagasi, tangki bensin, aki, dan penyangga jok
  function isiKolong(pas, ke, yj, tinggi=0) { const y=yj; pas(panel(`M22 ${y+4}L48 ${y+3}L46 ${y+18}L30 ${y+18}Z`,8.4,'',1.4),'plastik',ke); pas(panel(`M-16 ${y+3}L18 ${y+4}L16 ${y+13}L-6 ${y+12}Z`,8,'',1.8),'alu',ke); pas(new THREE.CylinderGeometry(3*C,3*C,1.6*C,20).translate(-6*C,-(y+1.4)*C,0),'krom',ke); pas(new THREE.BoxGeometry(9*C,7*C,7*C).translate(24*C,-(y+21)*C,0),'besi',ke); pas(gabung([[40,-1],[12,-1],[-14,-1]].flatMap(([x,q])=>[-1,1].map(s=>batang([x,y+8,s*7],[x,y+q,s*7],.9)))),'besi',ke); }
  // g sama dengan gambar 2D. Hasil: Group dengan userData {depan, belakang, goyang, orang}
  function semburan(ujung) { const api=new THREE.Group(); { const f=(r,l,c,o)=>{const q=new THREE.Mesh(new THREE.ConeGeometry(r*C,l*C,14,1,true).rotateZ(Math.PI/2).translate(-l/2*C,0,0),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));api.add(q)}; f(4,44,'#2f8cff',.75); f(2.3,24,'#d8f3ff',.95); } api.position.copy(V(...ujung)); api.rotation.z=-.25; api.visible=false; return api; }
  function jadiHantu(luar) { luar.traverse(o=>{ if (o.isMesh) { o.material=o.material.clone(); o.material.transparent=true; o.material.opacity=.32; o.material.depthWrite=false; o.castShadow=false; } }); }
  // bentuk tiap motor ada di tajam3d.js (Tajam 160), gahar3d.js (Gahar 160), matik3d.js (matic lain), dan rangka3d.js (bebek, trail, sport)
  // model3d.js menggantinya dengan ./models/<motor_id>.glb bila berkasnya ada. opsi.kecil = gambar daftar, tidak memicu unduhan
  const pembuat=id=>[Tajam3D,Gahar3D,Matik3D].find(q=>q.bisa(id))||Rangka3D, prosedural=(g,opsi)=>pembuat(g.jenis).buat(g,opsi); // rangka rebah punya bentuk sendiri di rebah3d.js, jadi .glb tidak dipakai
  function buat(g, opsi={}) { const id=MOTOR[g.jenis]?g.jenis:'cempreng'; if (Rebah3D.dipakai(g)) { const o=Rebah3D.buat(g,opsi); o.userData.jenis=id; return o; } if (!opsi.kecil) Model3D.minta(id); let o=null; if (Model3D.ada(id)) try { o=Model3D.buat({...g,jenis:id},opsi); } catch(e) { Model3D.gagalkan(id,e); } o=o||prosedural(g,opsi); o.userData.jenis=id; return o; }
  const geoBersama=()=>new Set(simpan.values());
  const label=(id,rebah)=>rebah?Rebah3D.LABEL:pembuat(id).label(id);
  let gl_=null; function glow() { if (gl_) return gl_; const c=document.createElement('canvas'); c.width=c.height=128; const x=c.getContext('2d'), q=x.createRadialGradient(64,64,2,64,64,64); q.addColorStop(0,'rgba(255,255,255,1)'); q.addColorStop(.4,'rgba(255,255,255,.4)'); q.addColorStop(1,'rgba(255,255,255,0)'); x.fillStyle=q; x.fillRect(0,0,128,128); return gl_=new THREE.CanvasTexture(c); }
  function lepaskan(o) { const tetap=new Set([...Object.values(BAHAN),...Object.values(BAN)]), geo=new Set(simpan.values()); if (o.userData.glb) return Model3D.lepaskan(o,{geo,bahan:tetap}); o.traverse(q=>{ if (q.isMesh) { if (!geo.has(q.geometry)) q.geometry.dispose(); if (!tetap.has(q.material)) q.material.dispose(); } }); (o.userData.buang||[]).forEach(q=>q.dispose()); }
  return {buat, prosedural, geoBersama, label, lepaskan, glow, gabung, batang, C, get detail(){return detail}, set detail(v){detail=v}, alat:{racik,remBelakang,garpuModif,adaTabung,shockGanda,tabungShock,spionBulat,isiKolong,C,V,pipa,batang,gabung,panel,halus,bahan,cat,roda,knalpot,pengendara,teksturBodi,teksturPelat,simpan,semburan,jadiHantu,ringkas}};
})();
