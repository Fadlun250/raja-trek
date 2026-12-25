// Gahar 160: matic gambot berdek rata. Desain sendiri, tanpa merek, logo, atau badge pabrikan.
// Koordinat rancangan (meter): Y = 0 lantai di bawah as depan, +Z ke depan, +X kanan. Di bawah semuanya dalam cm terhadap as belakang:
//   x = (Z + 1,277) x 100, y = Y x 100 - 26, z = X x 100. Pipa, panel, dan titik rangka memakai y ke bawah, irisan bodi memakai y ke atas.
const Gahar3D = (() => {
  const ID = 'gahar_160', WB = 127.7, R = 26, RD = 25.5, LABEL = 'Matic gambot, dek rata lebar';
  const DEK = {dari:62, sampai:96, y:4, w:21};                         // Z -0,66 s.d. -0,32, Y 0,30, X -0,21 s.d. +0,21
  // irisan memanjang: x, tepi bawah, tepi atas, setengah lebar
  const X = {
    bodi:  {nb:1.9, nt:1.75, sh:.6, i:[[66,28,44,12],[56,25.6,47.4,17.6],[40,27,50,19.8],[20,31.6,53,19],[2,38.6,55.6,16],[-10,47,58.8,11.6],[-20.3,58.8,62,2.8]]},
    perut: {nb:2.6, nt:3, sh:.55, i:[[68.6,3,31,13],[65.6,1.6,35,17],[54,0,36,18.8],[41,2,36,19.2],[30,13,36.6,18.6],[20,24.6,37,17.4]]}, // penutup gelap di bawah jok
    jok:   {nb:4, nt:2.7, sh:.55, i:[[71,39,44.6,7.5],[64.6,42.6,50,13.4],[48,46.4,52,16],[31,48.6,53.4,15.6],[21.6,51,56.2,14.6],[6,53.8,59,12.4],[-8,57.4,61.4,9],[-16,59.8,62.2,5]]},
    dek:   {nb:4, nt:14, sh:.45, i:[[DEK.dari,-5,3.6,20.4],[67,-6,3.6,21],[80,-6,3.6,21],[91,-6,3.6,21],[DEK.sampai,-5,3.6,20.4]]},
    rok:   {nb:1.9, nt:4, sh:.62, i:[[33,-6,5,14],[43,-10.6,5,18.6],[58,-12.4,2.6,20.6],[78,-12.4,2.6,20.8],[94,-9,5,17.6]]},
    sirip: {nb:1.6, nt:1.7, sh:.5, i:[[64,-9.6,-7.4,17.6],[74,-12,-2,21.4],[87,-12,6.6,22],[98,-6.6,14,17]]}
  };
  // irisan tegak: y, sisi belakang, ujung depan, setengah lebar. Tiga lapis: inti, kerah luar, dagu. Ujung kerah 9 cm di depan as roda depan
  const Y = {
    inti:  {nf:1.9, sh:.3, i:[[-10,86,96,14.6],[2,87,98,19],[14,88,100,21],[27,89,107,22.2],[40,90,119,21],[52,91,121,16],[61,92,113,10]]},
    kerah: {nf:1.5, sh:.28, i:[[29.6,90,111,22.6],[34,90.4,125,26],[39.6,91,135,25.8],[44.6,91.6,137,23.8],[52,92.6,130,20],[59,93.6,119,14.6],[65.6,95,108,8.6]]},
    dagu:  {nf:1.7, sh:.3, i:[[8,90,98.6,15],[16,91.4,101.4,19.4],[24,92.6,107,21],[31,93,113.6,19]]},
    dalam: {nf:5, sh:.4, i:[[0,83,90,18.6],[15,83.6,92,21.8],[33,86,95,21],[49,88.6,97,15.6],[62,91.4,98,8.6]]},
    cowl:  {nf:1.6, sh:.45, i:[[61,92,102,7.4],[69.6,89,101,9],[77.4,86,105.4,12.6],[83,84.6,105.6,13.6],[88,86.4,100,10.4],[91.6,89.4,96,5.2]]}
  };
  const LAMPU = [[3,47,43.4],[8,49,43.8],[13,52,46.4],[16.6,54.8,50.4],[17.8,56,53.8]], SEIN = [[13.4,40,38],[18,41.6,39.2],[21.4,43,41.4]];
  const HIAS = [ // [sub-grup, irisan, tegak?, bahan, [x, y atas, y bawah]]
    ['bodyShell','bodi',0,'aks',[[-13,57.6,56.4],[4,51.8,49.2],[24,45.6,41.8],[44,42.6,39.8],[58,40,39]]],
    ['bodyShell','bodi',0,'plastik',[[2,42.6,41.4],[18,36.4,33.8],[38,31.8,28.6],[57,30.6,28]]],
    ['bodyShell','perut',0,'aluGelap',[[31,26,24.4],[42,24,16.4],[54,18,9.6],[62,12,8.6]]],
    ['deckOrSpine','rok',0,'aluGelap',[[47,-1.4,-3],[57,-1.6,-7.4],[66,-3.4,-8.6],[72,-5.6,-8.2]]],
    ['frontMask','kerah',1,'aks',[[94.6,36.6,35.2],[104,38.8,35.8],[115,40.4,38]]],
    ['frontMask','inti',1,'plastik',[[89.4,24,15],[93.6,25,10.6],[98,22,13.6]]] ];

  function buat(g, opsi={}) {
    const {C,V,pipa,batang,gabung,panel,bahan,cat,roda,knalpot,pengendara,teksturBodi,teksturPelat,semburan,jadiHantu,ringkas,racik,remBelakang,garpuModif,adaTabung,shockGanda,tabungShock,spionBulat,isiKolong}=Motor3D.alat, {badanX,tamengY,petak,petakSisi,depanX,rapat}=Matik3D.alat, K=RANGKA[ID];
    const xx=copot(g), lepas=xx.apa, lv=g.knalpot||0, cp=g.ceper==='ya'?5:0, cacing=g.ban==='cacing', kk={mount:0,tinggi:0,keras:5,...g.kaki}, mt=kk.mount, LP=WB+mt, miring=kk.tinggi/LP, buang=[];
    // poros (as belakang) > engsel (as depan) > badan. Kedua roda menempel di poros, jadi ban tetap di lantai saat ceper atau buntut naik
    const luar=new THREE.Group(), poros=new THREE.Group(), engsel=new THREE.Group(), badan=new THREE.Group(); luar.add(poros); poros.position.y=R*C; poros.add(engsel); engsel.position.set(LP*C,(RD-R)*C,0); engsel.rotation.z=-miring; engsel.add(badan); badan.position.set(-WB*C,(-cp-(RD-R))*C,0);
    const cs=Math.cos(miring), sn=Math.sin(miring), dx=-LP, dy=-(RD-R), A=[WB+dx*cs-dy*sn, -(dx*sn+dy*cs)-cp-(RD-R)], fy=R-RD-cp, kep=K.kep; // A = as belakang dilihat dari badan, y ke bawah

    // ---------- rig: sub-grup terpisah, poros di engsel aslinya ----------
    const grup={}, rig={}, wadah=(n,x,y,z=0,putar=0,X0=x,Y0=y)=>{ const a=new THREE.Group(), b=new THREE.Group(); a.name=n; a.position.set(x*C,y*C,z*C); a.rotation.z=putar; b.position.set(-X0*C,-Y0*C,-z*C); a.add(b); badan.add(a); grup[n]=b; rig[n]=a; };
    const SA=[9,44], SB=[A[0]-4,-A[1]+6], baut=[43,9]; // dudukan sokbreker atas dan bawah, lalu baut mounting mesin
    wadah('bodyShell',0,26); wadah('frontMask',98,46); wadah('deckOrSpine',(DEK.dari+DEK.sampai)/2,DEK.y); wadah('seat',71,42); wadah('frontFork',kep[0],-kep[1]); wadah('rearShock',SA[0],SA[1],-12.6); wadah('buntut',-12,52);
    for (const [n,z] of [['swingarmOrCvtCase',-11],['exhaust',13],['mesin',0]]) wadah(n, A[0]+baut[0]*cs-baut[1]*sn, -A[1]+baut[0]*sn+baut[1]*cs, z, miring, ...baut); // ikut as belakang
    const peta=teksturBodi(g,["M-18-59L2-48L22-40L38-34","M108-44L98-36L88-30"]), bodi=cat('#ffffff',{map:peta}), polos=cat(g.cat), polos2=cat(g.cat,{side:THREE.DoubleSide,envMapIntensity:.42}), aks=cat(g.aksen), garpu=new THREE.MeshPhysicalMaterial({color:warnaGarpu(g)||'#33363b',metalness:.45,roughness:.36,clearcoat:.6}), pegas=g.warnaShock==='krom'?bahan('krom'):new THREE.MeshPhysicalMaterial({color:warnaShock(g),metalness:0,roughness:.5,clearcoat:.25,emissive:warnaShock(g),emissiveIntensity:.18}), kulitJok=new THREE.MeshStandardMaterial({color:g.jok,roughness:.78}); buang.push(peta,bodi,polos,polos2,aks,garpu,kulitJok);
    const Q=racik(g,buang), MT={bodi,cat:polos,aks,jok:kulitJok}, pas=(geo,mat,ke)=>{ const o=new THREE.Mesh(geo,typeof mat==='string'?MT[mat]||bahan(mat):mat); o.castShadow=o.receiveShadow=true; grup[ke].add(o); return o; }, tab=(x,y,z,r1,r2,t,seg=28)=>new THREE.CylinderGeometry(r1*C,r2*C,t*C,rapat(seg)).rotateX((z<0?-1:1)*Math.PI/2).translate(x*C,y*C,z*C), rk=Q.pakai('warnaRangka',lepas?aks:'besi'), hitam2=bahan('plastik2');

    // ---------- roda: ban cacing hanya mengubah lebar ----------
    const bl=Q.belakang(R,cacing?4.2:9.2,cacing?4.4:12.4,cacing?'halus':'jalan'), dp=Q.depan(RD,cacing?3.9:8.2,true,cacing?4:10,cacing?'halus':'jalan'); bl.name='rearWheel'; dp.name='frontWheel'; poros.add(bl,dp); dp.position.set(LP*C,(RD-R)*C,0); rig.rearWheel=bl; rig.frontWheel=dp;

    // ---------- frontFork: garpu, spatbor, setang, dan cowl ----------
    const pt=t=>[WB+(kep[0]-WB)*t,fy+(kep[1]-fy)*t];
    for (const s of [-1,1]) { const z=s*8.6; if (garpuModif(pas,g,pt,z,warnaGarpu(g)?garpu:null)) continue; pas(batang([...pt(0),z],[...pt(.46),z],2.7,3.1,rapat(18)),garpu,'frontFork'); pas(batang([...pt(.46),z],[...pt(.86),z],1.8,1.8,rapat(14)),'krom','frontFork'); pas(batang([...pt(-.02),z],[...pt(.05),z],3.4,3.1,rapat(18)),'aluGelap','frontFork'); }
    { const p=pt(.86); pas(new THREE.BoxGeometry(6.4*C,3*C,22*C).translate(p[0]*C,-p[1]*C,0),'aluGelap','frontFork'); pas(batang([...p,0],[kep[0]-1,kep[1]-3,0],2.6,2.6,rapat(16)),rk,'frontFork'); }
    pas(batang([WB,fy,-11],[WB,fy,11],1.4),'krom','frontFork'); pas(panel(`M${WB-16} ${fy-14}L${WB-8} ${fy-18}L${WB-4} ${fy-9}L${WB-12} ${fy-5}Z`,2.4,'',.8),Q.kaliper,'frontFork').position.z=6.2*C;
    const lengkung=(q,lebar,mulai,panjang,turun=4)=>{ const L=[], n=rapat(8), f=(u,t,w)=>new THREE.Vector2((q-t-Math.abs(u)**2*turun)*C,u*w*C); for (let i=0;i<=n;i++) L.push(f(i/n*2-1,0,lebar)); for (let i=n;i>=0;i--) L.push(f(i/n*2-1,1.2,lebar-.7)); return new THREE.LatheGeometry(L,rapat(26),0,panjang).rotateX(Math.PI/2).rotateZ(mulai); };
    if (!xx.spatborD) pas(lengkung(RD+3.6,8.6,2.3,1.78,6),g.bodi==='lepas'?hitam2:polos2,'frontFork').position.set(WB*C,-fy*C,0); for (const s of [-1,1]) if (!xx.spatborD&&g.bodi!=='lepas') pas(panel(`M${WB-20} ${fy-24}L${WB-7} ${fy-26}L${WB-3} ${fy-4}L${WB-8} ${fy-3}Z`,.7,'',.5),'cat','frontFork').position.z=s*10.4*C;
    if (!xx.batok) pas(tamengY(Y.cowl),'plastik','frontFork'); if (!xx.batok) pas(petak(Y.cowl,[[0,88.6,85.6],[5,87.8,84.8],[9.6,85.4,83]],1,.5),aks,'frontFork');
    let st=K.st; const jepit=g.setang==='jepit'; if (jepit) st=[st[0]+4,st[1]+6]; const S=34;
    pas(pipa([[st[0]-3,st[1]+1,-S],[st[0]+2,st[1],-S*.62],[kep[0]-5,st[1]+(jepit?0:3),-7],[kep[0]-5,st[1]+(jepit?0:3),7],[st[0]+2,st[1],S*.62],[st[0]-3,st[1]+1,S]],1.25,rapat(36),8),'besi','frontFork');
    for (const s of [-1,1]) { pas(batang([st[0],st[1]+.4,s*S*.7],[st[0]-3.4,st[1]+1.1,s*(S+2)],2,2.1,rapat(16)),Q.grip,'frontFork'); pas(tab(st[0]-3.6,-st[1]-1.2,s*(S+3),1.7,1.7,2,14),'aluGelap','frontFork'); pas(pipa([[st[0]+3,st[1]+1,s*S*.6],[st[0]+6,st[1]+2,s*S*.78],[st[0]+2,st[1]+3,s*(S+2)]],.6,rapat(14),6),Q.handel,'frontFork'); pas(new THREE.BoxGeometry(5*C,4.6*C,5.4*C).translate((st[0]+2.4)*C,-st[1]*C,s*S*.58*C),'plastik','frontFork');
      if (spion(g)==='standar') { const z=S*.56; pas(pipa([[st[0]+2,st[1]-1,s*z],[st[0]+4,st[1]-9,s*(z+4)],[st[0]+2,st[1]-16,s*(z+10)]],.65,rapat(12),6),'besi','frontFork'); pas(new THREE.SphereGeometry(5.4*C,rapat(18),rapat(12)).scale(.42,.95,1.15).rotateX(s*-.35).translate((st[0]+2)*C,-(st[1]-21)*C,s*(z+12)*C),'plastik','frontFork'); pas(new THREE.CircleGeometry(4.6*C,rapat(20)).scale(1.15,.95,1).rotateY(-Math.PI/2).rotateX(s*-.35).translate((st[0]-.4)*C,-(st[1]-21)*C,s*(z+12)*C),'cermin','frontFork'); } }
    if (spion(g)==='bulat') spionBulat(pas,st,S,'frontFork');
    { const d=new THREE.Group(); d.position.set(91*C,90.6*C,0); d.rotation.z=.72; grup.frontFork.add(d); for (const [h,a,b,y,w] of [[2.6,4.4,9,0,'plastik'],[.3,3.5,7.8,1.4,'layar']]) d.add(new THREE.Mesh(new THREE.CylinderGeometry(1,1,h*C,rapat(24)).scale(a*C,1,b*C).translate(0,y*C,0),bahan(w))); }
    pas(pipa([[st[0]+3,st[1]+2,S*.6],[kep[0]+1,st[1]+10,12],[kep[0]+1,kep[1]+9,10],[pt(.4)[0]-3,pt(.4)[1],11],[WB-11,fy-13,9]],.42,rapat(34),5),'karet','frontFork');

    // ---------- deckOrSpine: lantai rata, karpet, rangka bawah ----------
    pas(badanX(X.dek),'plastik','deckOrSpine'); pas(gabung(Array.from({length:12},(_,i)=>new THREE.BoxGeometry(28*C,.5*C,1.7*C).translate((DEK.dari+DEK.sampai)/2*C,(DEK.y-.25)*C,(i-5.5)*3.3*C))),'karet','deckOrSpine');
    if (!xx.dek) pas(badanX(X.rok),'plastik','deckOrSpine');
    const G2=(a,b,t,z)=>pas(gabung([-1,1].map(s=>batang([...a,s*z],[...b,s*z],t))),rk,'deckOrSpine'); pas(batang([kep[0],kep[1]+4,0],[95,3,0],2.4),rk,'deckOrSpine'); G2([95,4],[50,8],1.7,8); G2([50,8],[42,-26],1.7,8); G2([42,-26],[-12,-50],1.5,7);
    pas(batang([44,11,-8],[30,R-9,-16],1.1,1,8),'besi','deckOrSpine'); // standar samping

    // ---------- bodyShell, seat, buntut ----------
    if (xx.belakang) { isiKolong(pas,'deckOrSpine',-X.jok.i[2][1]); pas(new THREE.BoxGeometry(3*C,4*C,12*C).translate(-15*C,51*C,0),'merah','buntut'); } else { pas(badanX(X.bodi),'bodi','bodyShell'); pas(badanX(X.perut),'plastik','bodyShell'); pas(petakSisi(X.bodi,false,[[-19,61.4,60],[-14,59.8,55.4],[-8,55.6,51.4],[-3,52,50.6]],1,.5),'merah','bodyShell');
    pas(new THREE.SphereGeometry(1,rapat(20),rapat(12)).scale(2.6*C,1.5*C,4*C).translate(-18.2*C,59.6*C,0),'merah','bodyShell'); }
    pas(badanX(X.jok),kulitJok,'seat'); if (!xx.behel) for (const s of [-1,1]) pas(pipa([[25,-46.4,s*18.8],[10,-52,s*17.6],[-4,-58,s*13.8],[-13,-61.8,s*9],[-17.6,-62.8,s*4]],1.35,rapat(28),rapat(8)),'plastik','seat');
    if (!xx.pelat) { pas(batang([-8,-46,0],[-26,-24,0],1.8),'plastik','buntut'); pas(new THREE.BoxGeometry(1.4*C,20*C,9*C).rotateZ(-.62).translate(-25*C,29*C,0),'plastik','buntut');
    { const t=teksturPelat(g.plat), o=pas(new THREE.PlaneGeometry(24*C,9*C),new THREE.MeshStandardMaterial({map:t,roughness:.5,side:THREE.DoubleSide}),'buntut'); buang.push(t); o.rotation.y=-Math.PI/2; o.position.set(-28.6*C,33*C,0); }
    for (const s of [-1,1]) { pas(batang([-16,-44,s*3],[-19,-43,s*12],.7),'plastik','buntut'); pas(new THREE.SphereGeometry(2.5*C,rapat(12),rapat(9)).scale(1.5,.65,1).translate(-20*C,43*C,s*13*C),'sein','buntut'); } }

    // ---------- frontMask: tameng berlapis dan dua LED tipis ----------
    const lampu=new THREE.Vector3();
    if (!xx.depan) { pas(tamengY(Y.inti),'bodi','frontMask'); pas(tamengY(Y.kerah),'bodi','frontMask'); pas(tamengY(Y.dagu),'plastik','frontMask'); pas(tamengY(Y.dalam),'plastik','frontMask'); pas(badanX(X.sirip),'cat','frontMask');
      pas(petak(Y.kerah,LAMPU,1,.45),'lensa','frontMask'); pas(petak(Y.kerah,LAMPU,1,.85,.6),'led','frontMask'); pas(gabung([1,-1].map(s=>pipa(LAMPU.map(([z,,b])=>[depanX(Y.kerah,b-.8,z)+.7,-(b-.8),s*z]),.4,rapat(24),6))),'lampu','frontMask'); pas(petak(Y.kerah,SEIN,1,.5),'sein','frontMask'); pas(petak(Y.kerah,[[0,42.4,36.6],[5,42,37],[9,41,38],[11.6,40,38.8]],1,.35),'plastik','frontMask'); pas(petak(Y.kerah,[[0,40,38.8],[7,40,39]],1,.7),aks,'frontMask');
      lampu.set(depanX(Y.kerah,48,8)*C,48*C,0); }
    else { pas(new THREE.SphereGeometry(6*C,rapat(20),rapat(14)).scale(.6,.8,1.4).translate(101*C,60*C,0),'lensa','frontFork'); pas(new THREE.SphereGeometry(4.4*C,rapat(18),rapat(12)).scale(.6,.7,1.5).translate(103*C,60*C,0),'led','frontFork'); lampu.copy(V(105,-60)); }
    for (const [ke,n,tegak,m,p] of HIAS) if (!({frontMask:xx.depan,bodyShell:xx.belakang,deckOrSpine:xx.dek,frontFork:xx.batok}[ke])) pas(petakSisi((tegak?Y:X)[n],!!tegak,p),m,ke);

    // ---------- penggerak: CVT di kiri, knalpot di kanan, mesin di tengah. Ketiganya mundur bersama roda belakang ----------
    const kiri=(geo,m)=>pas(geo,Q.mesin(m),'swingarmOrCvtCase'), tengah=(geo,m)=>pas(geo,Q.mesin(m),'mesin'); remBelakang(pas,'swingarmOrCvtCase',[0,0],Q);
    kiri(panel("M-10-4C-9-12 0-15 10-14L38-17C47-15 50-5 44 3C32 8 8 9-3 8C-9 6-11 1-10-4Z",3.6,'',1.6),'aluGelap').position.z=-10.6*C; kiri(panel("M-6-3C-5-9 2-12 11-11.4L36-13.6C43-12 45-4 40 1C30 5 8 6-1 5C-6 4-7 0-6-3Z",1.4,'',1),'plastik').position.z=-15.2*C;
    kiri(gabung(Array.from({length:7},(_,i)=>batang([4+i*5,-10.6,-16.4],[8+i*5,-3,-16.8],.55,.55,6)).concat(Array.from({length:7},(_,i)=>batang([8+i*5,-3,-16.8],[4+i*5,3.4,-16.4],.55,.55,6)))),'aluGelap');
    kiri(gabung([[-6,-7],[12,-13],[38,-15.4],[44,-4],[26,6],[2,6.6]].map(([x,y])=>tab(x,-y,-14.6,.8,.8,.8,6))),'krom'); kiri(gabung([batang([24,1,-17],[36,6,-17.8],.75,.75,8),batang([36,6,-17.8],[36,6,-21.6],1.05,1.05,8)]),'krom');
    kiri(panel("M-3-17L30-20L34-29L22-32L2-29Z",3.6,'',1.4),'plastik').position.z=-9*C; kiri(tab(0,0,-13.4,3,3,4,20),'aluGelap');
    tengah(batang([0,0,-10],[0,0,12],1.5),'krom'); tengah(panel("M22-13L48-15L52 1L26 6Z",6,'',1.6),'aluGelap'); tengah(gabung(Array.from({length:8},(_,i)=>new THREE.CylinderGeometry(6*C,6*C,.7*C,rapat(16)).rotateZ(Math.PI/2).translate((51+i*1.7)*C,5*C,1*C))),'alu');
    tengah(new THREE.BoxGeometry(13*C,13*C,2.6*C).translate(39*C,4*C,10.4*C),'kisi'); tengah(gabung(Array.from({length:7},(_,i)=>new THREE.BoxGeometry(12*C,.5*C,3.2*C).rotateZ(.35).translate(39*C,(4+(i-3)*1.8)*C,10.6*C))),'aluGelap');
    if (!xx.spatborB) { const o=pas(lengkung(R+3.4,7,2.36,1.5,3),hitam2,'mesin'); o.position.y=.8*C; }
    const maju=12, u0=knalpot((geo,m)=>{ const o=pas(geo,Q.knalpot(m),'exhaust'); o.position.set(maju*C,0,1.4*C); return o; },ID,lv,g), ujung=[u0[0]+maju+A[0],u0[1]+A[1],u0[2]+1.4];
    if (lv<2&&(g.warnaKnalpot||'bawaan')==='bawaan') { const o=pas(panel("M-31-6L2 0L17 9L11 15L-6 12L-33 3Z",1,'',.7),'plastik','exhaust'); o.position.set(maju*C,0,20.2*C); const q=pas(panel("M-22-1L-2 3.6L2 7L-18 3Z",.5,'',.4),'aluGelap','exhaust'); q.position.set(maju*C,0,21.4*C); }

    // ---------- rearShock: bawah di bak CVT, atas di bodi, jadi sudutnya berubah saat ceper atau mounting digeser ----------
    for (const z of shockGanda(g)?[-12.6,13.4]:[-12.6]) { const T=t=>[SB[0]+(SA[0]-SB[0])*t,-(SB[1]+(SA[1]-SB[1])*t),z], N=rapat(90), L=[]; pas(batang(T(0),T(1),1.3),'krom','rearShock'); pas(batang(T(0),T(.42),2.1),'besi','rearShock'); for (let i=0;i<=N;i++) { const q=i/N*Math.PI*2*7.5, p=T(.12+i/N*.76); L.push([p[0]+Math.cos(q)*3.5,p[1],z+Math.sin(q)*3.5]); } pas(pipa(L,.62+kk.keras*.05,rapat(140),6),pegas,'rearShock'); for (const t of [.09,.91]) pas(batang(T(t-.02),T(t+.02),4.5,4.5,rapat(16)),'alu','rearShock'); if (adaTabung(g)) tabungShock(pas,T,Q); }

    if (g.neon&&g.neon!=='mati') { const n=new THREE.Mesh(new THREE.PlaneGeometry(2.1,1.3),new THREE.MeshBasicMaterial({color:g.neon,map:Motor3D.glow(),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false})); n.rotation.x=-Math.PI/2; n.position.set(LP/2*C,.012,0); luar.add(n); grup.deckOrSpine.add(new THREE.Mesh(gabung([-1,1].map(s=>batang([48,14,s*12],[88,14,s*12],.7))),new THREE.MeshBasicMaterial({color:g.neon}))); }
    for (const n in rig) ringkas(rig[n]);
    let org=null; if (opsi.orang) { org=pengendara(g,K,st,13); org.name='rider'; badan.add(org); }
    const api=semburan(ujung); badan.add(api); if (opsi.hantu) jadiHantu(luar);
    Object.assign(luar.userData,{depan:dp,belakang:bl,poros,badan,orang:org,api,lampu,r:R*C,rd:RD*C,wb:LP*C,buang,rig,siluet:'gahar',label:LABEL,mata:org?org.userData.kepala.position.clone():null});
    return luar;
  }
  return {buat, wb:WB, label:()=>LABEL, bisa:id=>id===ID};
})();
