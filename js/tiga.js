// Panggung 3D: bengkel, lintasan, kamera, dan efek. Dipanggil dari index.html.
const Tiga = (() => {
  let R, siap=false, mutu='tinggi', cam, pmrem, W=0, H=0, wadah=null, dpr=1;
  const warna=(c,k=1)=>new THREE.Color(c).multiplyScalar(k), kv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t};
  const S=(color,roughness=.85,x)=>new THREE.MeshStandardMaterial({color,roughness,...x});
  function mulai() {
    R=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'}); R.toneMapping=THREE.ACESFilmicToneMapping; R.toneMappingExposure=1.05; R.shadowMap.enabled=true; R.shadowMap.type=THREE.PCFSoftShadowMap;
    R.domElement.style.cssText='position:absolute;inset:0;width:100%;height:100%;display:block'; R.domElement.setAttribute('aria-hidden','true');
    R.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();siap=false;R.domElement.remove();Tiga.putus&&Tiga.putus()});
    pmrem=new THREE.PMREMGenerator(R); cam=new THREE.PerspectiveCamera(40,1,.05,900); siap=true;
  }
  // ketajaman dibatasi supaya lancar di iPhone 11 dan sejenisnya: 1,5 penuh, 1,25 Mode Hemat
  const batasDpr=()=>Math.min(devicePixelRatio||1,mutu!=='tinggi'?1.25:1.5);
  function pasang(el) { if (R.domElement.parentNode!==el) { el.prepend(R.domElement); W=0; } wadah=el; ukur(); }
  function ukur() { const w=wadah.clientWidth, h=wadah.clientHeight; if (w<8||h<8) return false; if (w!==W||h!==H||R.getPixelRatio()!==dpr) { W=w;H=h; R.setPixelRatio(dpr); R.setSize(w,h,false); } return true; }
  function cahayaLingkungan(langitWarna, kotak) { const s=new THREE.Scene(); s.add(new THREE.Mesh(new THREE.SphereGeometry(20,24,16),new THREE.MeshBasicMaterial({side:THREE.BackSide,map:kv(32,128,(x,w,h)=>{const q=x.createLinearGradient(0,0,0,h);langitWarna.forEach((c,i)=>q.addColorStop(i/(langitWarna.length-1),c));x.fillStyle=q;x.fillRect(0,0,w,h)})})));
    for (const [x,y,z,w,h,c,k] of kotak) { const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:warna(c,k),side:THREE.DoubleSide})); m.position.set(x,y,z); m.lookAt(0,0,0); s.add(m); } return pmrem.fromScene(s,.02).texture; }

  // ---------- bengkel ----------
  let bk=null, sudut=.62, tinggi=.3, motorB=null, kunciB='', panjangB=0;
  function buatBengkel() {
    const s=new THREE.Scene(); s.background=new THREE.Color('#0a4244'); s.fog=new THREE.Fog('#0a4244',7,16);
    s.environment=cahayaLingkungan(['#24595a','#0e3b3d','#1b1a18'],[[0,7,1,9,3,'#fff4d8',7],[-7,3,5,2,6,'#dff4ff',5],[8,3,4,2,5,'#ffe6b0',4],[0,2,-9,12,1.2,'#8fd8d4',1.5]]);
    const lantai=kv(1024,1024,(x,w,h)=>{x.fillStyle='#69665f';x.fillRect(0,0,w,h);for(let i=0;i<26000;i++){const v=80+acak(i)*60;x.fillStyle=`rgba(${v},${v},${v-6},.22)`;x.fillRect(acak(i+.3)*w,acak(i+.7)*h,2.4,2.4)}x.strokeStyle='rgba(20,20,20,.55)';x.lineWidth=3;for(let i=0;i<=4;i++){x.beginPath();x.moveTo(i*256,0);x.lineTo(i*256,h);x.moveTo(0,i*256);x.lineTo(w,i*256);x.stroke()}for(const[a,b,q]of[[300,640,70],[720,420,46],[560,800,30]]){const g=x.createRadialGradient(a,b,2,a,b,q);g.addColorStop(0,'rgba(15,13,12,.6)');g.addColorStop(1,'rgba(15,13,12,0)');x.fillStyle=g;x.fillRect(a-q,b-q,q*2,q*2)}});
    const l=new THREE.Mesh(new THREE.PlaneGeometry(12,12),S('#ffffff',.38,{map:lantai,metalness:.1})); l.rotation.x=-Math.PI/2; l.receiveShadow=true; s.add(l);
    // dinding seng bergelombang
    const n=220, g=new THREE.PlaneGeometry(12,4.4,n,1), p=g.attributes.position; for (let i=0;i<p.count;i++) p.setZ(i,Math.sin(p.getX(i)*24)*.028); g.computeVertexNormals(); const seng=S('#128b8d',.5,{metalness:.35});
    for (const [x,z,a] of [[0,-2.6,0],[-4.6,0,Math.PI/2],[4.6,0,-Math.PI/2],[0,5.6,Math.PI]]) { const d=new THREE.Mesh(g,seng); d.position.set(x,2.2,z); d.rotation.y=a; d.receiveShadow=true; s.add(d); }
    const T=(geo,m,x,y,z,o=s)=>{const q=new THREE.Mesh(geo,m);q.position.set(x,y,z);q.castShadow=q.receiveShadow=true;o.add(q);return q}, K=(a,b,c)=>new THREE.BoxGeometry(a,b,c);
    const tanda=kv(1024,240,(x,w,h)=>{x.fillStyle='#ffd21f';x.fillRect(0,0,w,h);x.fillStyle='#d81e2c';x.fillRect(0,h-34,w,34);x.fillRect(0,0,w,12);x.font='132px "Changa One",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('BENGKEL MALAM',w/2,h/2-6,w-60)});
    T(new THREE.PlaneGeometry(2.9,.68),S('#ffffff',.6,{map:tanda,emissive:'#ffffff',emissiveMap:tanda,emissiveIntensity:.35}),.7,2.15,-2.53);
    const papan=T(K(1.5,1,.05),S('#d9c391',.9),-1.75,1.75,-2.54), alat=S('#c9cdd3',.25,{metalness:1}); for (let i=0;i<7;i++) { const h=.34+i*.045, x=-2.3+i*.18; T(K(.035,h,.02),alat,x,2.05-h/2,-2.49); const c=T(new THREE.TorusGeometry(.04,.015,8,18),alat,x,2.08,-2.49); c.castShadow=false; }
    for (const [x,w] of [[-2.35,'#d81e2c'],[2.75,'#d81e2c']]) { T(K(.85,.98,.5),S(w,.32,{metalness:.35}),x,.57,-2.15); for (let i=0;i<5;i++) { T(K(.77,.16,.02),S('#a81420',.4,{metalness:.3}),x,.2+i*.18,-1.89); T(K(.5,.02,.03),alat,x,.25+i*.18,-1.87); } T(K(.89,.04,.54),S('#1b1c1f',.6),x,1.08,-2.15); }
    for (let i=0;i<4;i++) { const b=T(new THREE.TorusGeometry(.24,.075,14,36),S('#141416',.9),1.75,.09+i*.15,-2.05); b.rotation.x=Math.PI/2; b.rotation.z=i; }
    T(new THREE.CylinderGeometry(.17,.17,.5,24),S('#1f5fd0',.4,{metalness:.4}),-3.2,.25,-1.7); T(new THREE.CylinderGeometry(.17,.17,.5,24),S('#ffd21f',.4,{metalness:.4}),-3.6,.25,-1.45);
    for (const x of [-1.1,1.6]) { T(K(1.5,.05,.12),S('#ffffff',.4,{emissive:'#fff3d6',emissiveIntensity:2.6}),x,3.35,-.5).castShadow=false; T(K(1.6,.05,.2),S('#d8d8d4',.5),x,3.4,-.5).castShadow=false; }
    s.add(new THREE.HemisphereLight('#cfeeea','#3b352c',.35)); const sp=new THREE.SpotLight('#fff1d2',9,14,.72,.6,1.2); sp.position.set(1.4,4,2.6); sp.target.position.set(.6,.3,0); sp.castShadow=true; sp.shadow.mapSize.set(1536,1536); sp.shadow.bias=-.0004; sp.shadow.radius=5; s.add(sp,sp.target);
    const sb=new THREE.PointLight('#8fe0ff',1.6,7,1.4); sb.position.set(-2,1.8,1.8); s.add(sb); return s;
  }
  function bengkelR(el, g) {
    if (!siap) return false; pasang(el); if (W<8) return false; bk=bk||buatBengkel();
    const k=JSON.stringify(g); if (A1) bersihS(); if (k!==kunciB) { if (motorB) { bk.remove(motorB); Motor3D.lepaskan(motorB); } motorB=Motor3D.buat(g); motorB.position.set(-(motorB.userData.wb||1.24)/2,0,0); panjangB=Math.max(0,(motorB.userData.wb||1.24)-1.28); bk.add(motorB); kunciB=k; }
    R.toneMappingExposure=.8; kameraB(W/H); R.shadowMap.enabled=mutu==='tinggi'; R.render(bk,cam); return true;
  }
  function kameraB(asp) { cam.aspect=asp; cam.fov=30; const jauh=Math.max(3.1,2.55/Math.tan(cam.fov*Math.PI/360)/asp*.5+.25)+panjangB*1.5, a=sudut; cam.near=.05; cam.position.set(Math.sin(a)*jauh,.42+tinggi*2.6,Math.cos(a)*jauh); cam.lookAt(0,.5,0); cam.updateProjectionMatrix(); }
  function putarB(dx, dy) { sudut-=dx*.009; sudut=Math.atan2(Math.sin(sudut),Math.cos(sudut)); tinggi=Math.min(.95,Math.max(.02,tinggi+dy*.004)); if (bk&&motorB) { kameraB(W/H); R.render(bk,cam); } }

  // gambar kecil untuk daftar motor: dirender di kanvas utama lalu disalin
  const kecil=new Map(); let sk=null;
  function thumb(ctx, w, h, g) {
    if (!siap) return false; const k=JSON.stringify(g)+w+h+mutu; let c=kecil.get(k);
    if (!c) { if (!sk) { sk=new THREE.Scene(); sk.environment=cahayaLingkungan(['#5b8f8e','#1d5a5b','#0b2a2b'],[[0,7,2,9,4,'#ffffff',6],[-6,3,5,2,5,'#ffffff',4],[7,3,4,2,5,'#ffe6b0',3]]); const d=new THREE.DirectionalLight('#fff4de',1.7); d.position.set(2,4,4); sk.add(d,new THREE.HemisphereLight('#ffffff','#2b4a48',.5)); }
      const m=Motor3D.buat(g,{kecil:true}); m.position.x=-(m.userData.wb||1.26)/2; sk.add(m); const pw=W, ph=H, pr=R.getPixelRatio(), d=Math.min(2,devicePixelRatio||1); R.setPixelRatio(d); R.setSize(w,h,false); R.setClearColor('#0b4c4e',1); cam.aspect=w/h; cam.fov=22; cam.near=.05; cam.position.set(2.1,1.25,Math.max(3.1,1.13*h/w*0+3.1)); cam.lookAt(0,.5,0); cam.updateProjectionMatrix(); R.render(sk,cam);
      c=document.createElement('canvas'); c.width=w*d; c.height=h*d; c.getContext('2d').drawImage(R.domElement,0,0); sk.remove(m); Motor3D.lepaskan(m); R.setPixelRatio(pr); if (pw>8) R.setSize(pw,ph,false); if (kecil.size>40) kecil.clear(); kecil.set(k,c); }
    ctx.drawImage(c,0,0,w,h); return true;
  }

  // ---------- lintasan ----------
  const SUAS = {
    kampung:{langit:['#3d5f9e','#e48a63','#ffd49a','#c98a5c'], kabut:'#eeb27e', f:[50,330], mat:'#ffc98a', mk:1.7, arah:[-6,5,7], hemi:['#ffd9b0','#6b4a34',.45], tanah:'#8a6a42', matahari:['#fff1c0',26,.16,-.55]},
    sirkuit:{langit:['#05060f','#1c1640','#47265a','#2a1c38'], kabut:'#2a1d3e', f:[55,330], mat:'#dfe8ff', mk:1.7, arah:[4,9,6], hemi:['#8c8fd0','#2b2a30',.55], tanah:'#33472f', malam:1, matahari:['#f6eccd',14,.42,-.6]},
    basah:{langit:['#44565f','#7f949b','#b7c5c6','#8a9a98'], kabut:'#9fb0b1', f:[18,190], mat:'#dbe8ec', mk:.9, arah:[3,9,4], hemi:['#c5d6da','#33453c',.95], tanah:'#2f4b38', hujan:1},
    pantai:{langit:['#41407f','#e2557a','#ffb56b','#ffd999'], kabut:'#f39a76', f:[70,420], mat:'#ffb37c', mk:2.3, arah:[8,4,-7], hemi:['#ffc0a4','#7d5a4c',.8], tanah:'#dcb27a', matahari:['#ffe9ad',34,.07,-.32]},
    kota:{langit:['#04060f','#101a40','#3f2a63','#8a3f6c'], kabut:'#33275a', f:[60,400], mat:'#c9d4ff', mk:1.3, arah:[5,9,6], hemi:['#7d86cf','#2a2733',.55], tanah:'#4b4856', malam:1}
  };
  let sr=null, dt_=null;
  // Satu InstancedMesh per bagian. Tempat diurutkan menurut x, lalu tiap 6 m hanya potongan di sekitar kamera yang digambar.
  // lod: {jauh: bagian sederhana untuk yang lebih jauh dari dekat, dekat, batas: jarak pandang terjauh}
  function ulang(s, bagian, tempat, bayang=true, lod={}) {
    const M=new THREE.Matrix4(), q=new THREE.Quaternion(), Y=new THREE.Vector3(0,1,0), c=new THREE.Color(), v=new THREE.Vector3(), z=new THREE.Vector3(); if (!tempat.length) return;
    tempat=[...tempat].sort((a,b)=>a.x-b.x); const N=tempat.length, mat4=new Float32Array(N*16), xs=tempat.map(t=>t.x);
    tempat.forEach((t,i)=>{ q.setFromAxisAngle(Y,t.a||0); M.compose(v.set(t.x,t.y||0,t.z),q,z.set(t.s||1,t.h||t.s||1,t.s||1)); M.toArray(mat4,i*16); });
    const buat=(L,mode)=>L.forEach(([geo,mat,berwarna])=>{ const I=new THREE.InstancedMesh(geo,mat,N); let w=null; if (berwarna!==undefined) { w=new Float32Array(N*3); tempat.forEach((t,i)=>c.set(t.w[berwarna]).toArray(w,i*3)); I.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(w),3); }
      I.instanceMatrix.array.set(mat4); I.frustumCulled=false; I.castShadow=bayang&&mode!=='jauh'; I.receiveShadow=mode!=='jauh'; s.add(I); (s.userData.potong||(s.userData.potong=[])).push({I,xs,mat4,w,mode,dekat:lod.dekat||0,batas:lod.batas||1e4,a:-1,b:-1}); });
    buat(bagian,lod.jauh?'dekat':'semua'); if (lod.jauh) buat(lod.jauh,'jauh');
  }
  const cariX=(xs,x)=>{ let a=0,b=xs.length; while(a<b){ const m=(a+b)>>1; if (xs[m]<x) a=m+1; else b=m; } return a; };
  function saringDua(s, x) { const U=s.userData; if (U.xs!==undefined&&Math.abs(x-U.xs)<6) return; U.xs=x;
    for (const o of U.potong||[]) { const j=Math.min(o.batas,190), i=v=>cariX(o.xs,v), L=o.mode==='dekat'?[[i(x-o.dekat),i(x+o.dekat)]]:o.mode==='jauh'?[[i(x-j),i(x-o.dekat)],[i(x+o.dekat),i(x+j)]]:[[i(x-j),i(x+j)]], I=o.I; let n=0; o.a=o.b=-1;
      for (const [a,b] of L) if (b>a) { I.instanceMatrix.array.set(o.mat4.subarray(a*16,b*16),n*16); if (o.w) I.instanceColor.array.set(o.w.subarray(a*3,b*3),n*3); n+=b-a; } I.count=n; I.visible=n>0; if (n) { I.instanceMatrix.needsUpdate=true; if (o.w) I.instanceColor.needsUpdate=true; } } }
  function saring(s, x) { const U=s.userData; if (U.xs!==undefined&&Math.abs(x-U.xs)<6) return; U.xs=x;
    for (const o of U.potong||[]) { const a=cariX(o.xs,o.mode==='jauh'?x+o.dekat:x-26), b=Math.max(a,cariX(o.xs,o.mode==='dekat'?x+o.dekat:x+o.batas)); if (a===o.a&&b===o.b) continue; o.a=a; o.b=b; const I=o.I, n=b-a; I.count=n; I.visible=n>0; if (!n) continue;
      I.instanceMatrix.array.set(o.mat4.subarray(a*16,b*16)); I.instanceMatrix.needsUpdate=true; if (o.w) { I.instanceColor.array.set(o.w.subarray(a*3,b*3)); I.instanceColor.needsUpdate=true; } } }
  const kotak=(a,b,c,x=0,y=0,z=0)=>new THREE.BoxGeometry(a,b,c).translate(x,y,z), tab=(r1,r2,h,n,x=0,y=0,z=0)=>new THREE.CylinderGeometry(r1,r2,h,n).translate(x,y,z), G=(...L)=>Motor3D.gabung(L);
  function acakTempat(n, dari, sampai, f) { return Array.from({length:n},(_,i)=>f(i,dari+(i+acak(i*3.1+n)*.7)/n*(sampai-dari))); }
  // dunia: tambahkan jalan penghubung dan rumah bengkel di belakang garis start, dengan suasana malam
  function buatTrek(trek, jarak, dunia) {
    const s=new THREE.Scene(), A=dunia?Dunia.malamkan(SUAS[trek]):SUAS[trek], ujung=jarak+260, dari=-45, pj=ujung-dari, tg=(ujung+dari)/2; s.fog=new THREE.Fog(A.kabut,...A.f);
    // langit
    const kub=new THREE.Mesh(new THREE.SphereGeometry(700,40,24),new THREE.MeshBasicMaterial({side:THREE.BackSide,fog:false,depthWrite:false,map:kv(A.malam?4096:1024,A.malam?2048:1024,(x,w,h)=>{const q=x.createLinearGradient(0,0,0,h*.56);[0,.55,.88,1].forEach((p,i)=>q.addColorStop(p,A.langit[i]));x.fillStyle=q;x.fillRect(0,0,w,h);
      if(A.malam)for(let i=0;i<1500;i++){x.fillStyle=`rgba(255,255,255,${.25+acak(i)*.75})`;const z=acak(i+.5)>.95?3:1.6;x.fillRect(acak(i+.1)*w,acak(i+.2)*h*.46,z*.8,z)}
      else for(let i=0;i<46;i++){const a=acak(i)*w,b=h*(.2+acak(i+.4)*.26),r=50+acak(i+.8)*110;x.save();x.translate(a,b);x.scale(1,.16);const g=x.createRadialGradient(0,0,2,0,0,r);g.addColorStop(0,A.hujan?'rgba(225,233,235,.4)':'rgba(255,238,215,.38)');g.addColorStop(1,'rgba(255,240,220,0)');x.fillStyle=g;x.fillRect(-r,-r,r*2,r*2);x.restore()}})})); kub.renderOrder=-2; s.add(kub);
    if (A.matahari) { const [c,r,ty,tz]=A.matahari, b=new THREE.Vector3(1,ty,tz).normalize().multiplyScalar(560), m=new THREE.Mesh(new THREE.CircleGeometry(r,40),new THREE.MeshBasicMaterial({color:c,fog:false,depthWrite:false})), h=new THREE.Mesh(new THREE.PlaneGeometry(r*9,r*9),new THREE.MeshBasicMaterial({map:Motor3D.glow(),color:c,fog:false,transparent:true,opacity:.36,blending:THREE.AdditiveBlending,depthWrite:false})); for (const o of [h,m]) { o.position.copy(b); o.lookAt(0,0,0); o.renderOrder=-1; kub.add(o); } }
    s.environment=cahayaLingkungan([A.langit[0],A.langit[1],A.langit[2],A.tanah],A.malam?[[0,8,4,10,2,'#eaf0ff',5],[0,7,-8,10,2,'#ffd9a0',4],[9,4,0,3,3,'#ff9ad0',2]]:[[-6,6,7,5,5,A.mat,A.hujan?2:3],[6,7,-5,6,4,'#ffffff',A.hujan?2:2.5]]);
    s.add(new THREE.HemisphereLight(...A.hemi)); const mt=new THREE.DirectionalLight(A.mat,A.mk); mt.castShadow=true; mt.shadow.mapSize.set(1536,1536); Object.assign(mt.shadow.camera,{left:-7,right:9,top:7,bottom:-6,near:.5,far:34}); mt.shadow.bias=-.0006; mt.shadow.normalBias=.02; s.add(mt,mt.target);
    // tanah, aspal
    const tt=kv(512,512,(x,w,h)=>{x.fillStyle=A.tanah;x.fillRect(0,0,w,h);for(let i=0;i<9000;i++){x.fillStyle=acak(i)>.5?'rgba(255,255,255,.07)':'rgba(0,0,0,.12)';x.fillRect(acak(i+.2)*w,acak(i+.6)*h,3,3)}}); tt.wrapS=tt.wrapT=THREE.RepeatWrapping; tt.repeat.set((pj+500)/8,40);
    const tn=new THREE.Mesh(new THREE.PlaneGeometry(pj+500,320),S('#ffffff',1,{map:tt})); tn.rotation.x=-Math.PI/2; tn.position.set(tg+100,-.03,0); tn.receiveShadow=true; s.add(tn);
    const as=kv(1024,1024,(x,w,h)=>{x.fillStyle=A.hujan?'#33393d':'#3f3e42';x.fillRect(0,0,w,h);for(let i=0;i<90000;i++){const v=acak(i);x.fillStyle=v>.55?`rgba(190,190,195,${.04+v*.08})`:'rgba(0,0,0,.16)';x.fillRect(acak(i+.21)*w,acak(i+.63)*h,1.1,1.1)}
      for(const c of[.355,.645]){const g=x.createLinearGradient(0,h*(c-.055),0,h*(c+.055));g.addColorStop(0,'rgba(8,8,9,0)');g.addColorStop(.5,'rgba(8,8,9,.5)');g.addColorStop(1,'rgba(8,8,9,0)');x.fillStyle=g;x.fillRect(0,h*(c-.055),w,h*.11)}
      x.fillStyle='#eceae0';x.fillRect(0,h*.496,w*.5,h*.011);x.fillRect(0,h*.045,w,h*.011);x.fillRect(0,h*.944,w,h*.011)}); as.wrapS=THREE.RepeatWrapping; as.repeat.set(pj/9,1);
    const kasar=A.hujan?kv(512,512,(x,w,h)=>{x.fillStyle='#8c8c8c';x.fillRect(0,0,w,h);for(let i=0;i<34;i++){const a=acak(i)*w,b=acak(i+.3)*h,r=26+acak(i+.6)*62;x.save();x.translate(a,b);x.scale(1.7,.55);const g=x.createRadialGradient(0,0,2,0,0,r);g.addColorStop(0,'#080808');g.addColorStop(.7,'#141414');g.addColorStop(1,'rgba(140,140,140,0)');x.fillStyle=g;x.fillRect(-r,-r,r*2,r*2);x.restore()}}):null; if (kasar) { kasar.colorSpace=THREE.NoColorSpace; kasar.wrapS=THREE.RepeatWrapping; kasar.repeat.set(pj/9,1); }
    const jl=new THREE.Mesh(new THREE.PlaneGeometry(pj,9),S('#ffffff',A.hujan?1:A.malam?.62:.85,{map:as,roughnessMap:kasar,metalness:A.hujan?.15:0})); jl.rotation.x=-Math.PI/2; jl.position.x=tg; jl.receiveShadow=true; s.add(jl);
    // pembatas merah putih
    const pb=kv(256,32,(x,w,h)=>{x.fillStyle='#efede6';x.fillRect(0,0,w,h);x.fillStyle='#d81e2c';x.fillRect(0,0,w/2,h)}); pb.wrapS=THREE.RepeatWrapping; pb.repeat.set(pj/3,1); for (const z of [-4.95,4.95]) { const m=new THREE.Mesh(new THREE.BoxGeometry(pj,.42,.22),S('#ffffff',.6,{map:pb})); m.position.set(tg,.21,z); m.receiveShadow=m.castShadow=true; s.add(m); }
    // garis start dan finis, gapura
    const papan=(t,b,f='#ffffff')=>kv(1024,200,(x,w,h)=>{x.fillStyle=b;x.fillRect(0,0,w,h);x.fillStyle=f;x.font='150px "Changa One",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(t,w/2,h/2+8,w-40)});
    const catur=kv(64,512,(x)=>{for(let i=0;i<2;i++)for(let j=0;j<16;j++){x.fillStyle=(i+j)%2?'#111':'#fff';x.fillRect(i*32,j*32,32,32)}});
    for (const [x,teks,w,fin] of [[0,'START','#0c7577'],[jarak,'FINIS','#d81e2c',1]]) { const X=x+1.26+.3, g=new THREE.Mesh(new THREE.PlaneGeometry(fin?1.2:.18,8.1),S('#ffffff',.7,fin?{map:catur}:{})); g.rotation.x=-Math.PI/2; g.position.set(X,.006,0); g.receiveShadow=true; s.add(g);
      const besi=S('#c9ccd2',.35,{metalness:.8}); for (const z of [-4.75,4.75]) { const L=[]; for (const [a,b] of [[-.14,-.14],[.14,-.14],[-.14,.14],[.14,.14]]) L.push(tab(.025,.025,4.6,8,a,2.3,b)); for (let i=0;i<11;i++) L.push(kotak(.02,.02,.3,(i%2?.14:-.14),.3+i*.4,0),kotak(.3,.02,.02,0,.3+i*.4,(i%2?.14:-.14))); const m=new THREE.Mesh(G(...L),besi); m.position.set(X,0,z); m.castShadow=true; s.add(m); }
      const p=papan(teks,w), m=new THREE.Mesh(new THREE.BoxGeometry(.16,1.05,9.9),[-1,1].map(()=>S('#ffffff',.5,{map:p,emissive:'#ffffff',emissiveMap:p,emissiveIntensity:A.malam?.75:.2})).concat(Array.from({length:4},()=>S(w,.5)))); m.position.set(X,4.45,0); m.castShadow=true; s.add(m); }
    for (let d=50;d<jarak;d+=50) { const t=papan(d+' m','#ffd21f','#17181a'), m=new THREE.Mesh(new THREE.PlaneGeometry(1.5,.5),S('#ffffff',.6,{map:t,emissive:'#ffffff',emissiveMap:t,emissiveIntensity:A.malam?.5:.1})); m.rotation.y=-Math.PI/2; m.position.set(d+1.5,1.5,-5.5); s.add(m); const k=new THREE.Mesh(tab(.035,.035,1.5,8,0,.75,0),S('#c9ccd2',.4,{metalness:.7})); k.position.set(d+1.53,0,-5.5); s.add(k); }
    // penonton
    const wr=['#e5262a','#ffd21f','#19a0a2','#f2f2ee','#ff7ab0','#5a6bd8','#35a853','#1e2024'], org=[]; for (const [a,b,n] of [[-9,20,74],[jarak-14,jarak+16,74]]) for (const z of [-1,1]) for (let i=0;i<n/2;i++) { const j=i+n*z+a; org.push({x:a+acak(j)*(b-a),z:z*(5.65+acak(j+.4)*2.3),a:(z>0?Math.PI:0)+(acak(j+.7)-.5),s:.94+acak(j+.2)*.12,w:[wr[Math.floor(acak(j+.9)*8)],['#2b2d38','#3f4a66','#5a4632'][Math.floor(acak(j+.6)*3)]],an:acak(j+.33)>.45}); }
    const kulit=S('#b07a56',.8), rb=S('#19171a',.95), bj=S('#ffffff',.85), cl=S('#ffffff',.9), badan=[[new THREE.CapsuleGeometry(.19,.36,5,12).scale(1.12,1,.72).translate(0,1.13,0),bj,0],[G(new THREE.CapsuleGeometry(.085,.62,4,8).translate(-.1,.42,0),new THREE.CapsuleGeometry(.085,.62,4,8).translate(.1,.42,0)),cl,1],[new THREE.SphereGeometry(.12,16,12).scale(.92,1.12,1).translate(0,1.6,0),kulit],[new THREE.SphereGeometry(.127,16,8,0,TAU,0,1.45).translate(0,1.63,-.012),rb]];
    const lengan=(a)=>G(...[-1,1].map(k=>{const g=new THREE.CapsuleGeometry(.055,.46,4,8);g.translate(0,a?.27:-.27,0);g.rotateZ(k*(a?-.35:.22));return g.translate(k*.23,1.33,0)})); const orangJauh=[[G(tab(.17,.2,.72,6,0,1.13,0)),bj,0],[tab(.17,.12,.85,5,0,.42,0),cl,1],[new THREE.IcosahedronGeometry(.135,0).translate(0,1.62,0),rb]], ORG={jauh:orangJauh,dekat:16,batas:150};
    ulang(s,badan,org,mutu==='tinggi',ORG); ulang(s,[[lengan(1),kulit]],org.filter(o=>o.an),false,{batas:26}); ulang(s,[[lengan(0),bj,0]],org.filter(o=>!o.an),false,{batas:26});
    // properti tiap lintasan
    const sisi=(n,z0,z1,f=()=>({}))=>[-1,1].flatMap(k=>acakTempat(n,dari,ujung,(i,x)=>({x,z:k*(z0+acak(i*7.7+k)*(z1-z0)),a:acak(i+k*.3)*TAU,s:.85+acak(i*1.7+k)*.35,...f(i,k)})));
    const n=Math.round(pj/14), daun=(c)=>S(c,.9,{side:THREE.DoubleSide});
    const lampuJalan=(jarakL,tg_)=>{ const T=[]; for (let x=dari;x<ujung;x+=jarakL) for (const k of [-1,1]) T.push({x:x+(k>0?jarakL/2:0),z:k*6.6,a:k>0?0:Math.PI}); const b=S('#777b88',.45,{metalness:.7}); ulang(s,[[G(tab(.05,.09,tg_,10,0,tg_/2,0),kotak(.07,.07,1.7,0,tg_,-.8)),b],[kotak(.24,.07,.6,0,tg_-.05,-1.5),S('#fff',.4,{emissive:'#ffe6b0',emissiveIntensity:3})]],T,false); ulang(s,[[new THREE.PlaneGeometry(9,8).rotateX(-Math.PI/2).translate(0,.012,-3.2),new THREE.MeshBasicMaterial({map:Motor3D.glow(),color:'#ffcf8a',transparent:true,opacity:.28,blending:THREE.AdditiveBlending,depthWrite:false})]],T,false); };
    if (trek==='kampung') { const rmh=[...sisi(Math.round(pj/17),12,14.5,(i,k)=>({a:k>0?Math.PI:0,s:1,w:[['#ead2ae','#8fc0b0','#e0a08a','#f0e8d2','#a9c7dd'][Math.floor(acak(i*3+k)*5)]]}))]; const at=new THREE.CylinderGeometry(.01,1,1,4,1).rotateY(Math.PI/4).scale(5.2,1.9,4.4).translate(0,4.05,0);
      ulang(s,[[kotak(6.4,3.1,5,0,1.55,0),S('#ffffff',.9),0],[at,S('#a5402c',.85)],[G(kotak(1,2.1,.08,-1.6,1.05,2.52),kotak(.08,1.1,.1,1.4,1.75,2.55),kotak(1.75,.08,.1,1.4,1.75,2.55),kotak(7,.12,1.5,0,2.95,3.1),kotak(.12,2.9,.12,-3.2,1.45,3.7),kotak(.12,2.9,.12,3.2,1.45,3.7)),S('#5e3d2a',.85)],[kotak(1.6,1,.06,1.4,1.75,2.52),S('#ffefb0',.4,{emissive:'#ffcf6a',emissiveIntensity:.7})]],rmh,false);
      const h=[]; for (let i=0;i<9;i++) { const g=new THREE.PlaneGeometry(.62,2.5,2,6), p=g.attributes.position; for (let j=0;j<p.count;j++) { const t=(p.getY(j)+1.25)/2.5, x=p.getX(j)*Math.sin(Math.min(1,t*1.15+.12)*Math.PI*.92); p.setXYZ(j,x,2+t*1.7-t*t*1.9,t*1.75); } g.computeVertexNormals(); g.rotateY(i*TAU/9+.2); h.push(g); } ulang(s,[[tab(.11,.17,2.1,10,0,1.05,0),S('#92a35c',.9)],[G(...h),daun('#4f9440')]],sisi(n,7.6,10.4),false); ulang(s,pohon('#4c7a35'),sisi(n,18,34,()=>({s:1.7})),false,pohonL('#4c7a35')); }
    if (trek==='sirkuit') { const T=[]; for (let x=-30;x<jarak+60;x+=24) T.push({x,z:-13.5,a:0},{x:x+6,z:14.5,a:Math.PI}); const tr=[]; for (let i=0;i<7;i++) tr.push(kotak(20,.5*(i+1),.95,0,.25*(i+1),1.6-i*.95)); ulang(s,[[G(...tr),S('#6a6684',.9)],[G(kotak(21,.18,8,0,6.6,-1.4),...[-10,-3.3,3.3,10].map(x=>tab(.09,.09,6.6,8,x,3.3,-4.8))),S('#c42233',.5,{metalness:.3})]],T,false); const P=[]; T.forEach((t,ti)=>{ for (let i=0;i<7;i++) for (let j=0;j<11;j++) { const q=ti*97+i*13+j; if (acak(q)<.42) continue; const lx=-9+j*1.8+acak(q+.3)*.6, lz=1.7-i*.95, k=t.a?-1:1; P.push({x:t.x+k*lx,y:.5*(i+1)-.42,z:t.z+k*lz,a:t.a,s:1,w:[wr[Math.floor(acak(q+.5)*8)]]}); } }); ulang(s,[[tab(.17,.21,.74,5,0,.8,0),bj,0],[new THREE.IcosahedronGeometry(.145,0).translate(0,1.31,0),kulit]],P,false,{batas:170});
      const m=[]; for (let x=-18;x<jarak+60;x+=42) m.push({x,z:-8.4,a:0},{x:x+21,z:8.6,a:Math.PI}); const L=[]; for (let i=0;i<8;i++) L.push(new THREE.CylinderGeometry(.24,.18,.18,16).rotateX(Math.PI/2+.35).translate(-.9+(i%4)*.6,12+Math.floor(i/4)*.6,.2)); ulang(s,[[G(tab(.1,.18,12,10,0,6,0),kotak(2.7,1.5,.1,0,12.3,0)),S('#80829a',.5,{metalness:.7})],[G(...L),S('#fff',.3,{emissive:'#f4f7ff',emissiveIntensity:5})]],m,false); ulang(s,[[new THREE.PlaneGeometry(12,12).translate(0,12.3,.4),new THREE.MeshBasicMaterial({map:Motor3D.glow(),color:'#cfdcff',transparent:true,opacity:.4,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide})]],m,false); ulang(s,pohon('#24402c'),sisi(n,26,46,()=>({s:1.8})),false,pohonL('#24402c')); }
    if (trek==='basah') { ulang(s,pinus(),sisi(n*3,8,40,i=>({s:.9+acak(i*2.3)*1.1})),false,{jauh:pinus(5),dekat:26}); gunung(s,'#5d7672',tg,pj,90,46); }
    if (trek==='pantai') { const g=new THREE.Mesh(new THREE.PlaneGeometry(pj+900,260),new THREE.MeshStandardMaterial({color:'#2d6f8f',roughness:.12,metalness:.35})); g.rotation.x=-Math.PI/2; g.position.set(tg,.02,-154); s.add(g); const bh=new THREE.Mesh(new THREE.PlaneGeometry(pj+900,1.2),new THREE.MeshBasicMaterial({color:'#fff2e2',transparent:true,opacity:.7})); bh.rotation.x=-Math.PI/2; bh.position.set(tg,.035,-24.4); s.add(bh);
      const py=['#e5262a','#ffd21f','#19a0a2','#ff7ab0']; ulang(s,[[tab(.03,.03,2.2,8,0,1.1,0),S('#f4efe2',.6)],[new THREE.ConeGeometry(1.3,.55,10,1,true).translate(0,2.2,0),S('#ffffff',.8,{side:THREE.DoubleSide}),0]],acakTempat(Math.round(pj/11),dari,ujung,(i,x)=>({x,z:-12-acak(i)*9,a:i,s:1,w:[py[i%4]]})),false); ulang(s,kelapa(),sisi(n,7.4,13),false); gunung(s,'#8d4a72',tg,pj,230,40,1); }
    if (trek==='kota') { const jd=(b)=>kv(256,512,(x,w,h)=>{x.fillStyle=b?'#000':'#2c3160';x.fillRect(0,0,w,h);for(let i=0;i<8;i++)for(let j=0;j<20;j++){const v=acak(i*31+j*7.3);if(b){if(v>.48){x.fillStyle=v>.84?'#ffe2a0':v>.7?'#9fc4ff':'#b98f5e';x.fillRect(6+i*31,8+j*25,20,14)}}else{x.fillStyle=v>.48?'#c9b48a':'#1b1f42';x.fillRect(6+i*31,8+j*25,20,14)}}}); const m=S('#ffffff',.55,{map:jd(0),emissiveMap:jd(1),emissive:'#ffffff',emissiveIntensity:1.15,metalness:.25}); const T=[...sisi(Math.round(pj/15),17,20,(i,k)=>({a:0,s:1,h:.55+acak(i*5+k)*1.2,w:[['#ffffff','#c8c4ff','#ffd9d0','#bfe4ff'][Math.floor(acak(i+k*2)*4)]]})),...sisi(Math.round(pj/20),42,60,(i,k)=>({a:0,s:1.5,h:1.4+acak(i*9+k)*1.6,w:['#a9a6d8']}))]; ulang(s,[[kotak(12,24,11,0,12,0),m,0],[kotak(12.3,.5,11.3,0,24.2,0),S('#1b1d38',.8)]],T,false);
      const tk=['#ff5a78','#38d6c8','#ffd21f','#7f8cff']; ulang(s,[[kotak(5,.8,.16,0,3.5,0),new THREE.MeshBasicMaterial({color:'#ffffff'}),0],[kotak(5.4,3,.4,0,1.5,-.2),S('#22243f',.4,{emissive:'#ffcf8a',emissiveIntensity:.25})]],sisi(Math.round(pj/15),10.4,10.4,(i,k)=>({a:k>0?Math.PI:0,s:1,w:[tk[Math.floor(acak(i*2.7+k)*4)]]})),false); lampuJalan(24,6.4); ulang(s,pohon('#2c5a3c'),sisi(Math.round(pj/20),8.2,8.6,()=>({s:.8})),false,pohonL('#2c5a3c')); }
    // hujan
    let hj=null; if (A.hujan) { const N=mutu==='tinggi'?1500:700, p=new Float32Array(N*6); for (let i=0;i<N;i++) { const x=(acak(i)-.35)*26,y=acak(i+.3)*9,z=(acak(i+.6)-.5)*16; p.set([x,y,z,x-.03,y+.34,z],i*6); } const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.BufferAttribute(p,3)); hj=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:'#dbe9ee',transparent:true,opacity:.42})); hj.frustumCulled=false; s.add(hj); }
    if (dunia) Dunia.bangun(s,{S,kv,kotak,tab,G,ulang,pohon,pohonL,tinggi:mutu==='tinggi'});
    Object.assign(s.userData,{kub,mt,hj,arah:new THREE.Vector3(...A.arah)}); return s;
  }
  const pohon=(c,d=1)=>{const L=[];for(let i=0;i<6;i++){const g=new THREE.IcosahedronGeometry(1.05-i*.07,d);g.translate(Math.cos(i*2.4)*.75,3+acak(i)*1.1,Math.sin(i*2.4)*.75);L.push(g)}return [[tab(.12,.2,2.6,d?8:4,0,1.3,0),S('#5d4330',.95)],[G(...L),S(c,.95,{flatShading:true})]]};
  const pohonL=c=>({jauh:pohon(c,0),dekat:mutu==='tinggi'?30:12});
  const pinus=(n=9)=>[[tab(.12,.2,1.6,n>6?7:4,0,.8,0),S('#4b382b',.95)],[G(...[0,1,2,3].map(i=>new THREE.ConeGeometry(1.55-i*.34,2,n).translate(0,2+i*1.12,0))),S('#29513f',.95,{flatShading:true})]];
  function kelapa() { const b=new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new THREE.Vector3(),new THREE.Vector3(.1,3.4,0),new THREE.Vector3(1.1,6.4,0)),12,.13,8), L=[]; for (let i=0;i<11;i++) { const g=new THREE.PlaneGeometry(.75,3,2,8), p=g.attributes.position; for (let j=0;j<p.count;j++) { const t=(p.getY(j)+1.5)/3, x=p.getX(j)*Math.sin(Math.min(1,t+.12)*Math.PI*.95); p.setXYZ(j,x,6.4+t*.95-t*t*2.3-Math.abs(x)*.45,t*2.7); } g.computeVertexNormals(); g.rotateY(i*TAU/11); g.translate(1.1,0,0); L.push(g); } return [[b,S('#7d5a42',.95)],[G(...L),S('#3c7d4a',.85,{side:THREE.DoubleSide})],[G(...[0,1,2,3].map(i=>new THREE.SphereGeometry(.15,10,8).translate(1.1+Math.cos(i*1.6)*.2,6.25,Math.sin(i*1.6)*.2))),S('#8a5a2c',.8)]]; }
  function gunung(s, w, tg, pj, z, t, satu) { const m=new THREE.MeshLambertMaterial({color:w}); for (const k of satu?[-1]:[-1,1]) { const g=new THREE.PlaneGeometry(pj+1400,1,90,1), p=g.attributes.position; for (let i=0;i<p.count;i++) if (p.getY(i)>0) p.setY(i,t*(.35+acak(Math.round(p.getX(i)*.7))*.65)); else p.setY(i,-2); g.computeVertexNormals(); const o=new THREE.Mesh(g,m); m.side=THREE.DoubleSide; o.position.set(tg,0,k*z); s.add(o); } }

  // ---------- balapan ----------
  let A1=null, A2=null, asap=[], kunciS='', lampuS=null, kameraM='kejar', pos=null, tampilAsap=0;
  // pembalap yang terlempar dikembalikan dulu ke motornya supaya memorinya ikut dilepas
  function pulangkan(a) { const u=a&&a.userData; if (u&&u.lempar) { u.badan.add(u.orang); u.lempar=null; } }
  // motor rebah menyeret aspal, pembalap terguling lalu berhenti. Tanpa luka, hanya boneka
  function tumbang(a, s, dt, z0) { a.rotation.order='YXZ'; const u=a.userData, t=s.tumbang, sisi=s.sisi||1, k=Math.min(1,t/.42), e=k*k*(3-2*k), r=u.orang;
    a.rotation.x=sisi*1.38*e; a.position.y=.13*e; a.position.z=z0+sisi*Math.min(1.1,t*1.5)*e; a.rotation.y=-sisi*Math.min(1.5,t*(.5+(s.vJatuh||0)*.03));
    if (r&&!u.lempar&&t>.1) { sr.attach(r); r.visible=true; u.lempar={vx:(s.vJatuh||0)*.86,vy:1.7,vz:sisi*.9,y0:r.position.y,q:0,p:r.position.clone(),r:r.rotation.clone()}; }
    const L=u.lempar; if (L) { L.vx=Math.max(0,L.vx-(L.p.y<=L.y0+.14?7.5:1)*dt); L.vz*=1-dt*1.5; L.vy-=9.8*dt; L.p.x+=L.vx*dt; L.p.y=Math.max(L.y0+.1,L.p.y+L.vy*dt); L.p.z=Math.max(-4.1,Math.min(4.1,L.p.z+L.vz*dt)); if (L.p.y<=L.y0+.1) L.vy=Math.abs(L.vy)>1.2?-L.vy*.28:0; L.q=Math.min(1,L.q+dt*2.6); r.position.copy(L.p); r.rotation.order='YXZ'; L.g=(L.g||0)+L.vx*dt*.55; r.rotation.set(L.r.x+sisi*1.42*L.q,sisi*Math.min(1.2,L.g*.35),L.r.z); }
    if (s.v>1.5) for (let i=0;i<2;i++) { const p=asap[tampilAsap++%asap.length]; p.userData={u:0,l:1,vx:s.v*.35,vy:.4+Math.random()*.7}; p.position.set(a.position.x+Math.random()*1.1,.12,a.position.z+(Math.random()-.5)*.6); } }
  function bersihS() { if (!sr) return; pulangkan(A1); pulangkan(A2); for (const a of [A1,A2]) if (a) { sr.remove(a); Motor3D.lepaskan(a); } A1=A2=null; }
  function siapkan(trek, jarak, g1, g2, hantu, dunia) {
    if (!siap) return false; const k=trek+jarak+mutu+(dunia?'-dunia':'');
    if (k!==kunciS) { bersihS(); if (sr) sr.traverse(o=>{ if (o.isMesh||o.isLineSegments) { o.geometry.dispose(); [].concat(o.material).forEach(m=>{ for (const q of ['map','emissiveMap','roughnessMap']) if (m[q]&&m[q]!==Motor3D.glow()) m[q].dispose(); m.dispose(); }); } }); sr=buatTrek(trek,jarak,dunia); kunciS=k; asap=[];
      const m=Motor3D.glow(); for (let i=0;i<34;i++) { const p=new THREE.Sprite(new THREE.SpriteMaterial({map:m,color:'#d8d8dc',transparent:true,opacity:0,depthWrite:false})); p.userData.u=9; sr.add(p); asap.push(p); }
      lampuS=new THREE.SpotLight('#fff0cc',0,42,.36,.7,1.1); sr.add(lampuS,lampuS.target); }
    else bersihS();
    sr.userData.xs=undefined; if (sr.userData.ring) sr.userData.ring.forEach(r=>r.visible=false); kd=null; pesertaS=[g1,g2,hantu]; pasangMotor();
    lampuS.intensity=SUAS[trek].malam||dunia?6:SUAS[trek].hujan?2.5:0; pos=null; return true;
  }
  let pesertaS=null, modelBaru=false; // modelBaru: ada .glb yang selesai dimuat sesudah motor terpasang
  function pasangMotor() { const [g1,g2,hantu]=pesertaS; pulangkan(A1); pulangkan(A2); for (const a of [A1,A2]) if (a) { sr.remove(a); Motor3D.lepaskan(a); } A1=A2=null; modelBaru=false; A1=Motor3D.buat(g1,{orang:true}); A1.position.z=1.3; sr.add(A1); if (g2) { { /* lawan selalu lebih jauh dari kamera: geometri sedikit lebih ringan */ const dt0=Motor3D.detail; Motor3D.detail=Math.min(dt0,.7); A2=Motor3D.buat(g2,{orang:true,hantu}); Motor3D.detail=dt0; } A2.position.z=-1.3; sr.add(A2); } }
  function gerak(a, x, s, dt, c) { const u=a.userData; a.position.x=x; u.poros.rotation.z=s.w||0; u.belakang.rotation.z=-x/u.r*(1+(s.spin||0)*.5); u.depan.rotation.z=-x/u.rd; Gerak.langkah(a,x,s,c,dt); const ap=s.nyala||s.letup>0; u.api.visible=!!ap; if (ap) u.api.scale.set(.8+Math.random()*.6,1,1); }
  // oleng: setang dan badan bergoyang, makin parah makin lebar
  function goyang(a, o, t, z) { a.rotation.order='YXZ'; const w=t*(17-o*4), k=o*o*.5+o*.5; a.rotation.y=Math.sin(w)*.085*k; a.rotation.x+=Math.sin(w-1.1)*.17*k; a.position.z=z+Math.sin(w-.6)*.13*k; }
  function balapR(el, d) {
    if (!siap||!A1) return false; /* ganti model hanya sebelum motor jalan */ if (modelBaru&&d.saya.s.v<.01&&!(d.dia&&d.dia.s.v>.01)) pasangMotor(); pasang(el); if (W<8) return false; const s=d.saya.s, dt=Math.min(.05,d.dt||.016), U=sr.userData, x=d.saya.x;
    const mk=d.geser||0, zs=1.3+mk*.55; A1.position.z=zs; // kontrol miring HP
    const kasar=1+(LINTASAN[d.trek]||{}).kasar*3, laju={fase:d.fase,tenang:d.tenang,bump:kasar}; const jt1=s.tumbang||0, ol=s.oleng||0; A1.userData.orang.visible=kameraM!=='stang'||jt1>0;
    gerak(A1,x,s,dt,{...laju,...d.kendali,badan:d.badan||0}); A1.rotation.x=mk*.11+Gerak.miring(A1); A1.position.y=0; A1.rotation.y=0; if (jt1) tumbang(A1,s,dt,zs); else if (ol>.05) goyang(A1,ol,d.t,zs);
    if (A2&&d.dia) { const q=d.dia.s; gerak(A2,d.dia.x,q,dt,{...laju,...d.kendaliDia,fase:q.v>.3?(d.fase==='lari'?'lari':'lewat'):d.fase==='siap'?'siap':'lampu'}); A2.rotation.x=Gerak.miring(A2); A2.position.y=0; A2.position.z=-1.3; A2.rotation.y=0; if (q.tumbang) tumbang(A2,q,dt,-1.3); }
    // asap ban dan knalpot 2-tak
    for (const [a,o] of [[A1,s],[A2,d.dia&&d.dia.s]]) if (a&&o) { const l=o.spin>.05?1:0, k=DUATAK.includes((a===A1?d.saya.g:d.dia.g).jenis)&&(o.v>0||o.rpm>3000)?.22:0; if (Math.random()<(l?.95:k)) { const p=asap[tampilAsap++%asap.length]; p.userData={u:0,l,vx:l?o.v*.15-1.5:o.v*.1-1.2,vy:.5+Math.random()*.6}; p.position.set(a.position.x-(l?.25:.5)-Math.random()*.2,l?.14:.38,a.position.z+(Math.random()-.5)*.3); } }
    for (const p of asap) { const q=p.userData; q.u+=dt; const m=q.l?1.1:.55; if (q.u>m) { p.material.opacity=0; continue; } p.position.x+=(q.vx||0)*dt; p.position.y+=(q.vy||0)*dt; const z=(q.l?.5:.25)+q.u*(q.l?1.9:.9); p.scale.set(z,z,1); p.material.opacity=(q.l?.5:.22)*(1-q.u/m); }
    saring(sr,x); U.kub.position.x=x; U.mt.position.set(x+.6,0,0).add(U.arah); U.mt.target.position.set(x+.6,0,0);
    if (U.hj) { U.hj.position.set(x+4,0,0); const p=U.hj.geometry.attributes.position, a=p.array, lj=(s.v+2)*dt; for (let i=0;i<a.length;i+=6) { let y=a[i+1]-11*dt, X=a[i]-lj; if (y<0) y+=9; if (X<-9) X+=26; a[i]=X;a[i+1]=y;a[i+3]=X+.02+s.v*.012;a[i+4]=y+.34; } p.needsUpdate=true; }
    lampuS.position.set(x+1.3,.85,zs); lampuS.target.position.set(x+14,0,zs-.2+mk*1.2);
    // kamera
    const asp=W/H, tegak=asp<1, cp=Math.min(1,s.v/45), u=A1.userData; let P, T, fov;
    if (jt1) { const m=Math.min(1,jt1*1.6), L=A1.userData.lempar, cx=L?(x+L.p.x)/2:x; P=new THREE.Vector3(cx-3.4-m*1.4,1.9+m*.9,1.3+1.6); T=new THREE.Vector3(cx+1,.3,A1.position.z*.75); fov=tegak?68:48; }
    else if (kameraM==='samping'&&!jt1) { P=new THREE.Vector3(x+1+cp*.6,1.05,4.72); T=new THREE.Vector3(x+1+cp*.6,.78,0); fov=tegak?60:46; }
    else if (kameraM==='stang'&&!jt1) { P=new THREE.Vector3(x+.52,1.22+(s.w||0)*.5,1.3); T=new THREE.Vector3(x+9,.75+(s.w||0)*3,.9); fov=(tegak?74:62)+cp*14; }
    else { const j=1+cp*.35; const dm=tegak?1-cp:0; /* layar tegak sempit: mundur dan menoleh ke lawan saat pelan */ P=new THREE.Vector3(x-(tegak?2.7:2.5)*j-dm*1,1.62+cp*.1+dm*.12,1.3+(tegak?1.55:1.7)-dm*.35); T=new THREE.Vector3(x+2.1+cp*1.6,tegak?.62:.7,(tegak?-.12:-.05)-dm*.22); fov=(tegak?58:44)+cp*15+dm*5; }
    if (mk&&kameraM!=='samping') { P.z+=mk*.5; T.z+=mk*1.1; }
    if (!d.tenang&&ol>.25&&!jt1) { const g=(ol-.25)*.05; P.y+=Math.sin(d.t*31)*g*.6; P.z+=Math.sin(d.t*23)*g; }
    if (!d.tenang&&s.v>20) { const g=(s.v-20)*.00022; P.y+=(Math.random()-.5)*g*2; P.z+=(Math.random()-.5)*g*2; }
    if (!pos||kameraM==='stang') pos=P.clone(); else { const f=1-Math.exp(-dt*7); pos.y+=(P.y-pos.y)*f; pos.z+=(P.z-pos.z)*f; const sel=P.x-pos.x; pos.x=Math.abs(sel)>6?P.x:P.x-Math.max(-.5,Math.min(.5,sel))*(1-f); }
    cam.position.copy(pos); cam.lookAt(T); if (mk&&kameraM!=='samping') cam.rotateZ(-mk*.075); cam.aspect=asp; cam.near=kameraM==='stang'?.12:.1; cam.fov=fov; cam.updateProjectionMatrix();
    R.shadowMap.enabled=mutu==='tinggi'; R.toneMappingExposure=1.08; R.render(sr,cam); return true;
  }
  // ---------- mode Eksplor: motor bebas berbelok, kamera mengikuti santai dari belakang ----------
  let kd=null; // {h: arah kamera, p: posisi, t: titik pandang}
  const rumahAwal=s=>s.x<-94&&s.jarak===0;
  function duniaR(el, d) {
    if (!siap||!A1||!sr||!sr.userData.ring) return false; if (modelBaru) pasangMotor(); pasang(el); if (W<8) return false; const s=d.s, dt=Math.min(.05,d.dt||.016), U=sr.userData, u=A1.userData, cx=Math.cos(s.h), cz=Math.sin(s.h);
    A1.rotation.order='YXZ'; u.poros.rotation.z=0; u.belakang.rotation.z=-s.jarak/u.r; u.depan.rotation.z=-s.jarak/u.rd; u.api.visible=false; u.orang.visible=true;
    A1.position.set(s.x,0,s.z); A1.rotation.set(0,-s.h,0); Gerak.langkah(A1,s.jarak,{v:Math.abs(s.v),w:0,spin:0,rpm:s.rpm,jeda:0},{gas:s.gas,kop:false,fase:Math.abs(s.v)>.4?'lari':'siap',badan:0,bump:1.2,cvt:d.cvt,red:d.red,satuKaki:!d.cvt,tenang:d.tenang},dt);
    A1.rotation.set(s.miring+Gerak.miring(A1),-s.h,0);
    U.ring.forEach((r,i)=>{ r.visible=true; r.material.opacity=(d.aktif===(i?'start':'bengkel')?.95:.5)+(d.tenang?0:Math.sin(d.t*3)*.14); });
    saringDua(sr,s.x); U.kub.position.set(s.x,0,s.z); U.mt.position.set(s.x,0,s.z).add(U.arah); U.mt.target.position.set(s.x,0,s.z);
    if (U.hj) { U.hj.position.set(s.x,0,s.z); const p=U.hj.geometry.attributes.position, a=p.array; for (let i=0;i<a.length;i+=6) { let y=a[i+1]-11*dt; if (y<0) y+=9; a[i+1]=y; a[i+4]=y+.34; } p.needsUpdate=true; }
    lampuS.position.set(s.x+cx*1.35,.9,s.z+cz*1.35); lampuS.target.position.set(s.x+cx*12,0,s.z+cz*12);
    // kamera santai: arah dan jarak dikejar pelan, tidak pernah masuk ke dinding rumah
    const asp=W/H, tegak=asp<1, cp=Math.min(1,Math.abs(s.v)/14), jr=(tegak?4.5:4.1)+cp*1.1; if (!kd) kd={h:s.h+(rumahAwal(s)&&!d.tenang?3.05:0),j:jr,tahan:rumahAwal(s)&&!d.tenang?.8:0}; /* pembuka: kamera berputar dari depan supaya rumahnya terlihat dulu */ kd.tahan=s.v?0:Math.max(0,kd.tahan-dt); if (!kd.tahan) kd.h+=Math.atan2(Math.sin(s.h-kd.h),Math.cos(s.h-kd.h))*(1-Math.exp(-dt*2.3)); kd.j+=(jr-kd.j)*(1-Math.exp(-dt*2)); const kx=Math.cos(kd.h), kz=Math.sin(kd.h), rumah=s.x<-86;
    let px=s.x+.6*cx-kx*kd.j, pz=s.z+.6*cz-kz*kd.j; if (rumah) { px=Math.max(px,-106.6); pz=Math.max(8.4,Math.min(23.6,pz)); }
    cam.position.set(px,1.95+cp*.25,pz); cam.lookAt(s.x+.6*cx+kx*2.4,.78,s.z+.6*cz+kz*2.4); cam.aspect=asp; cam.near=.1; cam.fov=(tegak?62:48)+cp*5; cam.updateProjectionMatrix();
    R.shadowMap.enabled=mutu==='tinggi'; R.toneMappingExposure=1.12; R.render(sr,cam); return true;
  }
  const API={ dunia:duniaR, mulai, bengkel:bengkelR, putar:putarB, thumb, siapkan, balap:balapR, get siap(){return siap}, get kamera(){return kameraM}, set kamera(v){kameraM=v;pos=null}, set mutu(v){ if (v!==mutu) { kunciB=''; kecil.clear(); } mutu=v; Motor3D.detail=v==='tinggi'?1:.6; dpr=batasDpr(); W=0 }, get mutu(){return mutu}, turunkan(){ if (dpr>1) { dpr=Math.max(1,dpr-.4); return true } return false }, lepasBalap(){ bersihS() }, modelSiap(){ kunciB=''; kecil.clear(); modelBaru=true; }, info(){return R.info.render} };
  return API;
})();
