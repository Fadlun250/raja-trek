// Model motor dan pengendara 3D (three.js). Memakai profil samping dari motor.js, lalu diberi lebar dan lengkung.
// 1 satuan = 1 meter. x ke depan, y ke atas, z ke sisi kanan motor. Titik nol = tanah tepat di bawah as belakang.
const Motor3D = (() => {
  const C = .01; let detail = 1; // 1 = penuh, .6 = Mode Hemat
  // lebar setengah tiap panel (satuan 2D) dan cara meruncingnya
  const LEBAR = {
    cempreng:{cat:[[12,'ekor'],[17,'sayap'],[12,'batok']], htm:[[12]], jok:12.5},
    sepuh:   {cat:[[11.5,'ekor'],[18,'sayap'],[10,'batok']], htm:[[12]], jok:12.5},
    jago:    {cat:[[12,'ekor'],[17,'sayap'],[12,'batok']], htm:[[11]], jok:12.5},
    gembul:  {cat:[[15,'ekor'],[19,'sayap'],[13,'batok']], htm:[[17]], jok:14},
    lincah:  {cat:[[14,'ekor'],[18,'sayap'],[12,'batok']], htm:[[16],[12]], jok:13},
    klasik:  {cat:[[17,'ekor'],[20,'sayap'],[13,'batok']], htm:[[18]], jok:15},
    bongsor: {cat:[[18,'ekor'],[23,'sayap'],[10,'']], htm:[[19],[15]], jok:17},
    asap:    {cat:[[14,'tangki'],[13,'']], htm:[[8]], jok:13.5},
    lanang:  {cat:[[17,'tangki'],[13,'ekor'],[13,'dagu']], htm:[[10]], jok:13},
    ngebul:  {cat:[[16,'tangki'],[13,'ekor'],[16,'sayap'],[12,'dagu']], htm:[[10]], jok:12.5},
    kilat:   {cat:[[16,'tangki'],[13,'ekor'],[20,'hidung']], htm:[[11]], jok:12.5},
    lumpur:  {cat:[[13,'tangki'],[13,''],[7,''],[8,'ekor']], htm:[[8]], jok:11.5}
  };
  // profil panel yang disesuaikan khusus untuk versi 3D: [indeks]: bentuk
  const GANTI = {
    kilat:{2:"M96-74C108-73 122-65 130-53C124-47 116-44 112-38C109-26 104-14 96-4C90 4 80 9 72 10L46 11C50 4 60-2 66-12C72-24 78-40 92-54Z"},
    jago:{1:"M94-62L105-58C110-50 111-42 108-34C105-26 100-18 95-12C90-4 85 0 80 2L66 7C72-2 78-12 80-22C84-34 90-46 93-58Z"}
  };
  const lin = (a,b,t) => a+(b-a)*Math.min(1,Math.max(0,t));
  const RUNCING = { // (x,y) dalam satuan 2D dengan y ke atas positif
    ekor:(x,y)=>lin(.5,1,(x+42)/60)*lin(.82,1,(y-15)/20)*lin(1,.72,(x-40)/25),
    sayap:(x,y)=>lin(1,.34,(x-84)/40), batok:(x,y)=>lin(1,.5,(x-96)/18),
    tangki:(x,y)=>lin(.55,1,(x-48)/24)*lin(1,.72,(x-92)/20)*lin(1,.72,(y-60)/12), hidung:(x,y)=>lin(1,.24,(x-98)/34)*lin(.86,1,(y-0)/26), dagu:(x,y)=>lin(.7,1,(y+4)/14)*lin(1,.6,(x-80)/25), '':()=>1
  };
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
    const p=g.attributes.position, uv=new Float32Array(p.count*2), f=RUNCING[tipe];
    for (let i=0;i<p.count;i++) { const x=p.getX(i)/C, y=p.getY(i)/C; p.setZ(i,p.getZ(i)*f(x,y)); uv[i*2]=(x+60)/230; uv[i*2+1]=(y+30)/130; }
    g.setAttribute('uv',new THREE.BufferAttribute(uv,2)); g.clearGroups(); halus(g); simpan.set(k,g); return g;
  }
  // ---------- bodi melengkung ----------
  // Penampang [posisi 0..1, lebar 0..1]. Panel mendatar diiris tegak (posisi: bawah ke atas), panel tegak diiris mendatar (belakang ke depan).
  const PENAMPANG = {
    ekor:[[0,0],[0,.34],[.18,.62],[.44,.9],[.62,1],[.8,.93],[.95,.74],[1,.5],[1,0]], tangki:[[0,0],[0,.5],[.16,.7],[.4,.92],[.58,1],[.76,.9],[.92,.6],[1,.26],[1,0]],
    batok:[[0,0],[0,.55],[.2,.86],[.45,1],[.68,.95],[.88,.68],[1,.3],[1,0]], jok:[[0,0],[0,.8],[.3,1],[.62,1],[.86,.86],[.97,.55],[1,0]], dagu:[[0,0],[0,.4],[.25,.75],[.6,1],[1,.96],[1,0]], '':[[0,0],[0,.8],[.18,.97],[.5,1],[.82,.97],[1,.8],[1,0]],
    sayap:[[0,0],[0,.9],[.05,1],[.3,.97],[.56,.82],[.78,.58],[.93,.3],[1,.1],[1,0]], hidung:[[0,0],[0,.92],[.06,1],[.34,.98],[.6,.82],[.8,.56],[.94,.27],[1,.08],[1,0]]
  };
  const TEGAK = {sayap:t=>t<.3?lin(.6,1,t/.3):t<.75?lin(1,.92,(t-.3)/.45):lin(.92,.58,(t-.75)/.25), hidung:t=>t<.35?lin(.42,.9,t/.35):t<.72?lin(.9,1,(t-.35)/.37):lin(1,.62,(t-.72)/.28)};
  const jalurP=new Map();
  function garisTepi(d) { if (!jalurP.has(d)) { const p=bentuk(d).getPoints(26); p.push(p[0].clone()); jalurP.set(d,p); } return jalurP.get(d); }
  function selang(d, sumbu, v) { const p=garisTepi(d), a=sumbu, b=a==='x'?'y':'x'; let lo=1e9, hi=-1e9; for (let i=1;i<p.length;i++) { const u=p[i-1], w=p[i]; if ((u[a]-v)*(w[a]-v)<=0&&u[a]!==w[a]) { const q=u[b]+(w[b]-u[b])*(v-u[a])/(w[a]-u[a]); lo=Math.min(lo,q); hi=Math.max(hi,q); } } return hi>=lo?[lo,hi]:null; }
  const batasP=(d,a)=>garisTepi(d).reduce((m,p)=>[Math.min(m[0],p[a]),Math.max(m[1],p[a])],[1e9,-1e9]);
  // kurva mulus tanpa lonjakan melalui titik penampang
  function lebarDi(P, u) { const n=P.length-2; let i=2; while (i<n&&u>P[i][0]) i++; const a=P[i-1], b=P[i], h=(b[0]-a[0])||1, d=(b[1]-a[1])/h, k=(p,q)=>{ const e=(q[1]-p[1])/((q[0]-p[0])||1e9); return e*d<=0?0:2*e*d/(e+d); }, m0=i>2?k(P[i-2],a):d*1.2, m1=i<n?k(b,P[i+1]):d*1.2, t=Math.min(1,Math.max(0,(u-a[0])/h)), t2=t*t, t3=t2*t; return Math.max(.02,(2*t3-3*t2+1)*a[1]+(t3-2*t2+t)*h*m0+(3*t2-2*t3)*b[1]+(t3-t2)*h*m1); }
  // faktor lebar sepanjang panel, termasuk ujung yang membulat
  function faktor(tipe, d, v) { const tg=TEGAK[tipe], [a,b]=batasP(d,tg?'y':'x'), t=(v-a)/(b-a), ujung=Math.min(1,.45+Math.sqrt(Math.min(t,1-t)*9)*.6); if (tg) return tg(t)*Math.min(1,.7+Math.sqrt(Math.min(t,1-t)*12)*.4); const [lo,hi]=selang(d,'x',v)||[0,0]; return RUNCING[tipe==='jok'?'ekor':tipe](v/C,(lo+hi)/2/C)*ujung; }
  const lebarBodi=(d,w,tipe,x,y)=>{ const tg=TEGAK[tipe], s=selang(d,tg?'y':'x',tg?y:x); if (!s) return 0; const u=((tg?x:y)-s[0])/((s[1]-s[0])||1); return lebarDi(PENAMPANG[tipe],Math.min(1,Math.max(0,u)))*w*faktor(tipe,d,tg?y:x); };
  function loft(d, w, tipe) {
    const k='L'+[d,w,tipe].join('|'); if (simpan.has(k)) return simpan.get(k);
    const tg=!!TEGAK[tipe], [a,b]=batasP(d,tg?'y':'x'), N=38, P=PENAMPANG[tipe], U=[]; for (let i=1;i<P.length-1;i++) { U.push(P[i][0]); if (i<P.length-2&&P[i+1][0]>P[i][0]) for (const q of [.2,.4,.6,.8]) U.push(P[i][0]+(P[i+1][0]-P[i][0])*q); }
    const cincin=[]; for (let i=0;i<=N;i++) { const t=i/N, e=.5-Math.cos(t*Math.PI)/2, v=a+(b-a)*(.004+.992*(e*.55+t*.45)), s=selang(d,tg?'y':'x',v); if (!s) continue; const f=faktor(tipe,d,v)*w*C, L=[]; const ti=(u,z)=>{const q=s[0]+(s[1]-s[0])*u; L.push(tg?[q,v,z]:[v,q,z])};
      ti(0,0); U.forEach(u=>ti(u,lebarDi(P,u)*f)); ti(1,0); for (let j=U.length-1;j>=0;j--) ti(U[j],-lebarDi(P,U[j])*f); cincin.push(L); }
    const pos=[], M=cincin[0].length, seg=(p,q,r)=>pos.push(...p,...(tg?q:r),...(tg?r:q));
    for (let i=1;i<cincin.length;i++) for (let j=0;j<M;j++) { const n=(j+1)%M, A=cincin[i-1][j],B=cincin[i-1][n],D=cincin[i][j],E=cincin[i][n]; seg(A,B,D); seg(B,E,D); }
    for (const [L,bl] of [[cincin[0],0],[cincin[cincin.length-1],1]]) { const c=[0,1,2].map(q=>L.reduce((m,p)=>m+p[q],0)/M); for (let j=0;j<M;j++) { const n=(j+1)%M; bl?seg(c,L[j],L[n]):seg(c,L[n],L[j]); } }
    const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); const uv=new Float32Array(pos.length/3*2); for (let i=0;i<uv.length/2;i++) { uv[i*2]=(pos[i*3]/C+60)/230; uv[i*2+1]=(pos[i*3+1]/C+30)/130; } g.setAttribute('uv',new THREE.BufferAttribute(uv,2)); halus(g,.62); simpan.set(k,g); return g;
  }
  // kulit tipis yang mengikuti permukaan panel lain: lensa lampu, sein, ventilasi
  function tempel(d, acu, w, tipe, tebal=.35) {
    const k='T'+[d,acu,w,tipe,tebal].join('|'); if (simpan.has(k)) return simpan.get(k); const [a,b]=batasP(d,'y'), NY=16, NX=16, baris=[];
    for (let i=0;i<=NY;i++) { const y=a+(b-a)*(.01+.98*i/NY), s=selang(d,'y',y); if (!s) continue; const L=[]; for (let j=0;j<=NX;j++) { const x=s[0]+(s[1]-s[0])*(1-(1-j/NX)**1.7), z=lebarBodi(acu,w,tipe,x,y); L.push([x+tebal*C*(j/NX),y,(z+tebal)*C]); } L.push([s[1]+tebal*1.6*C,y,0]); baris.push(L); }
    const pos=[]; for (const q of [1,-1]) for (let i=1;i<baris.length;i++) for (let j=0;j<=NX;j++) { const f=p=>[p[0],p[1],p[2]*q], A=f(baris[i-1][j]),B=f(baris[i-1][j+1]),D=f(baris[i][j]),E=f(baris[i][j+1]); q>0?pos.push(...A,...B,...D,...B,...E,...D):pos.push(...A,...D,...B,...B,...D,...E); }
    const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); halus(g,.7); simpan.set(k,g); return g;
  }
  function uvKotak(g) { g=g.clone(); g.computeBoundingBox(); const b=g.boundingBox, p=g.attributes.position, uv=new Float32Array(p.count*2); for (let i=0;i<p.count;i++) { uv[i*2]=(p.getX(i)-b.min.x)/(b.max.x-b.min.x); uv[i*2+1]=(p.getY(i)-b.min.y)/(b.max.y-b.min.y); } g.setAttribute('uv',new THREE.BufferAttribute(uv,2)); return g; }
  function kacaDepan(d, w) { const [a,b]=batasP(d,'y'), NY=12, NZ=16, pos=[], G=(i,j)=>{ const t=i/NY, y=a+(b-a)*(.01+.98*t), s=selang(d,'y',y)||[0,0], q=j/NZ*2-1, W=w*C*(t>.7?Math.sqrt(1-((t-.7)/.3)**2*.75):lin(.86,1,t/.5)); return [s[1]-q*q*9*C,y,q*W]; };
    for (let i=0;i<NY;i++) for (let j=0;j<NZ;j++) pos.push(...G(i,j),...G(i,j+1),...G(i+1,j),...G(i,j+1),...G(i+1,j+1),...G(i+1,j)); const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); return halus(g,1); }
  const V=(x,y,z=0)=>new THREE.Vector3(x*C,-y*C,z*C);
  function pipa(pts, r, seg=24, rad=10, tutup=false) { const v=pts.map(p=>V(...p)); return new THREE.TubeGeometry(v.length===2?new THREE.LineCurve3(v[0],v[1]):new THREE.CatmullRomCurve3(v,tutup,'centripetal'),v.length===2?1:seg,r*C,rad,tutup); }
  function batang(a, b, r1, r2=r1, seg=14) { const p=V(...a), q=V(...b), d=q.clone().sub(p), g=new THREE.CylinderGeometry(r2*C,r1*C,d.length(),seg); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.clone().normalize())); g.translate((p.x+q.x)/2,(p.y+q.y)/2,(p.z+q.z)/2); return g; }
  const kapsul=(a,b,r)=>{ const p=V(...a), q=V(...b), d=q.clone().sub(p), g=new THREE.CapsuleGeometry(r*C,d.length(),6,14); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.clone().normalize())); g.translate((p.x+q.x)/2,(p.y+q.y)/2,(p.z+q.z)/2); return g; };
  // gabungkan banyak geometri menjadi satu supaya ringan
  function gabung(L) {
    L=L.map(g=>g.index?g.toNonIndexed():g); const n=L.reduce((a,g)=>a+g.attributes.position.count,0), o=new THREE.BufferGeometry();
    for (const [k,s] of [['position',3],['normal',3],['uv',2]]) { const A=new Float32Array(n*s); let i=0; for (const g of L) { if (g.attributes[k]) A.set(g.attributes[k].array,i); i+=g.attributes.position.count*s; } o.setAttribute(k,new THREE.BufferAttribute(A,s)); } return o;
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
  function roda(r, lebar, jenis, warna, cakram, tw=lebar, ban='jalan') {
    const G=new THREE.Group(), M=(g,m)=>{const o=new THREE.Mesh(g,m);o.castShadow=true;G.add(o);return o}, d=r-lebar, h=tw*.62, P=[];
    for (let i=0;i<=14;i++) { const a=-Math.PI*.12+i/14*Math.PI*1.24; P.push(new THREE.Vector2((d+lebar*.42+Math.sin(a)*lebar*.58)*C,-Math.cos(a)*h*C)); } P.push(P[0].clone());
    M(new THREE.LatheGeometry(P,Math.round(72*detail)).rotateX(Math.PI/2),ban==='trail'?bahan('karet'):bahanBan(ban));
    // alur ban
    if (ban==='trail') { const alur=[]; for (let i=0;i<44;i++) for (const s of [-1,1]) { const g=new THREE.BoxGeometry(.5*C,.55*C,h*.62*C); g.rotateY(s*.5); g.translate(0,(r+.02)*C,s*h*.4*C); alur.push(putarZ(g,(i+(s>0?.5:0))/44*TAU)); } M(gabung(alur),bahan('karet')); }
    const v=new THREE.MeshStandardMaterial({color:warna,metalness:.65,roughness:.28}), q=h*.78;
    M(new THREE.LatheGeometry([[d+1.3,-q],[d+1.6,-q+.6],[d-.6,-q+1.4],[d-1.6,0],[d-.6,q-1.4],[d+1.6,q-.6],[d+1.3,q]].map(a=>new THREE.Vector2(a[0]*C,a[1]*C)),56).rotateX(Math.PI/2),v).material.side=THREE.DoubleSide;
    const J=[]; 
    if (jenis==='jari') { for (let i=0;i<36;i++) { const s=i%2?1:-1,a=i/36*TAU,b=a+((i>>1)%2?.75:-.75); J.push(batang([Math.cos(b)*3.4,Math.sin(b)*3.4,s*3.2],[Math.cos(a)*d,Math.sin(a)*d,s*.4],.16,.16,5)); } M(gabung(J),bahan('krom')); }
    else if (jenis==='cakram') { const g=new THREE.CylinderGeometry(d*C,d*C,2.6*C,40).rotateX(Math.PI/2); M(g,v); for (let i=0;i<6;i++) J.push(new THREE.CylinderGeometry(2*C,2*C,2.9*C,14).rotateX(Math.PI/2).translate(Math.cos(i*TAU/6)*d*.6*C,Math.sin(i*TAU/6)*d*.6*C,0)); M(gabung(J),bahan('plastik')); }
    else { const palang=(a,b,t)=>J.push(batang([Math.cos(a)*3,Math.sin(a)*3,0],[Math.cos(b)*(d+.5),Math.sin(b)*(d+.5),0],t*1.25,t,8)); 
      if (jenis==='palang') for (let i=0;i<5;i++) palang(i*TAU/5,i*TAU/5,1.7); else if (jenis==='cabang') for (let i=0;i<3;i++) { palang(i*TAU/3,i*TAU/3-.34,1.5); palang(i*TAU/3,i*TAU/3+.34,1.5); } else for (let i=0;i<5;i++) { palang(i*TAU/5-.35,i*TAU/5-.14,1.05); palang(i*TAU/5+.35,i*TAU/5+.14,1.05); } M(gabung(J),v); }
    M(new THREE.CylinderGeometry(3.8*C,3.8*C,9*C,20).rotateX(Math.PI/2),bahan('alu'));
    if (cakram) { const R=d*.6, L=[]; const s=new THREE.Shape(); s.absarc(0,0,R*C,0,TAU); const o=new THREE.Path(); o.absarc(0,0,R*.66*C,0,TAU,true); s.holes.push(o); for (let i=0;i<18;i++) { const a=i/18*TAU, h2=new THREE.Path(), e=R*(i%2?.78:.89); h2.absarc(Math.cos(a)*e*C,Math.sin(a)*e*C,.55*C,0,TAU,true); s.holes.push(h2); }
      M(new THREE.ExtrudeGeometry(s,{depth:.45*C,bevelEnabled:false,curveSegments:32}).translate(0,0,5*C),bahan('cakram')); for (let i=0;i<5;i++) L.push(batang([0,0,5.1],[Math.cos(i*TAU/5)*R*.72,Math.sin(i*TAU/5)*R*.72,5.1],.9,.7,6)); M(gabung(L),bahan('besi')); }
    else M(new THREE.CylinderGeometry(d*.42*C,d*.42*C,6.6*C,28).rotateX(Math.PI/2),bahan('aluGelap'));
    return G;
  }
  function mesin(tambah, m) {
    if (MATIC.includes(m)) {
      tambah(panel("M-9-7C-6-14 4-16 14-14L44-13C52-11 54-2 48 4C36 9 10 9-2 8C-9 6-11 0-9-7Z",5.5),'aluGelap').position.z=-8*C;
      tambah(panel("M2-9L40-9C46-7 46-1 42 2L4 4C-3 2-3-6 2-9Z",1.6,'',1),'alu').position.z=-14*C;
      tambah(gabung(Array.from({length:7},(_,i)=>batang([8+i*4.6,-7,-15.6],[6+i*4.6,1,-15.6],.5))),'besi');
      tambah(panel("M22-14L52-16L56 0L26 4Z",7),'aluGelap').position.z=3*C;
      tambah(gabung(Array.from({length:9},(_,i)=>new THREE.CylinderGeometry(6.4*C,6.4*C,.7*C,20).rotateZ(Math.PI/2).translate((52+i*1.7)*C,6*C,3*C))),'alu'); return;
    }
    const tidur=TIDUR.includes(m);
    tambah(panel(tidur?"M30-13C40-17 58-17 70-14L72 4C62 10 42 11 34 7C28 2 28-8 30-13Z":"M28-12C36-19 56-19 74-17L82-6L76 8C60 12 42 12 33 8C27 3 26-7 28-12Z",12),'aluGelap');
    for (const s of [-1,1]) { tambah(new THREE.CylinderGeometry(8.6*C,9.4*C,3.4*C,32).rotateX(s*Math.PI/2).translate(47*C,3*C,s*13*C),'alu'); tambah(new THREE.CylinderGeometry(6.2*C,7*C,2.6*C,28).rotateX(s*Math.PI/2).translate(65*C,2.5*C,s*12.6*C),'alu'); 
      tambah(gabung(Array.from({length:6},(_,i)=>new THREE.CylinderGeometry(.7*C,.7*C,.7*C,6).rotateX(Math.PI/2).translate((47+Math.cos(i*TAU/6)*7.4)*C,(3+Math.sin(i*TAU/6)*7.4)*C,s*14.8*C))),'krom'); }
    // blok silinder bersirip
    const a=tidur?[70,-7]:[66,-14], b=tidur?[99,-9]:m==='jago'?[72,-36]:[74,-46], n=tidur?11:12, L=[], dir=new THREE.Vector3(b[0]-a[0],-(b[1]-a[1]),0).normalize(), Q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),dir);
    for (let i=0;i<n;i++) { const t=i/(n-1)*.72, g=new THREE.BoxGeometry(17*C,.85*C,17*C); g.applyQuaternion(Q); g.translate(lin(a[0],b[0],t)*C,-lin(a[1],b[1],t)*C,0); L.push(g); } tambah(gabung(L),'alu'); tambah(batang(a,b,6.6,6.6,20),'aluGelap');
    const kp=new THREE.BoxGeometry(15*C,9*C,15*C,1,1,1); kp.applyQuaternion(Q); kp.translate(lin(a[0],b[0],.9)*C,-lin(a[1],b[1],.9)*C,0); tambah(kp,'aluGelap'); tambah(batang([lin(a[0],b[0],.86),lin(a[1],b[1],.86),7],[lin(a[0],b[0],.86),lin(a[1],b[1],.86),11],1.3),'krom');
    if (!tidur&&m!=='jago') { tambah(batang([64,-42,0],[50,-40,0],3.4),'karet'); tambah(new THREE.CylinderGeometry(3.6*C,3.6*C,9*C,18).rotateX(Math.PI/2).translate(51*C,38*C,0),'alu'); }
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
  function pengendara(g, K, st, T) {
    const G=new THREE.Group(), M=(geo,m)=>{const o=new THREE.Mesh(geo,typeof m==='string'?bahan(m):m);o.castShadow=true;G.add(o);return o};
    const baju=new THREE.MeshStandardMaterial({color:g.baju,roughness:.72}), helm=cat(g.helm), pg=K.pg, bh=[(pg[0]+st[0])/2+11,Math.min(pg[1],st[1])-22], kp=[bh[0]+15,bh[1]-13];
    const kk=[K.kk[0]+1,K.kk[1]-4], dx=kk[0]-pg[0], dy=kk[1]-pg[1], D=Math.min(76,Math.hypot(dx,dy)), h=Math.sqrt(Math.max(0,1600-(D/2)**2)), lt=[(pg[0]+kk[0])/2+dy*h/D,(pg[1]+kk[1])/2-dx*h/D];
    // badan: beberapa irisan lonjong
    const n=9, geo=new THREE.CylinderGeometry(1,1,1,22,n), pos=geo.attributes.position, ar=new THREE.Vector3(bh[0]-pg[0],-(bh[1]-pg[1]),0), pj=ar.length(); ar.normalize(); const tg=new THREE.Vector3(ar.y,-ar.x,0);
    for (let i=0;i<pos.count;i++) { const t=pos.getY(i)+.5, a=pos.getX(i), z=pos.getZ(i), tutupA=Math.min(1,.35+Math.sqrt(Math.max(0,Math.min(t,1-t)))*2.2), rx=lin(10.5,11.5,t)*tutupA, rz=(t<.5?lin(16,15,t*2):lin(15,20,(t-.5)*2))*tutupA, lk=Math.sin(t*Math.PI)*6, s=t*(pj+8)-4;
      pos.setXYZ(i,(pg[0]+ar.x*s+tg.x*(a*rx-lk))*C,(-pg[1]+ar.y*s+tg.y*(a*rx-lk))*C,z*rz*C); } geo.computeVertexNormals(); M(geo,baju);
    for (const s of [-1,1]) { const zl=T+4; M(kapsul([pg[0],pg[1]+1,s*8],[lt[0],lt[1],s*(zl+3)],7.6),'celana'); M(kapsul([lt[0],lt[1],s*(zl+3)],[kk[0]-3,kk[1]-2,s*(zl+2)],5.4),'celana'); 
      const sp=new THREE.CapsuleGeometry(3.8*C,14*C,6,12); sp.rotateZ(Math.PI/2); sp.scale(1,.85,1); sp.translate((kk[0]+4)*C,-(kk[1]+1.6)*C,s*(zl+2)*C); M(sp,'sepatu');
      const b=[bh[0]+1,bh[1]+4,s*17], tn=[st[0]-1,st[1]-2,s*27], sk=[(b[0]+tn[0])/2-7,(b[1]+tn[1])/2+7,s*29]; M(kapsul(b,sk,5),baju); M(kapsul(sk,tn,3.9),baju); M(new THREE.SphereGeometry(4.6*C,14,12).scale(1.1,1,1.25).translate(tn[0]*C,-tn[1]*C,tn[2]*C),'sarung'); }
    M(kapsul([bh[0]+5,bh[1]-2,0],[kp[0]-3,kp[1]+7,0],5),'kulit');
    const kepala=new THREE.Group(); kepala.position.copy(V(kp[0],kp[1]));
    const H=(geo,m)=>{const o=new THREE.Mesh(geo,typeof m==='string'?bahan(m):m);o.castShadow=true;kepala.add(o)};
    H(new THREE.SphereGeometry(13.6*C,36,26).scale(1.1,1,.92),helm); H(new THREE.SphereGeometry(13.9*C,32,18,Math.PI-1.12,2.24,1.12,.78).scale(1.1,1,.93),'visor'); H(new THREE.SphereGeometry(10*C,24,16).scale(1.02,.62,.98).translate(6.4*C,-7.6*C,0),helm); H(new THREE.BoxGeometry(5*C,1.1*C,8*C).translate(15.5*C,-7*C,0),'plastik');
    G.add(kepala); G.userData.kepala=kepala; return G;
  }
  // g sama dengan gambar 2D. Hasil: Group dengan userData {depan, belakang, goyang, orang}
  function semburan(ujung) { const api=new THREE.Group(); { const f=(r,l,c,o)=>{const q=new THREE.Mesh(new THREE.ConeGeometry(r*C,l*C,14,1,true).rotateZ(Math.PI/2).translate(-l/2*C,0,0),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));api.add(q)}; f(4,44,'#2f8cff',.75); f(2.3,24,'#d8f3ff',.95); } api.position.copy(V(...ujung)); api.rotation.z=-.25; api.visible=false; return api; }
  function jadiHantu(luar) { luar.traverse(o=>{ if (o.isMesh) { o.material=o.material.clone(); o.material.transparent=true; o.material.opacity=.32; o.material.depthWrite=false; o.castShadow=false; } }); }
  let huggerM=null;
  function buat(g, opsi={}) {
    if (typeof Matik3D!=='undefined'&&Matik3D.bisa(g.jenis)) return Matik3D.buat(g,opsi); // empat slot matic memakai siluet sendiri
    const m=RANGKA[g.jenis]?g.jenis:'cempreng', K=RANGKA[m], B={...BODI[m],cat:BODI[m].cat.map((d,i)=>(GANTI[m]||{})[i]||d),htm:m==='lincah'?[BODI[m].htm[0]]:BODI[m].htm}, W=LEBAR[m], r=jariRoda(m), rd=m==='lumpur'?34:r, WB=K.wb, lepas=g.bodi==='lepas', cvt=MATIC.includes(m), lv=g.knalpot||0, cp=g.ceper==='ya'?5:0;
    const luar=new THREE.Group(), poros=new THREE.Group(), badan=new THREE.Group(); luar.add(poros); poros.position.y=r*C; const kk={mount:0,tinggi:0,keras:5,...g.kaki}, mt=kk.mount, LP=WB+mt, miring=kk.tinggi/LP;
    // badan maju sejauh mounting; buntut naik/turun dengan memutar badan di as roda depan
    const engsel=new THREE.Group(); poros.add(engsel); engsel.position.set(LP*C,(rd-r)*C,0); engsel.rotation.z=-miring; engsel.add(badan); badan.position.set(-WB*C,-cp*C-(rd-r)*C,0);
    // letak as belakang dilihat dari badan (satuan 2D)
    const A=(()=>{ const c=Math.cos(miring), s=Math.sin(miring), dx=-LP, dy=-(rd-r); return [WB+dx*c-dy*s, -(dx*s+dy*c)-cp-(rd-r)] })(), PV=[42-mt,-5];
    const cacing=g.ban==='cacing', tb=cacing?4.2:{bongsor:9.5,kilat:9,lanang:9,ngebul:8.5,klasik:8,lumpur:9}[m]||7.2, buang=[];
    const tambah=(geo,mat,ke=badan)=>{const o=new THREE.Mesh(geo,typeof mat==='string'?bahan(mat):mat);o.castShadow=true;o.receiveShadow=true;ke.add(o);return o};
    const peta=teksturBodi(g), bodi=cat('#ffffff',{map:peta}), aks=cat(g.aksen), polos=cat(g.cat), garpu=new THREE.MeshPhysicalMaterial({color:warnaGarpu(g)||'#5c6067',metalness:.45,roughness:.3,clearcoat:.8}), pegas=g.warnaShock==='krom'?bahan('krom'):new THREE.MeshPhysicalMaterial({color:warnaShock(g),metalness:0,roughness:.5,clearcoat:.25,emissive:warnaShock(g),emissiveIntensity:.18}), rk=lepas?aks:'besi'; buang.push(peta,bodi,aks,polos,garpu);
    const jb=cacing?'halus':m==='lumpur'?'trail':'jalan', lebarBan={bongsor:12,kilat:13,lanang:12}[m]||tb*1.15, bl=roda(r,tb,g.velg,g.warnaVelg,!['cempreng','sepuh','gembul','lincah','klasik','asap'].includes(m),cacing?4.4:lebarBan,jb), dp=roda(rd,tb*.9,g.velg,g.warnaVelg,true,cacing?4:tb,jb); poros.add(bl,dp); dp.position.set(LP*C,(rd-r)*C,0);
    const fy=r-rd-cp;
    // lengan ayun dan rantai
    if (!cvt) { for (const s of [-1,1]) tambah(batang([...A,s*8.5],[...PV,s*7],2.3,2.8,12),['kilat','lanang','ngebul'].includes(m)?'alu':'besi');
      tambah(gabung([batang([A[0]+2,A[1]-5,-9.6],[44-mt,-10,-9.6],.7),batang([A[0]+2,A[1]+5,-9.6],[44-mt,3,-9.6],.7)]),'emas'); tambah(new THREE.CylinderGeometry(6.6*C,6.6*C,.6*C,28).rotateX(Math.PI/2).translate(A[0]*C,-A[1]*C,-9.6*C),'emas'); }
    tambah(batang([...A,-11],[...A,11],1.5),'krom');
    // garpu depan
    const kep=K.kep, pt=t=>[WB+(kep[0]-WB)*t,fy+(kep[1]-fy)*t], tg=m==='lumpur'?.55:.44;
    for (const s of [-1,1]) { const z=s*8.2, a=[...pt(0),z], b=[...pt(tg),z], c=[...pt(1.06),z]; tambah(batang(a,b,2.5,2.9,16),warnaGarpu(g)?garpu:'aluGelap'); tambah(batang(b,c,1.7,1.7,16),m==='kilat'||m==='lanang'?'emas':'krom'); }
    for (const t of [.86,1.04]) { const p=pt(t); tambah(new THREE.BoxGeometry(6*C,2.4*C,21*C).translate(p[0]*C,-p[1]*C,0),'besi'); }
    tambah(batang([WB,fy,-10],[WB,fy,10],1.4),'krom'); tambah(panel(`M${WB-15} ${fy-15}L${WB-7} ${fy-18}L${WB-4} ${fy-9}L${WB-12} ${fy-6}Z`,2.4,'',.8),'emas').position.z=6*C;
    // spatbor depan melengkung mengikuti ban
    if (m!=='lumpur') { const q=rd+3.4, lb=Math.max(6,tb+1.5), P=[]; for (let i=0;i<=8;i++) { const u=i/8*2-1; P.push(new THREE.Vector2((q-Math.abs(u)**2.4*4)*C,u*lb*C)); } for (let i=8;i>=0;i--) { const u=i/8*2-1; P.push(new THREE.Vector2((q-1.2-Math.abs(u)**2.4*4)*C,u*(lb-.7)*C)); }
      const f=new THREE.LatheGeometry(P,30,0,1.95); f.rotateX(Math.PI/2); f.rotateZ(2.42); const o=tambah(f,lepas?'plastik':polos); o.material=lepas?new THREE.MeshStandardMaterial({color:'#1b1c1f',roughness:.6,side:THREE.DoubleSide}):cat(g.cat,{side:THREE.DoubleSide,envMapIntensity:.42}); o.position.set(WB*C,-fy*C,0); for (const s of [-1,1]) tambah(batang([WB,fy,s*8],[WB-8,fy-q+3,s*(lb-1)],.9),'besi'); }
    // sokbreker
    const sb=['kilat','lanang','jago','lumpur','ngebul'].includes(m)?[[lin(A[0],PV[0],.5),lin(A[1],PV[1],.5)-4],[34,-36],[0]]:[[A[0]+2,A[1]-4],[13,-35],cvt?[-10]:[-10.5,10.5]];
    for (const z of sb[2]) { const [a,b]=sb; tambah(batang([...a,z],[...b,z],1.3),'krom'); tambah(batang([...a,z],[a[0]+(b[0]-a[0])*.4,a[1]+(b[1]-a[1])*.4,z],2),'besi'); const L=[],N=90; for (let i=0;i<=N;i++) { const t=i/N, q=t*TAU*7; L.push([a[0]+(b[0]-a[0])*(.1+t*.8)+Math.cos(q)*3.5,a[1]+(b[1]-a[1])*(.1+t*.8),z+Math.sin(q)*3.5]); } tambah(pipa(L,.62+kk.keras*.05,150,7),pegas); for (const [t,w] of [[.07,'alu'],[.93,'alu']]) tambah(batang([a[0]+(b[0]-a[0])*(t-.02),a[1]+(b[1]-a[1])*(t-.02),z],[a[0]+(b[0]-a[0])*(t+.02),a[1]+(b[1]-a[1])*(t+.02),z],4.5,4.5,18),w); }
    // rangka
    const R=(...L)=>L.forEach(([a,b,t,z=0])=>tambah(z?gabung([batang([...a,-z],[...b,-z],t),batang([...a,z],[...b,z],t)]):batang([...a,0],[...b,0],t),rk));
    if (cvt) R([kep,[96,-8],2.4],[[96,-8],[52,-3],1.7,8],[[52,-3],[40,-26],1.7,8],[[40,-26],[-22,-45],1.5,7]); else if (TIDUR.includes(m)||m==='jago') R([kep,[78,-28],3],[[78,-28],[44,-14],3],[[62,-20],[34,-34],1.6,7],[[34,-34],[-26,-48],1.5,7],[[40,-8],[18,-38],1.5,7]); else R([kep,[62,-47],2.8],[[62,-47],[34,-34],1.9,8],[[34,-34],[36,-4],2,9],[kep,[88,-18],2],[[88,-18],[72,6],1.7,6],[[38,-36],[-28,m==='asap'?-47:m==='lumpur'?-62:-60],1.5,6.5],[[34,-14],[4,-46],1.4,6.5]);
    tambah(batang([kep[0]+2,kep[1]-7,0],[kep[0]-1.5,kep[1]+7,0],3.2,3.2,18),rk);
    const gm=new THREE.Group(), kg=(a,b)=>tambah(a,b,gm); badan.add(gm); // mesin dan knalpot ikut mundur bersama mounting
    if (cvt) { gm.position.set(A[0]*C,-A[1]*C,0); gm.rotation.z=miring; } else gm.position.x=-mt*C;
    mesin(kg,m); const u0=knalpot(kg,m,lv,g), ujung=[u0[0]+(cvt?A[0]:-mt),u0[1]+(cvt?A[1]:0),u0[2]];
    // lengan mounting
    if (mt>0||cvt) for (const s of [-1,1]) { const p=cvt?[56,-5]:[78,-16], q=cvt?[50-mt,-8]:[72-mt,-13], z=s*(cvt?9.5:8.6); tambah(batang([...p,z],[...q,z],1.9,1.9,12),'krom'); if (!cvt) tambah(batang([48,-20,z],[46-mt,-12,z],1.7,1.7,12),'krom'); for (const e of [p,q]) tambah(new THREE.CylinderGeometry(2.6*C,2.6*C,2.4*C,16).rotateX(Math.PI/2).translate(e[0]*C,-e[1]*C,z*C),'aluGelap'); }
    // bodi
    if (!lepas) B.htm.forEach((d,i)=>tambah(panel(d,(W.htm[i]||[11])[0],'',1.4),'plastik')); else if (cvt) tambah(panel(B.htm[0],W.htm[0][0],'',1.4),'plastik');
    B.cat.forEach((d,i)=>{ if (lepas&&B.samping.includes(i)) return; const [w,t]=W.cat[i]; tambah(loft(d,w,t),bodi); });
    const jok=new THREE.MeshStandardMaterial({color:g.jok,roughness:.78}); tambah(loft(B.jok,W.jok*.92,'jok'),jok);
    // isian di antara jok, rangka, dan mesin supaya tidak kosong
    if (!cvt) { const F={cempreng:"M4-40L62-32L70-22L46-15L24-19L8-30Z",sepuh:"M4-40L62-32L70-22L46-15L24-19L8-30Z",jago:"M2-44L60-34L74-26L46-15L22-22L6-34Z",asap:"M4-46L52-42L48-20L30-16L14-26Z",lanang:"M6-52L56-44L52-24L30-16L14-28Z",ngebul:"M6-52L56-44L52-24L30-16L14-28Z",kilat:"M8-56L58-46L56-26L32-16L14-30Z",lumpur:"M10-58L56-52L52-32L34-18L18-30Z"}[m]; tambah(loft(F,8.5,''),'plastik'); }
    { // hugger: spatbor dalam di atas roda belakang
      const q=r+4.2, P=[], lw=Math.max(5,tb*.8); for (let i=0;i<=8;i++) { const u=i/8*2-1; P.push(new THREE.Vector2((q-Math.abs(u)**2.6*3)*C,u*lw*C)); } const h=new THREE.LatheGeometry(P,26,0,1.75).rotateX(Math.PI/2).rotateZ(2.55), o=tambah(h,'plastik'); o.material=huggerM||(huggerM=new THREE.MeshStandardMaterial({color:'#17181b',roughness:.62,side:THREE.DoubleSide})); o.position.set(A[0]*C,-A[1]*C+.012,0); }
    if (['cempreng','sepuh','jago','asap','gembul','lincah','klasik','bongsor'].includes(m)&&!lepas) { const y=K.lb[1]; tambah(pipa([[8,y+4,9],[2,y-1,12.5],[-14,y-4,13],[-30,y-5.5,11],[-38,y-6,5],[-39.5,y-6,0],[-38,y-6,-5],[-30,y-5.5,-11],[-14,y-4,-13],[2,y-1,-12.5],[8,y+4,-9]],1.05,60,10),m==='bongsor'||m==='jago'?'plastik':'alu'); }
    // pendingin air, standar samping, pijakan belakang, kabel
    if (['jago','lanang','kilat','ngebul'].includes(m)) { const g=new THREE.Group(); g.position.set(88*C,31*C,0); g.rotation.z=.2; badan.add(g); tambah(new THREE.BoxGeometry(3.4*C,19*C,17*C),'kisi',g); tambah(gabung(Array.from({length:12},(_,i)=>new THREE.BoxGeometry(3.8*C,.3*C,15.6*C).translate(0,(i-5.5)*1.5*C,0))),'alu',g); for (const s of [-1,1]) tambah(new THREE.BoxGeometry(4.4*C,19.6*C,1.8*C).translate(0,0,s*8.8*C),'aluGelap',g); }
    tambah(batang([44,4,-9],[30,15,-15],1,1,8),'besi'); if (!cvt) for (const s of [-1,1]) { tambah(batang([22,-20,s*8],[14,-10,s*12],1.1,.9,8),'aluGelap'); tambah(batang([14,-10,s*11],[14,-10,s*19],1.1,1.1,10),'karet'); }
    // buntut
    const lb=K.lb; tambah(new THREE.SphereGeometry(1,28,16).scale(5.5*C,2.9*C,6.6*C).translate((lb[0]+3)*C,-(lb[1]+.5)*C,0),'merah'); tambah(batang([lb[0]+7,lb[1]+3,0],[lb[0]-6,lb[1]+25,0],1.6),'plastik'); tambah(new THREE.BoxGeometry(1.4*C,20*C,10*C).rotateZ(-.4).translate((lb[0]+1)*C,-(lb[1]+13)*C,0),'plastik');
    const tp=teksturPelat(g.plat), pl=new THREE.Mesh(new THREE.PlaneGeometry(24*C,9*C),new THREE.MeshStandardMaterial({map:tp,roughness:.5,side:THREE.DoubleSide})); buang.push(tp); pl.rotation.set(0,-Math.PI/2,0); pl.position.set((lb[0]-6)*C,-(lb[1]+17)*C,0); badan.add(pl);
    for (const s of [-1,1]) { tambah(batang([lb[0]+4,lb[1]+4,s*4],[lb[0]+1,lb[1]+5,s*13],.7),'plastik'); tambah(new THREE.SphereGeometry(2.6*C,14,10).scale(1.5,.7,1).translate(lb[0]*C,-(lb[1]+5)*C,s*14*C),'sein'); }
    // lampu depan, kaca, setang
    const lampu=new THREE.Vector3();
    if (B.bulat) { const [x,y,q]=B.bulat; tambah(new THREE.SphereGeometry(q*1.08*C,28,18).scale(.95,1,1).translate((x-1)*C,-y*C,0),m==='asap'?'krom':polos); { const gb=new THREE.SphereGeometry(q*.98*C,36,18,0,TAU,0,Math.PI/2), pp=gb.attributes.position, uu=gb.attributes.uv; for (let i=0;i<pp.count;i++) uu.setXY(i,.5+pp.getX(i)/(q*.98*C)*.5,.5-pp.getZ(i)/(q*.98*C)*.5); gb.rotateZ(-Math.PI/2); gb.rotateX(Math.PI/2); gb.scale(.3,1,1); gb.translate((x+6.5)*C,-y*C,0); tambah(gb,'lampuBulat'); } tambah(new THREE.TorusGeometry(q*1.0*C,1*C,10,32).rotateY(Math.PI/2).translate((x+5.6)*C,-y*C,0),'krom'); lampu.copy(V(x+9,y)); }
    else { // lensa gelap mengikuti lekuk bodi, dengan proyektor dan garis LED di dalamnya
      const di={cempreng:2,jago:2,gembul:2,bongsor:1,lincah:1,ngebul:2,kilat:2}[m], b=[batasP(B.lampu,'x'),batasP(B.lampu,'y')], ym=(b[1][0]+b[1][1])/2, tg=(b[1][1]-b[1][0])/C; let wz, xd; const lw0=m==='lumpur'?9:9.5;
      if (di!==undefined&&!(lepas&&B.samping.includes(di))) { const [w,t]=W.cat[di], acu=B.cat[di]; tambah(tempel(B.lampu,acu,w,t),'lensa'); wz=(x,y)=>lebarBodi(acu,w,t,x,y); xd=y=>(selang(B.lampu,'y',y)||[0,b[0][1]])[1]; }
      else { const rumah=B.plat||B.lampu, lw=m==='lumpur'?9:9.5; if (B.plat||m==='lanang') tambah(loft(rumah,lw+1.5,'batok'),polos).position.x=-1.5*C; const o=tambah(loft(B.lampu,lw,'batok'),'lensa'); o.position.x=.4*C; wz=()=>lw*.62; xd=y=>(selang(B.lampu,'y',y)||[0,b[0][1]])[1]; }
      const susut=(k,dx,dy)=>{ const p=bentuk(B.lampu).getPoints(10), cx=(b[0][0]+b[0][1])/2+dx*(b[0][1]-b[0][0]), cy=ym+dy*(b[1][1]-b[1][0]); return p.map((q,n)=>(n?'L':'M')+((q.x-cx)*k+cx)/C+' '+(-((q.y-cy)*k+cy)/C)).join('')+'Z'; };
      if (di!==undefined&&!(lepas&&B.samping.includes(di))) { const [w,t]=W.cat[di], acu=B.cat[di]; tambah(uvKotak(tempel(susut(.68,.08,-.08),acu,w,t,.6)),'led'); }
      else { const o=tambah(uvKotak(loft(susut(.66,.55,-.1),lw0*.72,'batok')),'led'); o.position.x=1.3*C; }
      lampu.set(b[0][1],ym,0); }
    if (B.kaca&&!lepas) { tambah(kacaDepan(B.kaca,m==='bongsor'?15:12.5),'kaca'); }
    if (B.sein&&!lepas) { const [x,y]=B.sein.match(/-?\d*\.?\d+/g).map(Number); for (const s of [-1,1]) tambah(new THREE.SphereGeometry(2.8*C,16,12).scale(1,1.2,.8).translate((x-1)*C,-(y+4)*C,s*(cvt?10:8)*C),'sein'); }
    let st=K.st; if (g.setang==='jepit'&&!['kilat','ngebul'].includes(m)) st=[st[0]+4,st[1]+8];
    tambah(pipa([[st[0]-3,st[1]+1,-34],[st[0]+2,st[1],-22],[kep[0]-3,st[1]+(g.setang==='jepit'?0:4),-7],[kep[0]-3,st[1]+(g.setang==='jepit'?0:4),7],[st[0]+2,st[1],22],[st[0]-3,st[1]+1,34]],1.25,40,10),'besi'); tambah(batang([kep[0]-1,kep[1]-3,0],[kep[0]-3,st[1]+3,0],2),'besi');
    for (const s of [-1,1]) { tambah(batang([st[0],st[1]+.4,s*24],[st[0]-3.4,st[1]+1.1,s*36],2,2.1,16),'karet'); tambah(pipa([[st[0]+3,st[1]+1,s*20],[st[0]+6,st[1]+2,s*26],[st[0]+2,st[1]+3,s*36]],.6,16,6),'krom'); tambah(new THREE.BoxGeometry(4*C,4*C,5*C).translate((st[0]+2)*C,-st[1]*C,s*20*C),'plastik');
      if (g.setang!=='jepit') { tambah(pipa([[st[0]+2,st[1],s*19],[st[0]+4,st[1]-9,s*24],[st[0]+3,st[1]-15,s*30]],.6,14,8),'besi'); tambah(new THREE.SphereGeometry(5.4*C,22,14).scale(.42,.72,1.25).translate((st[0]+3)*C,-(st[1]-19)*C,s*32*C),'plastik'); tambah(new THREE.CircleGeometry(4.6*C,24).scale(1.3,.72,1).rotateY(-Math.PI/2).translate((st[0]+.55)*C,-(st[1]-19)*C,s*32*C),'cermin'); }
      tambah(batang([K.kk[0],K.kk[1],s*9],[K.kk[0],K.kk[1],s*(cvt?12:20)],1.3),'karet'); }
    // spidometer
    { const g=new THREE.Group(); g.position.set((st[0]+(cvt||TIDUR.includes(m)?8:10))*C,-(st[1]-(cvt||TIDUR.includes(m)?1.5:3.5))*C,0); g.rotation.z=.75; badan.add(g); tambah(new THREE.CylinderGeometry(1,1,2.6*C,28).scale(4.4*C,1,8*C),'plastik',g); tambah(new THREE.CylinderGeometry(1,1,.3*C,28).scale(3.5*C,1,6.8*C).translate(0,1.4*C,0),'layar',g); }
    tambah(pipa([[st[0]+3,st[1]+2,21],[kep[0]+8,st[1]+8,14],[kep[0]+9,kep[1]+8,11],[pt(.4)[0]-3,pt(.4)[1],10.5],[WB-10,fy-14,8.5]],.42,40,6),'karet'); tambah(pipa([[st[0]+3,st[1]+2,-21],[kep[0]+8,st[1]+7,-14],[kep[0]+4,kep[1]+6,-8],[74,-30,-6]],.42,40,6),'karet');
    if (g.neon&&g.neon!=='mati') { const n=new THREE.Mesh(new THREE.PlaneGeometry(2.1,1.3),new THREE.MeshBasicMaterial({color:g.neon,map:glow(),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false})); n.rotation.x=-Math.PI/2; n.position.set(LP/2*C,.012,0); luar.add(n); for (const s of [-1,1]) { const t=new THREE.Mesh(batang([44,10,s*7],[84,10,s*7],.7),new THREE.MeshBasicMaterial({color:g.neon})); badan.add(t); } }
    let org=null; if (opsi.orang) { org=pengendara(g,K,st,cvt?9:12); badan.add(org); }
    const api=semburan(ujung); badan.add(api);
    if (opsi.hantu) jadiHantu(luar);
    Object.assign(luar.userData,{depan:dp,belakang:bl,poros,badan,orang:org,api,lampu,r:r*C,rd:rd*C,wb:LP*C,buang,mata:org?org.userData.kepala.position.clone():null});
    return luar;
  }
  let gl_=null; function glow() { if (gl_) return gl_; const c=document.createElement('canvas'); c.width=c.height=128; const x=c.getContext('2d'), q=x.createRadialGradient(64,64,2,64,64,64); q.addColorStop(0,'rgba(255,255,255,1)'); q.addColorStop(.4,'rgba(255,255,255,.4)'); q.addColorStop(1,'rgba(255,255,255,0)'); x.fillStyle=q; x.fillRect(0,0,128,128); return gl_=new THREE.CanvasTexture(c); }
  function lepaskan(o) { const tetap=new Set([huggerM,...Object.values(BAHAN),...Object.values(BAN)]), geo=new Set(simpan.values()); o.traverse(q=>{ if (q.isMesh) { if (!geo.has(q.geometry)) q.geometry.dispose(); if (!tetap.has(q.material)) q.material.dispose(); } }); (o.userData.buang||[]).forEach(q=>q.dispose()); }
  return {buat, lepaskan, glow, gabung, batang, C, get detail(){return detail}, set detail(v){detail=v}, alat:{C,V,pipa,batang,gabung,panel,halus,bahan,cat,roda,knalpot,pengendara,teksturBodi,teksturPelat,simpan,semburan,jadiHantu}};
})();
