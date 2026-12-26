// Tajam 160: matic sporty gambot dengan spine tengah tinggi. Desain sendiri, tanpa merek, logo, atau badge pabrikan.
// Koordinat rancangan (meter): Y = 0 lantai di bawah as depan, +Z ke depan, +X kanan. Di bawah semuanya dalam cm terhadap as belakang:
//   x = (Z + 1,350) x 100, y = Y x 100 - 26,5, z = X x 100. Pipa, panel, dan titik rangka memakai y ke bawah, irisan bodi memakai y ke atas.
const Tajam3D = (() => {
  const ID = 'tajam_160', WB = 135, R = 26.5, RD = 26.5, LABEL = 'Matic sporty gambot, spine tengah';
  const BAN = {depan:8.9, belakang:11.3, cacing:[4, 4.4]};              // parameter lebar: hasil jadi 110 mm dan 140 mm
  // Panel bersudut: tiap baris = [x, lalu pasangan tinggi dan setengah lebar dari garis tengah atas ke garis tengah bawah].
  // Sudut penampang tetap tajam, sedangkan arah memanjangnya melengkung halus. Titik v = nomor sudut (0, 1, 2 ...), pecahan berarti di antaranya.
  const S = {
    hidung: [[96,73,0,71.6,7.4,56,20.6,43,22.6,36,18,36,0],[106,75.6,0,73,8.2,55.8,21.8,43.4,23.8,36.6,18.6,36.6,0],[118,67.6,0,65.2,8.2,54,21.6,43.4,22.6,37.2,15.8,37.2,0],[130,58.8,0,56.4,7.4,50.8,18.6,43,18,38,11.8,38,0],[140,51.6,0,49.6,5.6,46.6,13,42,12,38.8,7.6,38.8,0],[148.6,44.6,0,43.8,2.2,42.8,4.4,40.6,4.2,39.2,2.6,39.2,0]],
    dagu:   [[95,38,0,38,17,31,15,20,11,20,0],[108,38,0,38,17,31.6,14.6,25,9.6,25,0],[122,39,0,39,14,34.4,11.6,30.6,7.4,30.6,0],[137,40.4,0,40.4,8,38,6,36.4,3.4,36.4,0]],
    batok:  [[89,84,0,84,5.6,81.4,8.6,77.4,6.4,76.4,0],[96,88,0,87.4,7.4,82.6,13,76.4,9.6,75,0],[104,87.4,0,86.4,6.8,81.8,11.6,76.4,8,75.4,0],[111.6,81.6,0,81,3,79.4,5.2,77.4,3.4,77,0]],
    buritan:[[-14.6,62.6,0,62.6,3.4,61.4,5.2,58.6,3.4,58.2,0],[-4,58.8,0,58.8,9.6,56.6,13.8,50.6,9.6,49.4,0],[10,55,0,55,13.4,51.4,19.4,42.6,15.4,41.4,0],[30,50.6,0,50.6,14.6,45,23,33.6,19.6,32.6,0],[50,48.2,0,48.2,14,39.6,22.4,27.4,19.4,26.6,0],[65,43.6,0,43.6,8,37.6,14.6,29.4,13.4,29,0]],
    perut:  [[5,47,0,47,13,43,14,38,10,37,0],[19,43,0,43,16.6,34,18.4,25,13.6,24,0],[36,37,0,37,18.4,23,21,9,17.4,7,0],[52,34,0,34,17,17,21.4,0,18.6,-3,0],[69,34,0,34,12.4,19,14.2,2,13.6,-1,0]],
    spine:  [[48,46,0,46,8,37,13.4,5,14,4,0],[56,41.4,0,41.4,7.6,31.4,13.2,3,14,2,0],[67,37.8,0,37.8,7,27.6,13,1,14,0,0],[79,37.2,0,37.2,7,26.6,13,1,14,0,0],[90,40.4,0,40.4,7.2,29.6,13.2,2,14,1,0],[98,47,0,47,7.4,35.6,13.4,5,14,4,0],[105,57,0,57,7,44,12.6,9,13,8,0]],
    rok:    [[37,10,0,10,15,4.6,19.4,-3,15.4,-4,0],[52,10.4,0,10.4,21.4,4.6,23.8,-5.6,18.4,-6.6,0],[74,10,0,10,22.4,3.4,24.4,-7,18.6,-8,0],[90,11,0,11,21.4,3.6,23.6,-7.4,17.6,-8,0],[99,13,0,13,17,5,19.4,-5,14,-6,0]]
  };
  // sayap tameng (satu sisi): tinggi, lalu tepi belakang, punggung lipatan, tepi depan (x, z)
  const SAYAP = [[-8,89,16.4,94,18,97.6,15.2],[1,89.4,19.8,101,22.8,108.6,17.8],[13,93.4,21.6,106,24.6,113.4,19],[25,95.6,22.4,110,25.2,119.4,19.4],[35,96.4,22.4,113.4,24.8,126.4,18],[42.6,97,21.6,115,24,130,17]];
  // bumerang di bodi tengah: lengan belakang di sisi mesin, siku di belakang pijakan, lengan depan naik menempel ke spine. [x, y, z, tebal pita]
  const BUMERANG = [[12,43.6,18.4,2],[27,33.6,21.4,5.6],[43,22.6,23,7.6],[53,16.6,22.6,8.4],[61,15.6,18.6,7.6],[72,20,14.4,6.4],[84,27,14.4,5.2],[96,36.4,14.6,2.4]];
  const X = {
    pijak: {nb:4, nt:8, sh:.5, i:[[45,6,13,17],[56,3,13.5,22],[82,3,13.5,22],[92,5,14.5,19]]}, // pijakan kaki Y 0,40
    jok:   {nb:4, nt:3, sh:.55, i:[[68,40.6,45,7],[60,43.8,50.4,13],[47,46.8,52,16.4],[33,48.8,52.4,17],[24,50,54.4,16.2],[17,51.4,58.6,15],[7,54.6,60,13],[-3,58,61.6,9.6],[-10,60.4,62.8,5]]}
  };
  const Y = { dalam: {nf:5, sh:.4, i:[[4,88,95,13],[20,89,97,18],[34,90,99,20.4],[50,93,101,18],[66,96,103,10]]} };
  const KACA = [[66,121,8],[74,117.6,8.6],[81,113.4,7.4],[87.4,109,4.4]];
  // tempelan mengikuti permukaan panel: [sub-grup, panel, bahan, tepi atas [[x, v], ...], tepi bawah, tebal]
  const HIAS = [
    ['frontMask','hidung','lensa',[[113,2.14],[125,2.04],[135,2.05],[145,2.24]],[[118,2.62],[127,2.92],[135,3],[143,2.86]],.5],
    ['frontMask','hidung','led',[[118,2.27],[126.4,2.18],[135,2.22],[142.6,2.38]],[[121,2.52],[128,2.76],[135,2.82],[141.4,2.72]],.8],
    ['frontMask','hidung','lampu',[[109,1.98],[122,1.87],[134,1.85],[145,1.87]],[[111,2.07],[122,1.97],[134,1.95],[144.6,2]],.7],
    ['frontMask','hidung','plastik',[[104,0],[114,0],[124,0],[136,0]],[[104,1.02],[114,1.02],[124,.9],[134,.1]],.5],
    ['frontMask','hidung','aks',[[99,2.3],[106,2.3],[113,2.36]],[[99,2.52],[107,2.5],[113,2.4]],.5],
    ['frontMask','hidung','kisi',[[126,4.08],[133,4.08],[140,4.08]],[[124,5],[132,5],[139,5]],.4],
    ['frontFork','batok','plastik',[[94,0],[101,0],[108.6,0]],[[92.6,1],[101,1.1],[108.6,.6]],.4],
    ['frontFork','batok','aks',[[96,2.1],[102,2.1],[108,2.1]],[[97.4,2.4],[103,2.36],[108,2.2]],.4],
    ['bodyShell','buritan','aks',[[-6,2.14],[8,2.14],[24,2.14],[40,2.2]],[[0,2.3],[10,2.4],[25,2.48],[34,2.5]],.5],
    ['bodyShell','buritan','plastik',[[4,2.62],[16,2.6],[28,2.58],[42,2.62]],[[7,2.94],[17,2.94],[28,2.92],[38,2.86]],.4],
    ['bodyShell','buritan','merah',[[-14.4,1.1],[-9,1.14],[-3,1.3],[4,1.62]],[[-14.4,2],[-9,1.96],[-3,1.94],[4,1.78]],.5],
    ['bodyShell','perut','kisi',[[26,2.1],[36,2.1],[46,2.12]],[[29,2.5],[38,2.72],[48,2.76]],.5],
    ['deckOrSpine','rok','cat',[[44,2.06],[58,2.06],[76,2.06],[95,2.1]],[[50,2.34],[62,2.52],[77,2.56],[93,2.3]],.6],
    ['deckOrSpine','spine','cat',[[60,0],[72,0],[84,0],[97,0]],[[57,.5],[72,1.02],[84,1.02],[100,1.02]],.5],
    ['deckOrSpine','spine','aluGelap',[[56,1.1],[68,1.1],[82,1.1],[96,1.1]],[[58,1.4],[68,1.5],[82,1.5],[94,1.36]],.4] ];

  // ---------- pembangun panel bersudut ----------
  const cincin = (A, x) => { const {mulus}=Matik3D.alat, L=[]; for (let k=1;k<A[0].length;k+=2) L.push([mulus(A,x,k),mulus(A,x,k+1)]); return L; };
  function loft(n) { const {simpan,kulit,rapat}=Matik3D.alat, A=S[n], bagi={hidung:4,buritan:3,batok:2}[n]||1; return simpan('T'+n, () => { const N=rapat(20), a=A[0][0], b=A[A.length-1][0], L=[];
    for (let i=0;i<=N;i++) { const x=a+(b-a)*i/N, q=cincin(A,x), h=q.flatMap(([y,z],j)=>j<q.length-1&&bagi>1?Array.from({length:bagi},(_,k)=>[y+(q[j+1][0]-y)*k/bagi,z+(q[j+1][1]-z)*k/bagi]):[[y,z]]); L.push([...h.map(([y,z])=>[x,y,z]), ...h.slice(1,-1).reverse().map(([y,z])=>[x,y,-z])]); } return kulit(L,.36); }); }
  // titik pada permukaan panel. Garis tengah (v = 0) boleh menjadi awal tempelan
  function titik(A, x, v, t) { const h=cincin(A,x), i=Math.min(h.length-2,Math.floor(v)), f=v-i, p=h[i], q=h[i+1], dy=q[0]-p[0], dz=q[1]-p[1], l=Math.hypot(dy,dz)||1; return [x, p[0]+dy*f+dz/l*t, p[1]+dz*f-dy/l*t]; }
  function tempel(n, P, Q, t) { const {simpan,mulus,rapat}=Matik3D.alat, {C,halus}=Motor3D.alat; return simpan('U'+n+JSON.stringify([P,Q,t]), () => { const A=S[n], NX=rapat(16), NY=6, pos=[], uv=[], K=L=>L.map(([x,v],i)=>[i,x,v]), a=K(P), b=K(Q), m=P.length-1;
    const T=(i,j)=>{ const u=i/NX*m, f=j/NY, x=mulus(a,u,1)*(1-f)+mulus(b,u,1)*f, v=mulus(a,u,2)*(1-f)+mulus(b,u,2)*f; return titik(A,x,v,(i===0||i===NX||(j===0&&v>.01)||j===NY)?-.12:t); };
    for (const s of [1,-1]) for (let i=0;i<NX;i++) for (let j=0;j<NY;j++) { const k=[[i,j],[i+1,j],[i,j+1],[i+1,j],[i+1,j+1],[i,j+1]].map(([x,y])=>[T(x,y),x/NX,1-y/NY]); if (s>0) k.reverse(); for (const [p,x,y] of k) { pos.push(p[0]*C,p[1]*C,p[2]*s*C); uv.push(x,y); } }
    const o=new THREE.BufferGeometry(); o.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); o.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2)); return halus(o,.4); }); }
  const pasangan = (kunci, f) => { const {simpan,kulit}=Matik3D.alat; return [1,-1].map(s=>simpan('T'+kunci+s, () => kulit(f().map(L=>L.map(([x,y,z])=>[x,y,z*s])),.36))); };
  const sayap = () => pasangan('sayap', () => { const {mulus,rapat}=Matik3D.alat, N=rapat(16), L=[]; for (let i=0;i<=N;i++) { const y=SAYAP[0][0]+(SAYAP[SAYAP.length-1][0]-SAYAP[0][0])*i/N, q=k=>mulus(SAYAP,y,k); L.push([[q(1),y,q(2)-4],[q(1),y,q(2)],[q(3),y,q(4)],[q(5),y,q(6)],[q(5)-2,y,q(6)-3]]); } return L; });
  // lubang angin di sayap, menempel pada permukaannya. Tiap baris: tinggi, awal dan akhir (0 = tepi belakang, 1 = punggung lipatan)
  const lubang = () => pasangan('lubang', () => { const {mulus,rapat}=Matik3D.alat, B=[[6,.5,.62],[15,.34,.86],[25,.3,.9],[33,.62,.9]], N=rapat(10), L=[]; for (let i=0;i<=N;i++) { const y=6+27*i/N, q=k=>mulus(SAYAP,y,k), P=(f,d)=>[q(1)+(q(3)-q(1))*f,y,q(2)+(q(4)-q(2))*f+d], a=mulus(B,y,1), b=mulus(B,y,2); L.push([P(a,-.6),P(a,.5),P(b,.5),P(b,-.6)]); } return L; });
  // pita berpunggung sepanjang jalur bumerang. k = bagian lebar yang dipakai, naik = tonjolan
  const pita = (k, naik, dari=0, sampai=1) => pasangan('pita'+[k,naik,dari,sampai], () => { const {mulus,rapat}=Matik3D.alat, B=BUMERANG.map((p,i)=>[i,...p]), N=rapat(30), m=BUMERANG.length-1, L=[], P=u=>[1,2,3,4].map(j=>mulus(B,u,j));
    for (let i=0;i<=N;i++) { const u=m*(dari+(sampai-dari)*i/N), a=P(Math.max(0,u-.05)), b=P(Math.min(m,u+.05)), [x,y,z,w]=P(u), l=Math.hypot(b[0]-a[0],b[1]-a[1]), nx=-(b[1]-a[1])/l*w*k/2, ny=(b[0]-a[0])/l*w*k/2; L.push([[x+nx,y+ny,z-3],[x+nx,y+ny,z+naik-.8],[x+nx*.2,y+ny*.2,z+naik+.8],[x-nx,y-ny,z+naik-.8],[x-nx,y-ny,z-3]]); } return L; });
  // spatbor berpunggung lipatan di atas roda: jari-jari, sudut mulai, sudut akhir (rad), setengah lebar, ujung meruncing
  const spatbor = (r, a0, a1, w, runcing) => { const {simpan,kulit,rapat}=Matik3D.alat; return simpan('T'+[r,a0,a1,w,runcing]+'sp', () => { const N=rapat(26), L=[]; for (let i=0;i<=N;i++) { const f=i/N, a=a0+(a1-a0)*f, k=runcing?Math.min(1,.42+f*2.6):1, h=[[0,0],[-1.1,.62],[-4.4,1],[-5.4,.94],[-2.3,.56],[-1.3,0]].map(([d,z])=>[r+d,z*w*k]), T=([q,z])=>[Math.cos(a)*q,Math.sin(a)*q,z]; L.push([...h.map(T),...h.slice(1,-1).reverse().map(([q,z])=>T([q,-z]))]); } return kulit(L,.36); }); };

  function buat(g, opsi={}) {
    const {C,V,pipa,batang,gabung,panel,bahan,cat,knalpot,pengendara,teksturBodi,teksturPelat,semburan,jadiHantu,ringkas,racik,remBelakang,garpuModif,adaTabung,tabungShock,spionBulat,isiKolong}=Motor3D.alat, {badanX,tamengY,visor,kulit,rapat}=Matik3D.alat, K=RANGKA[ID];
    const xx=copot(g), lepas=xx.apa, lv=g.knalpot||0, cp=g.ceper==='ya'?5:0, cacing=g.ban==='cacing', kk={mount:0,tinggi:0,keras:5,...g.kaki}, mt=kk.mount, LP=WB+mt, miring=kk.tinggi/LP, buang=[];
    // poros (as belakang) > engsel (as depan) > badan. Kedua roda menempel di poros, jadi ban tetap di lantai saat ceper atau buntut naik
    const luar=new THREE.Group(), poros=new THREE.Group(), engsel=new THREE.Group(), badan=new THREE.Group(); luar.add(poros); poros.position.y=R*C; poros.add(engsel); engsel.position.set(LP*C,(RD-R)*C,0); engsel.rotation.z=-miring; engsel.add(badan); badan.position.set(-WB*C,(-cp-(RD-R))*C,0);
    const cs=Math.cos(miring), sn=Math.sin(miring), dx=-LP, dy=-(RD-R), A=[WB+dx*cs-dy*sn, -(dx*sn+dy*cs)-cp-(RD-R)], fy=R-RD-cp, kep=K.kep; // A = as belakang dilihat dari badan, y ke bawah

    // ---------- rig: sub-grup terpisah, poros di engsel aslinya ----------
    const grup={}, rig={}, wadah=(n,x,y,z=0,putar=0,X0=x,Y0=y)=>{ const a=new THREE.Group(), b=new THREE.Group(); a.name=n; a.position.set(x*C,y*C,z*C); a.rotation.z=putar; b.position.set(-X0*C,-Y0*C,-z*C); a.add(b); badan.add(a); grup[n]=b; rig[n]=a; };
    const SA=[20,45.5], SB=[A[0]+10,-A[1]+8.5], baut=[50,9]; // sokbreker: Y 0,35 s.d. 0,72, Z -1,25 s.d. -1,15. Lalu baut mounting mesin
    wadah('bodyShell',0,32); wadah('frontMask',100,46); wadah('deckOrSpine',76,14); wadah('seat',66,43); wadah('frontFork',kep[0],-kep[1]); wadah('rearShock',SA[0],SA[1]); wadah('buntut',-10,52);
    for (const [n,z] of [['swingarmOrCvtCase',-12],['exhaust',15],['mesin',0]]) wadah(n, A[0]+baut[0]*cs-baut[1]*sn, -A[1]+baut[0]*sn+baut[1]*cs, z, miring, ...baut); // CVT, roda, dan knalpot mundur bersama as belakang
    const peta=teksturBodi(g,[]), bodi=cat('#ffffff',{map:peta}), polos=cat(g.cat), aks=cat(g.aksen), garpu=new THREE.MeshPhysicalMaterial({color:warnaGarpu(g)||'#33363b',metalness:.45,roughness:.36,clearcoat:.6}), pegas=g.warnaShock==='krom'?bahan('krom'):new THREE.MeshPhysicalMaterial({color:warnaShock(g),metalness:0,roughness:.5,clearcoat:.25,emissive:warnaShock(g),emissiveIntensity:.18}), kulitJok=new THREE.MeshStandardMaterial({color:g.jok,roughness:.78}); buang.push(peta,bodi,polos,aks,garpu,kulitJok);
    const Q=racik(g,buang), MT={bodi,cat:polos,aks,jok:kulitJok}, asap=new THREE.MeshPhysicalMaterial({color:'#11171b',roughness:.08,clearcoat:1,transparent:true,opacity:.86,side:THREE.DoubleSide}), pas=(geo,mat,ke)=>{ const o=new THREE.Mesh(geo,typeof mat==='string'?MT[mat]||bahan(mat):mat); o.castShadow=o.receiveShadow=true; grup[ke].add(o); return o; }, tab=(x,y,z,r1,r2,t,seg=28)=>new THREE.CylinderGeometry(r1*C,r2*C,t*C,rapat(seg)).rotateX((z<0?-1:1)*Math.PI/2).translate(x*C,y*C,z*C), rk=Q.pakai('warnaRangka',lepas?aks:'besi');

    // ---------- roda ring 14. Ban cacing mengecilkan lebar ban dan velg di titik as yang sama ----------
    const jenisBan=cacing?'halus':'jalan', bl=Q.belakang(R,cacing?4.4:8.7,cacing?BAN.cacing[1]:BAN.belakang,jenisBan), dp=Q.depan(RD,cacing?4.2:8.5,true,cacing?BAN.cacing[0]:BAN.depan,jenisBan); bl.name='rearWheel'; dp.name='frontWheel'; poros.add(bl,dp); dp.position.set(LP*C,(RD-R)*C,0); rig.rearWheel=bl; rig.frontWheel=dp;

    // ---------- frontFork: garpu, spatbor, setang, batok, spion runcing ----------
    const pt=t=>[WB+(kep[0]-WB)*t,fy+(kep[1]-fy)*t];
    for (const s of [-1,1]) { const z=s*8.8; if (garpuModif(pas,g,pt,z,warnaGarpu(g)?garpu:null)) continue; pas(batang([...pt(0),z],[...pt(.46),z],2.8,3.2,rapat(18)),garpu,'frontFork'); pas(batang([...pt(.46),z],[...pt(.86),z],1.9,1.9,rapat(14)),'krom','frontFork'); pas(batang([...pt(-.02),z],[...pt(.05),z],3.5,3.2,rapat(18)),'aluGelap','frontFork'); }
    { const p=pt(.86); pas(new THREE.BoxGeometry(6.4*C,3*C,22*C).translate(p[0]*C,-p[1]*C,0),'aluGelap','frontFork'); pas(batang([...p,0],[kep[0]-2,kep[1]-22,0],2.6,2.4,rapat(16)),rk,'frontFork'); }
    pas(batang([WB,fy,-11.4],[WB,fy,11.4],1.4),'krom','frontFork'); pas(panel(`M${WB-16} ${fy-14}L${WB-8} ${fy-18}L${WB-4} ${fy-9}L${WB-12} ${fy-5}Z`,2.4,'',.8),Q.kaliper,'frontFork').position.z=6.2*C;
    if (!xx.spatborD) { pas(spatbor(RD+4,.62,2.62,7.8,1),g.bodi==='lepas'?'plastik':'cat','frontFork').position.set(WB*C,-fy*C,0); for (const s of [-1,1]) pas(batang([WB-4,fy-RD+1,s*6.6],[pt(.4)[0],pt(.4)[1],s*8],.9),'plastik','frontFork'); }
    if (!xx.batok) pas(loft('batok'),'cat','frontFork');
    let st=K.st; const jepit=g.setang==='jepit'; if (jepit) st=[st[0]+4,st[1]+6]; const S=35;
    pas(pipa([[st[0]-4,st[1]+1.4,-S],[st[0]+1,st[1],-S*.62],[kep[0]-6,st[1]+(jepit?0:2),-7],[kep[0]-6,st[1]+(jepit?0:2),7],[st[0]+1,st[1],S*.62],[st[0]-4,st[1]+1.4,S]],1.25,rapat(36),8),'besi','frontFork');
    const daun=(k,t)=>{ const q=new THREE.Shape(); [[-4.6,-1.6],[2.4,-3.4],[9.6,-1.4],[14.4,4.4],[5,5.2],[-3.4,3.4]].forEach(([a,b],i)=>q[i?'lineTo':'moveTo'](a*k*C,b*k*C)); q.closePath(); return t?new THREE.ExtrudeGeometry(q,{depth:t*C,bevelEnabled:true,bevelSize:.5*C,bevelThickness:.5*C,bevelSegments:2}):new THREE.ShapeGeometry(q); }; // daun spion runcing ke luar, bidang z-y
    for (const s of [-1,1]) { pas(batang([st[0]-.6,st[1]+.5,s*S*.7],[st[0]-4.4,st[1]+1.5,s*(S+2)],2,2.1,rapat(16)),Q.grip,'frontFork'); pas(tab(st[0]-4.6,-st[1]-1.6,s*(S+3),1.7,1.7,2,14),'aluGelap','frontFork'); pas(pipa([[st[0]+3,st[1]+1,s*S*.58],[st[0]+5.6,st[1]+2,s*S*.78],[st[0]+1.4,st[1]+3,s*(S+2)]],.6,rapat(14),6),Q.handel,'frontFork'); pas(new THREE.BoxGeometry(5*C,4.6*C,5.4*C).translate((st[0]+2)*C,-st[1]*C,s*S*.57*C),'plastik','frontFork');
      if (spion(g)==='standar') { const z=S*.5, o=[st[0]+4,-(st[1]-14)]; pas(pipa([[st[0]+4,st[1]-1,s*z],[st[0]+7,st[1]-7,s*(z+4)],[st[0]+5,st[1]-13.4,s*(z+9)]],.75,rapat(12),6),'plastik','frontFork');
        const pose=q=>{ if (s<0) q.scale(-1,1,1); q.rotateY(-Math.PI/2); return q; }; // sumbu lokal x menjadi arah luar motor
        const a=pose(daun(1,1.6)); if (s<0) { const p=a.attributes.position.array; for (let i=0;i<p.length;i+=9) for (let j=0;j<3;j++) { const t=p[i+3+j]; p[i+3+j]=p[i+6+j]; p[i+6+j]=t; } a.computeVertexNormals(); } pas(a.translate(o[0]*C,o[1]*C,s*(z+9)*C),'plastik','frontFork');
        const b=pose(daun(.84,0)); b.computeVertexNormals(); const m=pas(b.translate((o[0]-2.3)*C,(o[1]+.2)*C,s*(z+9.4)*C),kaca2(),'frontFork'); m.castShadow=false; } }
    if (spion(g)==='bulat') spionBulat(pas,st,S,'frontFork');
    pas(batang([94,-86.6,0],[kep[0]-6,st[1]+(jepit?0:2),0],1.1,1.1,8),'aluGelap','frontFork');
    { const d=new THREE.Group(); d.position.set(94*C,87.6*C,0); d.rotation.z=.6; grup.frontFork.add(d); for (const [h,a,b,y,w] of [[2.4,4.4,9.4,0,'plastik'],[.3,3.4,8,1.3,'layar']]) d.add(new THREE.Mesh(new THREE.CylinderGeometry(1,1,h*C,rapat(24)).scale(a*C,1,b*C).translate(0,y*C,0),bahan(w))); }
    pas(pipa([[st[0]+3,st[1]+2,S*.56],[kep[0]+1,st[1]+12,12],[kep[0]+1,kep[1]+9,10],[pt(.4)[0]-3,pt(.4)[1],11.4],[WB-11,fy-13,9]],.42,rapat(34),5),'karet','frontFork');

    // ---------- deckOrSpine: terowongan tengah, pijakan kiri-kanan, rangka bawah ----------
    pas(loft('spine'),'plastik','deckOrSpine'); pas(badanX(X.pijak),'plastik','deckOrSpine');
    pas(gabung([-1,1].flatMap(s=>Array.from({length:4},(_,i)=>new THREE.BoxGeometry(30*C,.6*C,1.1*C).translate(74*C,13.7*C,s*(15.6+i*1.8)*C)))),'karet','deckOrSpine');
    if (!xx.dek) { pas(loft('rok'),'plastik','deckOrSpine'); for (const o of pita(1,1)) pas(o,'cat','deckOrSpine'); for (const o of pita(.34,1.9,.1,.94)) pas(o,aks,'deckOrSpine'); pas(new THREE.CylinderGeometry(3.6*C,4*C,1.6*C,rapat(22)).translate(74*C,37.8*C,0),'aluGelap','deckOrSpine'); } // penutup bawah, bumerang, tutup tangki
    const G2=(a,b,t,z)=>pas(gabung([-1,1].map(s=>batang([...a,s*z],[...b,s*z],t))),rk,'deckOrSpine'); pas(batang([kep[0],kep[1]+4,0],[100,2,0],2.4),rk,'deckOrSpine'); G2([100,3],[58,5],1.7,8); G2([58,5],[46,-28],1.7,8); G2([46,-28],xx.belakang?[-8,-50]:[4,-48],1.5,7); G2([102,-26],[47,-27],1.4,7.4);
    pas(batang([56,5.4,-8],[34,R-9,-17],1.1,1,8),'besi','deckOrSpine'); // standar samping

    // ---------- bodyShell, seat, buntut ----------
    if (xx.belakang) { isiKolong(pas,'deckOrSpine',-X.jok.i[3][1]); pas(new THREE.BoxGeometry(3*C,4*C,12*C).translate(-10*C,51*C,0),'merah','buntut'); }
    else { pas(loft('buritan'),'bodi','bodyShell'); pas(loft('perut'),'plastik','bodyShell'); pas(new THREE.BoxGeometry(1.4*C,2.4*C,6.4*C).translate(-14.8*C,60.4*C,0),'merah','bodyShell');
      for (const s of [-1,1]) pas(batang([34,-15,s*17],[33,-14.6,s*26],1.1,1.3,10),'aluGelap','bodyShell'); } // pijakan pembonceng
    pas(badanX(X.jok),kulitJok,'seat');
    if (!xx.behel) { const L=[[20,-53,17.4],[8,-59,16.6],[-4,-63.6,12.8],[-12.6,-66,8.2],[-15.6,-66.4,0]]; pas(pipa([...L,...L.slice(0,-1).reverse().map(([x,y,z])=>[x,y,-z])],1.6,rapat(52),rapat(8)),'plastik','seat'); for (const s of [-1,1]) { pas(batang([6,-57,s*13],[6,-60,s*17.8],1.2),'plastik','seat'); pas(batang([-8,-60,s*4],[-12.4,-65.6,s*7],1.2),'plastik','seat'); } }
    if (!xx.pelat) { pas(batang([-6,-48,0],[-27,-26,0],2),'plastik','buntut'); pas(new THREE.BoxGeometry(1.4*C,21*C,9*C).rotateZ(-.62).translate(-26*C,30*C,0),'plastik','buntut');
      { const t=teksturPelat(g.plat), o=pas(new THREE.PlaneGeometry(24*C,9*C),new THREE.MeshStandardMaterial({map:t,roughness:.5,side:THREE.DoubleSide}),'buntut'); buang.push(t); o.rotation.y=-Math.PI/2; o.position.set(-30*C,34*C,0); }
      for (const s of [-1,1]) { pas(batang([-13,-41,s*.8],[-17,-43,s*12],.7),'plastik','buntut'); pas(new THREE.SphereGeometry(2.5*C,rapat(12),rapat(9)).scale(1.7,.55,1).translate(-18*C,43*C,s*13*C),'sein','buntut'); } }

    // ---------- frontMask: tameng berlapis, paruh, dua lampu sipit, dan visor ----------
    const lampu=new THREE.Vector3();
    if (!xx.depan) { pas(loft('hidung'),'bodi','frontMask'); pas(loft('dagu'),'plastik','frontMask'); pas(tamengY(Y.dalam),'plastik','frontMask'); for (const o of sayap()) pas(o,'cat','frontMask');
      for (const o of lubang()) pas(o,'kisi','frontMask'); for (const s of [-1,1]) { pas(new THREE.SphereGeometry(1,rapat(14),rapat(10)).scale(4*C,1.3*C,1.2*C).rotateZ(.5).translate(115*C,39*C,s*23.8*C),'sein','frontMask'); }
      lampu.set(135*C,46*C,0); }
    else { pas(new THREE.SphereGeometry(6*C,rapat(20),rapat(14)).scale(.6,.7,1.7).translate(113*C,62*C,0),'lensa','frontFork'); pas(new THREE.SphereGeometry(4.4*C,rapat(18),rapat(12)).scale(.6,.6,1.8).translate(115*C,62*C,0),'led','frontFork'); lampu.copy(V(117,-62)); }
    if (!xx.kaca) { pas(visor(KACA),asap,'frontMask'); if (xx.depan) pas(batang([112,-60,0],[120,-76,0],1.2),'plastik','frontMask'); }
    buang.push(asap); for (const [ke,n,m,a,b,tb] of HIAS) if (!({frontMask:xx.depan,bodyShell:xx.belakang,frontFork:xx.batok,deckOrSpine:xx.dek&&n!=='spine'}[ke])) pas(tempel(n,a,b,tb),m,ke);

    // ---------- penggerak: CVT ringkas di kiri, mesin di tengah, knalpot di kanan ----------
    const kiri=(geo,m)=>pas(geo,Q.mesin(m),'swingarmOrCvtCase'), tengah=(geo,m)=>pas(geo,Q.mesin(m),'mesin'); remBelakang(pas,'swingarmOrCvtCase',[0,0],Q);
    kiri(panel("M-10-3C-10-12-1-16 9-15L30-18C36-21 46-19 50-12C54-4 50 5 42 6.6C30 9.6 9 10-3 8.6C-8 7-10 2-10-3Z",4,'',1.7),'aluGelap').position.z=-11.2*C; kiri(panel("M-5-2C-5-8.6 1-12 9-11.4L31-14C39-17 46-12 46-6C46 0 42 3 36 3.4L4 5.6C-2 5.2-5 2-5-2Z",1.4,'',1),'plastik').position.z=-16*C;
    kiri(gabung([[2,-4,6.2],[38,-6.4,7.4]].flatMap(([x,y,r])=>[tab(x,-y,-17.4,r,r+.4,1,30),tab(x,-y,-18.2,r*.42,r*.46,1.2,20)])),'aluGelap');
    kiri(gabung(Array.from({length:6},(_,i)=>batang([11+i*3.6,-11,-17.2],[13.6+i*3.6,1.6,-17.4],.5,.5,6))),'alu');
    kiri(gabung([[-7,-6],[8,-13.4],[30,-16.4],[49,-9],[43,4.6],[22,7],[0,7]].map(([x,y])=>tab(x,-y,-15.4,.8,.8,.8,6))),'krom'); kiri(gabung([batang([22,1,-18],[34,6,-19],.75,.75,8),batang([34,6,-19],[34,6,-23],1.05,1.05,8)]),'krom');
    kiri(panel("M4-19L36-22L40-31L28-34L8-31Z",4,'',1.4),'plastik').position.z=-10*C; kiri(tab(0,0,-13.6,3,3,4,20),'aluGelap');
    tengah(batang([0,0,-11],[0,0,13],1.5),'krom'); tengah(panel("M28-14L56-16L60 2L32 7Z",6.4,'',1.6),'aluGelap'); tengah(gabung(Array.from({length:8},(_,i)=>new THREE.CylinderGeometry(6.2*C,6.2*C,.7*C,rapat(16)).rotateZ(Math.PI/2).translate((59+i*1.7)*C,5*C,1*C))),'alu');
    tengah(new THREE.BoxGeometry(13*C,13*C,2.6*C).translate(46*C,4*C,11*C),'kisi'); tengah(gabung(Array.from({length:7},(_,i)=>new THREE.BoxGeometry(12*C,.5*C,3.2*C).rotateZ(.35).translate(46*C,(4+(i-3)*1.8)*C,11.2*C))),'aluGelap');
    pas(gabung([batang([0,0,10.4],[34,-4,10.4],2,2.4,12)]),'aluGelap','mesin'); // lengan ayun kanan
    if (!xx.spatborB) { pas(spatbor(R+4,1.7,2.86,8.6,0),'plastik','mesin'); for (const s of [-1,1]) pas(batang([4,-6,s*9.4],[9,-25.4,s*8],.9),'plastik','mesin'); }
    const kn=(geo,m)=>pas(geo,Q.knalpot(m),'exhaust'); let u0;
    if (lv<2) { // tabung bersudut mendongak, pelindung panas berlapis
      const ar=.46, z=22.4, H=[29,2], T=k=>[H[0]-Math.cos(ar)*k,H[1]-Math.sin(ar)*k,z], m=lv?'alu':'besi', ruas=(D,w)=>kn(kulit(D.map(([k,h,d])=>{ const p=T(k), u=[-Math.sin(ar),Math.cos(ar)]; return [[1,-.45],[1,.45],[.35,1],[-.55,1],[-1,.4],[-1,-.45],[-.5,-1],[.4,-1]].map(([a,b])=>[p[0]+u[0]*-a*h*-1,-p[1]+u[1]*a*h,z+b*d]); }),.36),w);
      kn(pipa([[62,2,6],[57,10.6,9],[48,12.6,14],[38,8.6,19],[30,3,z]],2.3,rapat(34),rapat(10)),'besi'); ruas([[-2,2.6,2.6],[7,6.2,5],[24,7.4,5.8],[42,7.2,5.6],[48,5.4,4.6]],m); ruas([[42.4,7.6,6],[45,7.4,5.9],[50,5,4.4]],'aluGelap'); kn(batang(T(49),T(52),2.9,2.9,rapat(20)),'karet'); kn(batang([T(30)[0],T(30)[1],z-5],[6,-3,11],1.3,1.3,10),'aluGelap');
      if ((g.warnaKnalpot||'bawaan')==='bawaan') { const a=T(24), o=(d,tb,w,j)=>{ const q=pas(panel(d,tb,'',.5),w,'exhaust'); q.rotation.z=-ar; q.position.set(a[0]*C,-a[1]*C,j*C); }; o("M-17-3L-9-6.4L10-5.6L17-1L11 5.4L-7 6L-15 3Z",1.2,'plastik',z+5.6); o("M-9-2.4L-3-3.8L8-3.2L3 1.4L-8 1.8Z",.6,'aluGelap',z+6.8); }
      u0=T(53); }
    else { const maju=16; u0=knalpot((geo,m)=>{ const o=kn(geo,m); o.position.set(maju*C,0,8*C); return o; },ID,lv,g); u0=[u0[0]+maju,u0[1],u0[2]+8]; }
    const ujung=[u0[0]+A[0],u0[1]+A[1],u0[2]];

    // ---------- rearShock ganda: bawah di lengan ayun, atas di bodi. Sudut dan panjangnya mengikuti ceper dan mounting ----------
    for (const z of [-12.6,12.6]) { const T=t=>[SB[0]+(SA[0]-SB[0])*t,-(SB[1]+(SA[1]-SB[1])*t),z], N=rapat(90), L=[]; pas(batang(T(0),T(1),1.3),'krom','rearShock'); pas(batang(T(0),T(.4),2.1),'besi','rearShock'); for (let i=0;i<=N;i++) { const q=i/N*Math.PI*2*7.5, p=T(.12+i/N*.76); L.push([p[0]+Math.cos(q)*3.5,p[1],z+Math.sin(q)*3.5]); } pas(pipa(L,.62+kk.keras*.05,rapat(140),6),pegas,'rearShock'); for (const t of [.09,.91]) pas(batang(T(t-.02),T(t+.02),4.5,4.5,rapat(16)),'alu','rearShock'); if (adaTabung(g)) tabungShock(pas,T,Q); }

    if (g.neon&&g.neon!=='mati') { const n=new THREE.Mesh(new THREE.PlaneGeometry(2.1,1.3),new THREE.MeshBasicMaterial({color:g.neon,map:Motor3D.glow(),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false})); n.rotation.x=-Math.PI/2; n.position.set(LP/2*C,.012,0); luar.add(n); grup.deckOrSpine.add(new THREE.Mesh(gabung([-1,1].map(s=>batang([52,9,s*12],[94,8,s*12],.7))),new THREE.MeshBasicMaterial({color:g.neon}))); }
    for (const n in rig) ringkas(rig[n]);
    let org=null; if (opsi.orang) { org=pengendara(g,K,st,16); org.name='rider'; badan.add(org); }
    const api=semburan(ujung); badan.add(api); if (opsi.hantu) jadiHantu(luar);
    Object.assign(luar.userData,{depan:dp,belakang:bl,poros,badan,orang:org,api,lampu,r:R*C,rd:RD*C,wb:LP*C,buang,rig,siluet:'tajam',label:LABEL,mata:org?org.userData.kepala.position.clone():null});
    return luar;
  }
  // cermin dua sisi, dibuat sekali. Dilepas bersama motornya oleh Motor3D.lepaskan
  const kaca2 = () => new THREE.MeshStandardMaterial({color:'#dfe8ee',metalness:1,roughness:.03,side:THREE.DoubleSide});
  return {buat, wb:WB, label:()=>LABEL, bisa:id=>id===ID};
})();
