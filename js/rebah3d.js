// Rangka rebah: motor drag telanjang dengan rel jok lurus, garpu landai, setang jepit rendah, dan joki tengkurap. Desain sendiri, tanpa merek atau logo.
// Berlaku untuk semua motor: matic memakai bak CVT berayun, motor kopling memakai mesinnya sendiri dengan lengan ayun dan rantai.
// Koordinat pipa dalam cm: x ke depan dari as roda belakang, y ke bawah. Irisan jok memakai y ke atas.
const Rebah3D = (() => {
  const LABEL = 'Rangka rebah drag';
  // jokD = ujung depan jok, kaki = letak injakan, rel = jalur pipa jok, turun = pipa utama dari kepala setang, gantung = pipa penyangga kiri-kanan
  const POLA = {
    cvt:   {wb:139, kep:[113,-45], rel:[[108,-31],[88,-27],[50,-28],[8,-32],[-29,-37.6]], turun:[[115.5,-39],[107,-24],[98,-8],[87,4],[72,7.5],[59,3]], gantung:[[[59,3],[46,-28]],[[72,7],[56,-28]]], jok:0, jokD:31, kaki:[13,-16]},
    tidur: {wb:136, kep:[110,-47], rel:[[105,-33],[86,-29],[50,-29],[8,-33],[-29,-38.6]], turun:[[112.5,-41],[104,-30],[88,-27],[66,-25],[46,-16],[40,0]], gantung:[[[62,-27],[60,-13]],[[40,-4],[18,-31]]], jok:1, jokD:33, kaki:[17,-13]},
    tegak: {wb:139, kep:[112,-52], rel:[[107,-43],[92,-54],[66,-52],[44,-37],[8,-37],[-29,-41.8]], turun:[[115,-45],[104,-20],[94,4],[80,12],[52,11.5],[38,4]], gantung:[[[38,4],[42,-36]],[[38,-8],[10,-36]]], jok:5, jokD:38, kaki:[17,-14]}
  };
  function buat(g, opsi={}) {
    const {C,V,pipa,batang,gabung,panel,bahan,cat,knalpot,pengendara,racik,remBelakang,garpuModif,adaTabung,tabungShock,semburan,jadiHantu,ringkas} = Motor3D.alat, {badanX,rapat} = Matik3D.alat;
    const id=MOTOR[g.jenis]?g.jenis:'cempreng', cvt=!!MOTOR[id].cvt, M=cvt?null:Rangka3D.MODEL[id], jm=cvt?'cvt':M.mesin==='tidur'?'tidur':'tegak', P=POLA[jm], r=cvt?27.5:Math.min(29,jariRoda(id)), lv=g.knalpot||0;
    const kk={mount:0,tinggi:0,keras:5,...g.kaki}, mt=kk.mount, WB=P.wb, LP=WB+mt, miring=kk.tinggi*.5/LP, kep=P.kep, buang=[];
    const luar=new THREE.Group(), poros=new THREE.Group(), engsel=new THREE.Group(), badan=new THREE.Group(); luar.add(poros); poros.position.y=r*C; poros.add(engsel); engsel.position.x=LP*C; engsel.rotation.z=-miring; engsel.add(badan); badan.position.x=-WB*C;
    const cs=Math.cos(miring), sn=Math.sin(miring), A=[WB-LP*cs,LP*sn], PV=[40-mt,-3], sbA=cvt?[15,-31]:[13,-35];
    const grup={}, rig={}, wadah=(n,x,y,putar=0,X0=x,Y0=y)=>{ const a=new THREE.Group(), b=new THREE.Group(); a.name=n; a.position.set(x*C,y*C,0); a.rotation.z=putar; b.position.set(-X0*C,-Y0*C,0); a.add(b); badan.add(a); grup[n]=b; rig[n]=a; };
    for (const n of ['frontFork','kemudi','frontMask']) wadah(n,kep[0],-kep[1]); wadah('deckOrSpine',50,0); wadah('seat',50,30); wadah('rearShock',sbA[0],-sbA[1]); wadah('bodyShell',0,0);
    if (cvt) for (const n of ['swingarmOrCvtCase','exhaust']) wadah(n, A[0]+52*cs-7*sn, -A[1]+52*sn+7*cs, miring, 52, 7); // berputar di baut gantungan mesin
    else { wadah('swingarmOrCvtCase',PV[0],-PV[1]); wadah('exhaust',88-mt,34); wadah('mesin',50-mt,-2); }
    const X=racik(g,buang), polos=cat(g.cat), polos2=cat(g.cat,{side:THREE.DoubleSide,envMapIntensity:.42}), aks=cat(g.aksen), kulit=new THREE.MeshStandardMaterial({color:g.jok,roughness:.78}), garpu=new THREE.MeshPhysicalMaterial({color:warnaGarpu(g)||'#5c6067',metalness:.45,roughness:.3,clearcoat:.8}), pegas=g.warnaShock==='krom'?bahan('krom'):new THREE.MeshPhysicalMaterial({color:warnaShock(g),metalness:0,roughness:.5,clearcoat:.25}); buang.push(polos,polos2,aks,kulit,garpu,pegas);
    const rk=X.pakai('warnaRangka',polos), pas=(geo,mat,ke)=>{ const o=new THREE.Mesh(geo,typeof mat==='string'?bahan(mat):mat); o.castShadow=o.receiveShadow=true; grup[ke].add(o); return o; };
    const dua=(f)=>gabung([-1,1].map(f)), sil=(x,y,z,j,t,n=18)=>new THREE.CylinderGeometry(j*C,j*C,t*C,rapat(n)).rotateX(Math.PI/2).translate(x*C,-y*C,z*C);

    // roda drag: ban tipis di depan, sedikit lebih lebar di belakang
    const cacing=g.ban==='cacing', jb=cacing?'halus':'jalan', fuel=g.fuel==='ya', bl=X.belakang(r,fuel?7.6:cacing?4:5.4,fuel?13:cacing?4.4:6.4,fuel?'halus':jb), dp=X.depan(r,cacing?3.8:4.8,true,cacing?3.8:5,jb); bl.name='rearWheel'; dp.name='frontWheel'; poros.add(bl,dp); dp.position.x=LP*C; Object.assign(rig,{frontWheel:dp,rearWheel:bl});

    // garpu landai, dua segitiga penjepit, dan kepala setang
    const pt=t=>[WB+(kep[0]-WB)*t,kep[1]*t], zg=7.6;
    for (const s of [-1,1]) { const z=s*zg; if (garpuModif(pas,g,pt,z,warnaGarpu(g)?garpu:null,1)) continue; pas(batang([...pt(0),z],[...pt(.5),z],2.3,2.7,rapat(16)),warnaGarpu(g)?garpu:'alu','frontFork'); pas(batang([...pt(.5),z],[...pt(1.04),z],1.6,1.6,rapat(12)),'krom','frontFork'); }
    for (const t of [.78,1]) { const p=pt(t); pas(new THREE.BoxGeometry(5.4*C,2*C,(zg*2+5)*C).rotateZ(.5).translate(p[0]*C,-p[1]*C,0),'aluGelap','frontFork'); }
    pas(batang([...pt(.74),0],[...pt(1.04),0],3,3,rapat(18)),rk,'deckOrSpine'); pas(batang([WB,0,-zg-2],[WB,0,zg+2],1.3),'krom','frontFork');
    pas(panel(`M${WB-14} -15L${WB-6} -17.5L${WB-3} -9L${WB-11} -6Z`,2,'',.7),X.kaliper,'frontFork').position.z=5.6*C;
    if (!copot(g).spatborD) { const L=[], n=rapat(8), q=r+2.6; for (let i=0;i<=n;i++) { const u=i/n*2-1; L.push(new THREE.Vector2((q-Math.abs(u)**2.4*3)*C,u*4.6*C)); } for (let i=n;i>=0;i--) { const u=i/n*2-1; L.push(new THREE.Vector2((q-1-Math.abs(u)**2.4*3)*C,u*4*C)); } pas(new THREE.LatheGeometry(L,rapat(24),0,1.25).rotateX(Math.PI/2).rotateZ(2.1),polos2,'frontFork').position.set(WB*C,0,0); pas(dua(s=>batang([WB,0,s*zg],[WB-12,-q+2.4,s*4],.6,.6,8)),'besi','frontFork'); }

    // rangka: pipa utama dari kepala setang, rel jok ganda yang lurus ke belakang, dan pipa gantungan
    const zr=5.4, rel=s=>pipa(P.rel.map(([x,y],i)=>[x,y,s*(i?zr:1.6)]),1.5,rapat(44),rapat(9));
    pas(pipa(P.turun.map(([x,y])=>[x,y,0]),jm==='tegak'?2.2:3,rapat(40),rapat(12)),rk,'deckOrSpine'); pas(dua(rel),rk,'deckOrSpine');
    pas(gabung(P.gantung.flatMap(([a,b])=>[-1,1].map(s=>batang([...a,s*(a[1]>0?6.4:zr)],[...b,s*zr],1.2,1.2,rapat(9))))),rk,'deckOrSpine');
    pas(gabung([.12,.5,.9].map(t=>{ const L=P.rel, a=L[L.length-2], b=L[L.length-1], x=a[0]+(b[0]-a[0])*t, y=a[1]+(b[1]-a[1])*t; return batang([x,y,-zr],[x,y,zr],1,1,8); }).concat(P.gantung.map(([a])=>batang([...a,-6.4],[...a,6.4],1.4,1.4,rapat(10))))),rk,'deckOrSpine');
    const titik=L=>[0,1].map(i=>L[0][i]+(L[1][i]-L[0][i])*(jm==='tegak'?.45:.9));
    pas(panel(`M${pt(.76).map((v,i)=>v-(i?0:2)).join(' ')}L${titik(P.rel).join(' ')}L${titik(P.turun).join(' ')}Z`.replace(/ -/g,'-'),.8,'',.4),rk,'deckOrSpine'); // pelat penguat di leher

    // jok satu orang: bantalan tipis sepanjang pinggul dan paha, rata sampai ujung tanpa penahan pinggul. Rel di depannya dibiarkan terbuka
    const q=P.jok, jd=P.jokD; pas(badanX({nb:5,nt:3,sh:.5,i:[[jd,29.8+q,31.4+q,3.6],[jd-6,30+q,33.6+q,7.6],[jd-18,31.2+q,35.4+q,9],[jd-34,33.4+q,37.6+q,9.2],[-14,35.6+q,39.4+q,8.4],[-24,36.9+q,40.4+q,7],[-29,37.8+q,39.8+q,4.4]]}),kulit,'seat');

    // lampu LED kecil supaya tetap terlihat di trek gelap
    pas(new THREE.BoxGeometry(1.4*C,2*C,7*C).translate(-30.8*C,(37.8+q)*C,0),'merah','seat'); pas(new THREE.BoxGeometry(1.6*C,2.4*C,8*C).translate((pt(.9)[0]+4.4)*C,-pt(.9)[1]*C,0),'led','kemudi');
    // tangki kecil di depan kepala setang, kabel, dan setang jepit
    const tx=kep[0]+5, ty=kep[1]-7; pas(panel(`M${tx-9} ${ty-4}L${tx+3} ${ty-6}L${tx+10} ${ty-1}L${tx+7} ${ty+6}L${tx-8} ${ty+5}Z`.replace(/ -/g,'-'),7.4,'',1.6),X.pakai('warnaTangki',aks),'kemudi'); pas(new THREE.CylinderGeometry(2.2*C,2.4*C,1.6*C,rapat(18)).rotateZ(-.16).translate((tx-1)*C,-(ty-6.4)*C,0),'alu','kemudi');
    const st=[kep[0]-5,kep[1]+4.5], S=28; for (const s of [-1,1]) { pas(sil(...pt(.93),s*zg,3.1,3,20),'aluGelap','kemudi'); pas(batang([...pt(.93),s*(zg+.6)],[st[0]+3.2,st[1],s*13],1.7,1.3,rapat(12)),'aluGelap','kemudi'); // jepitan melingkari tabung garpu
      pas(batang([st[0]+3.4,st[1]-.1,s*11.6],[st[0]-2.2,st[1]+1.2,s*(S+5)],1.15,1.15,rapat(12)),'besi','kemudi'); pas(batang([st[0]+.6,st[1]+.5,s*21],[st[0]-2.1,st[1]+1.2,s*(S+5.4)],1.75,1.85,rapat(16)),X.grip,'kemudi'); pas(gabung([sil(st[0]+.8,st[1]+.5,s*20.6,2.5,.6),sil(st[0]-2.2,st[1]+1.2,s*(S+5.8),2.2,.8)]),'karet','kemudi');
      pas(new THREE.BoxGeometry(4*C,2.4*C,3.6*C).translate((st[0]+3.4)*C,-(st[1]+.6)*C,s*17.4*C),'aluGelap','kemudi'); pas(pipa([[st[0]+5.4,st[1]+1,s*17],[st[0]+7.6,st[1]+1.6,s*22],[st[0]+5.2,st[1]+2.4,s*(S+4)]],.55,rapat(14),6),X.handel,'kemudi'); }
    pas(new THREE.CylinderGeometry(3.6*C,3.6*C,2.4*C,rapat(24)).rotateZ(1).translate((kep[0]-5)*C,-(kep[1]-4)*C,0),'plastik','kemudi'); pas(new THREE.CylinderGeometry(3*C,3*C,.3*C,rapat(24)).translate(0,1.4*C,0).rotateZ(1).translate((kep[0]-5)*C,-(kep[1]-4)*C,0),'layar','kemudi'); // takometer
    pas(pipa([[st[0]+5,st[1]+1.4,14],[kep[0]+4,kep[1]+4,10],[...pt(.6),9.6],[WB-9,-14,7]],.36,rapat(28),5),'karet','kemudi');
    const jalur=jm==='tegak'?[[kep[0]-5,kep[1]+3,-5],[98,-46,-6.4],[74,-47,-9]]:[[kep[0]-5,kep[1]+3,-5],[102,-24,-5],[84,-20,-6],[62,-12,-7]]; pas(pipa(jalur,.36,rapat(24),5),'karet','deckOrSpine');
    // mesin
    let ujung; const turbo=(ke,x,y,z,mx=bahan)=>{ const n=rapat(26); pas(gabung([new THREE.TorusGeometry(3.6*C,1.7*C,rapat(9),n).translate(x*C,-y*C,z*C),sil(x,y,z,2.6,5.4),sil(x,y,z+4.4,3.2,2.6)]),'alu',ke); pas(gabung([new THREE.TorusGeometry(3.2*C,1.6*C,rapat(9),n).translate(x*C,-y*C,(z-6)*C),sil(x,y,z-6,2.4,3)]),'leher',ke); };
    if (cvt) {
      const mz=(geo,mat)=>pas(geo,X.mesin(mat),'swingarmOrCvtCase'); remBelakang(pas,'swingarmOrCvtCase',[0,0],X);
      mz(panel("M-11-6C-9-15 2-18 14-16L48-14C58-12 60 1 51 6C36 11 10 11-2 9C-10 7-13 1-11-6Z",5.2),'aluGelap').position.z=-7.4*C;
      // tutup CVT drag: berlubang, puli depan dan kampas ganda kelihatan
      mz(panel("M-7-5C-5-12 4-14 14-12.6L46-11C53-9 54 0 47 3.4C34 7 10 7.6 0 6C-7 4.4-8.6 0-7-5Z",1.4,'',.9),'alu').position.z=-13.2*C;
      pas(gabung([sil(41,-4,-15,7,.8,30),sil(5,-3,-15,7.4,.8,30)]),'cakram','swingarmOrCvtCase'); pas(gabung([sil(41,-4,-15.8,3.6,1.6,20),sil(5,-3,-15.8,4,1.6,20)]),'aluGelap','swingarmOrCvtCase'); pas(gabung([batang([41,-10.6,-15.2],[5,-10,-15.2],.8,.8,8),batang([41,2.6,-15.2],[5,4,-15.2],.8,.8,8)]),'karet','swingarmOrCvtCase');
      pas(gabung(Array.from({length:12},(_,i)=>{const d=i<6, a=i%6*Math.PI/3; return sil((d?41:5)+Math.cos(a)*5.4,(d?-4:-3)+Math.sin(a)*5.4,-15.6,.5,.8,6);})),'krom','swingarmOrCvtCase');
      mz(panel("M24-13L52-16L57 0L28 5Z",6.4),'aluGelap').position.z=3*C; mz(sil(43,-4,10.4,7.2,2.6,30),'aluGelap'); mz(gabung(Array.from({length:12},(_,i)=>new THREE.BoxGeometry(4.6*C,.5*C,.6*C).translate(3.6*C,0,0).rotateZ(i*Math.PI/6).translate(43*C,4*C,11.9*C))),'alu');
      mz(gabung(Array.from({length:9},(_,i)=>new THREE.CylinderGeometry(6.6*C,6.6*C,.7*C,rapat(18)).rotateZ(Math.PI/2).translate((54+i*1.7)*C,6*C,1*C))),'alu'); mz(new THREE.CylinderGeometry(5.6*C,6.2*C,5*C,rapat(18)).rotateZ(-Math.PI/2).translate(71.6*C,6*C,1*C),'aluGelap'); mz(batang([0,0,-11],[0,0,12],1.5),'krom');
      // throttle body downdraft: tegak lurus di atas head, menghirup langsung dari celah rel tanpa boks filter
      const sw='swingarmOrCvtCase', kr=X.pakai('warnaTabung','emas'), tb=(a,b,j,k=j,m='alu',n=20)=>pas(batang(a,b,j,k,rapat(n)),m,sw);
      tb([66.4,-10.5,1],[65.4,-15,1],2.5,2.9,'aluGelap'); tb([65.4,-14.6,1],[65,-16.6,1],3.5,3.5,'karet'); tb([65,-16.4,1],[63.8,-22.6,1],3.1,3.1); pas(gabung([sil(64.4,-19.4,1,.6,11,10),sil(64.4,-19.4,6.6,1.9,1.4,16)]),'krom',sw); // poros kupu-kupu dan puli gas
      tb([69.6,-20.4,1],[66.4,-16.4,1],1,1.2,'merah',10); pas(batang([70.2,-21,-4.6],[70.2,-21,6.6],.9,.9,rapat(10)),kr,sw); pas(pipa([[70.2,-21,-4.6],[66,-17,-8],[56,-14,-9],[44,-17,-8]],.45,rapat(18),6),'karet',sw); // injektor, rel bensin, selang
      if (g.turbo==='ya') { // rumah keong di kanan mesin, pipa tekan masuk ke tutup throttle body
        tb([63.8,-22.4,1],[63.2,-25.8,1],3.3,3.9); pas(new THREE.SphereGeometry(3.9*C,rapat(18),rapat(10),0,Math.PI*2,0,Math.PI/2).scale(1,.5,1).translate(63.2*C,25.8*C,1*C),'alu',sw); turbo(sw,46,-20,12.4);
        pas(pipa([[49.4,-21.6,12.6],[56,-24.4,12],[61,-24.6,7],[63.2,-24.4,3.4]],1.7,rapat(22),rapat(10)),'alu',sw); pas(pipa([[68,-1,5],[69,5,9],[62,4,13],[52,-8,12],[47,-17,8]],1.5,rapat(28),rapat(9)),'leher',sw); pas(gabung([sil(56,-24.4,12,0.01,.01,3),batang([54.6,-23.9,12.2],[55.8,-24.3,12],2.1,2.1,rapat(12)),batang([61.8,-24.5,5.6],[62.6,-24.5,4.4],2.1,2.1,rapat(12))]),'karet',sw);
      } else { pas(pipa([[69,-.6,3],[70.6,6,4.6],[64,9,6],[54,4.4,6.4],[50,5.4,6.8]],2,rapat(24),rapat(10)),X.knalpot(lv>3?'leher':lv>1?'krom':'besi'),sw); tb([63.8,-22.4,1],[63,-26.6,1],2.9,3.1,kr); tb([63,-26.4,1],[62.2,-30.6,1],3.1,5,kr,24); tb([62.24,-30.3,1],[62.2,-30.5,1],3.6,3.6,'karet'); }
      for (const s of [-1,1]) { const a=[59,3], b=[52-Math.max(0,-A[0]),-7], z=s*8.6; pas(batang([...a,z],[...b,z],1.7,1.7,10),'krom','deckOrSpine'); pas(gabung([a,b].map(e=>sil(...e,z,2.3,2.2,14))),'aluGelap','deckOrSpine'); }
      const u0=knalpot((geo,mat)=>pas(geo,X.knalpot(mat),'exhaust'),id,Math.max(2,lv),g); ujung=[u0[0]+A[0],u0[1]+A[1],u0[2]];
    } else {
      const zl=8.4; for (const s of [-1,1]) { pas(batang([...A,s*zl],[...PV,s*7],1.9,2.3,rapat(12)),rk,'swingarmOrCvtCase'); pas(panel(`M${(A[0]-6).toFixed(1)} ${(A[1]-3).toFixed(1)}L${(A[0]+7).toFixed(1)} ${(A[1]-3.2).toFixed(1)}L${(A[0]+7).toFixed(1)} ${(A[1]+3.2).toFixed(1)}L${(A[0]-6).toFixed(1)} ${(A[1]+3).toFixed(1)}Z`,.6,'',.4),'aluGelap','swingarmOrCvtCase').position.z=s*(zl+1.2)*C; }
      const zc=-zl-.2; pas(gabung([batang([A[0]+2,A[1]-6,zc],[PV[0]+4,-8,zc],.7),batang([A[0]+2,A[1]+6,zc],[PV[0]+4,4,zc],.7)]),'emas','swingarmOrCvtCase'); pas(sil(A[0],A[1],zc,7.2,.7,30),'emas','swingarmOrCvtCase'); pas(batang([...A,-zl-2.4],[...A,zl+2.4],1.3),'krom','swingarmOrCvtCase'); remBelakang(pas,'swingarmOrCvtCase',A,X);
      const geser=n=>(geo,mat)=>{ const o=pas(geo,mat,n); o.position.x-=mt*C; return o; }, gm=geser('mesin'), gx=geser('exhaust'); Rangka3D.mesin((geo,m)=>gm(geo,X.mesin(m)),M.mesin); const u0=Rangka3D.knalpot((geo,m)=>gx(geo,X.knalpot(m)),M.knalpot,Math.max(2,lv),g); ujung=[u0[0]-mt,u0[1],u0[2]];
    }
    // sokbreker pendek: nyaris kaku, hanya meredam
    for (const z of cvt?[-11.5]:[-10.6,10.6]) { const a=[A[0]+2,A[1]-6], b=sbA, T=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,z], L=[], N=rapat(70); pas(batang(T(0),T(1),1.2),'krom','rearShock'); pas(batang(T(0),T(.5),1.9),'besi','rearShock'); for (let i=0;i<=N;i++) { const w=i/N*Math.PI*12, p=T(.36+i/N*.54); L.push([p[0]+Math.cos(w)*2.9,p[1],z+Math.sin(w)*2.9]); } pas(pipa(L,.6+kk.keras*.04,rapat(110),6),pegas,'rearShock'); pas(batang(T(.9),T(.96),3.6,3.6,rapat(16)),'alu','rearShock'); if (adaTabung(g)) tabungShock(pas,T,X,-7); pas(batang([...b,z],[...b,Math.sign(z)*zr],1.2,1.2,8),'krom','deckOrSpine'); }

    // injakan mundur: braket segitiga dari rel, batang injakan berulir, dan pelindung tumit. Letaknya tepat di bawah telapak
    const [kx,ky]=P.kaki, zk=cvt?17:12.6; for (const s of [-1,1]) { pas(gabung([[26,-30-q],[2,-32.4-q*.9]].map(([x,y])=>batang([x,y,s*zr],[kx+(x>9?1.6:-1.6),ky,s*(zk-.6)],1,1,rapat(9)))),rk,'deckOrSpine'); pas(batang([kx-2.4,ky,s*(zk-.6)],[kx+2.4,ky,s*(zk-.6)],1.9,1.9,rapat(12)),'aluGelap','deckOrSpine');
      pas(batang([kx,ky,s*(zk-1.6)],[kx,ky,s*(zk+9.4)],1.15,1.15,rapat(12)),'alu','deckOrSpine'); pas(gabung([1.6,3.4,5.2,7,8.8].map(z=>sil(kx,ky,s*(zk+z),1.45,.7,12))),'aluGelap','deckOrSpine');
      pas(panel(`M${kx-9} ${ky-9}L${kx-3} ${ky-10}L${kx+1} ${ky-2}L${kx-5} ${ky-1}Z`,.5,'',.4),'aluGelap','deckOrSpine').position.z=s*(zk+.2)*C;
      if (!cvt||s>0) pas(gabung([batang([kx,ky+1,s*(zk+1)],[kx+13,ky+2.6,s*(zk+1.6)],.7,.6,8),batang([kx+13,ky+2.6,s*(zk+1)],[kx+13,ky+2.6,s*(zk+5)],.9,.9,8)]),'alu','deckOrSpine'); }

    // Top Fuel: palang anti-standing sampai belakang roda, supercharger di atas mesin, dan ransel parasut di bawah ujung jok
    if (fuel) { const xb=A[0]-64, yb=r-6.4, L=[]; for (const s of [-1,1]) { L.push(batang([-6,-34-q*.8,s*zr],[-24,-16,s*11],1.2,1.2,rapat(10)),batang([-24,-16,s*11],[xb,yb,s*9],1.3,1.1,rapat(10)),batang([24,4,s*11.4],[xb,yb,s*9],1.1,1.1,rapat(10)),batang([-24,-16,s*11],[-16,8,s*11.2],.9,.9,8)); }
      for (const t of [.35,.7,1]) L.push(batang([-24+(xb+24)*t,-16+(yb+16)*t,-11+2*t],[-24+(xb+24)*t,-16+(yb+16)*t,11-2*t],.9,.9,8)); pas(gabung(L),rk,'deckOrSpine');
      for (const s of [-1,1]) { pas(new THREE.TorusGeometry(3.4*C,1.7*C,rapat(9),rapat(22)).translate(xb*C,-(yb+1)*C,s*6.6*C),'karet','deckOrSpine'); pas(sil(xb,yb+1,s*6.6,2.6,3,18),'alu','deckOrSpine'); }
      pas(panel('M-26-33L-10-31L-11-21L-25-23Z'.replace(/-(\d+)L/g,(_,y)=>`-${+y-q*0}L`),5.2,'',1.4),aks,'deckOrSpine'); pas(gabung([-22,-15].map(x=>new THREE.BoxGeometry(1.4*C,11.6*C,11.4*C).translate(x*C,27*C,0))),'karet','deckOrSpine');
      const ke=cvt?'swingarmOrCvtCase':'mesin', [bx,by]=cvt?[40,-24]:jm==='tidur'?[62,-21]:[50,-30], w=cvt?8.4:9.4; if (cvt||jm!=='tegak') { pas(new THREE.BoxGeometry(17*C,8*C,w*C).translate((bx-(cvt?0:mt))*C,-by*C,0),'alu',ke); pas(gabung(Array.from({length:7},(_,i)=>new THREE.BoxGeometry(1*C,8.8*C,(w+.8)*C).translate((bx-(cvt?0:mt)+(i-3)*2.4)*C,-by*C,0))),'aluGelap',ke); } }

    if (g.neon&&g.neon!=='mati') { const n=new THREE.Mesh(new THREE.PlaneGeometry(2.1,1.3),new THREE.MeshBasicMaterial({color:g.neon,map:Motor3D.glow(),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false})); n.rotation.x=-Math.PI/2; n.position.set(LP/2*C,.012,0); luar.add(n); }
    for (const n in rig) ringkas(rig[n]);
    let org=null; if (opsi.orang) { { const zt=S+1; org=pengendara(g,{pg:[1,-46-q],kk:[kx-7,ky+.2],wb:WB,bahu:[58,-66-q*.6],genggam:[st[0]-1.1,st[1]+.9,zt]},st,zk-1.4); } org.name='rider'; badan.add(org); }
    const api=semburan(ujung); badan.add(api); if (opsi.hantu) jadiHantu(luar);
    Object.assign(luar.userData,{depan:dp,belakang:bl,poros,badan,orang:org,api,lampu:V(pt(.9)[0]+5,pt(.9)[1]),r:r*C,rd:r*C,wb:LP*C,buang,rig,siluet:'rebah',label:LABEL,mata:org?org.userData.kepala.position.clone():null});
    return luar;
  }
  return {buat, LABEL, dipakai:g=>g.sasis==='rebah'};
})();
