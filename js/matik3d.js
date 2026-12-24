// Enam siluet matic 3D: dek rata, maxi, sporty, tajam (spine tengah), gahar (dek rata lebar), dan gesit (dek pendek). Desain sendiri, tanpa merek, logo, atau badge pabrikan.
// Koordinat profil dalam cm: x ke depan dari as roda belakang, y ke atas dari as, z ke kanan.
const Matik3D = (() => {
  // ---------- Tahap 1: parameter proporsi ----------
  // BADAN (irisan sepanjang x): x, b = tepi bawah, t = tepi atas, w = setengah lebar
  // TAMENG (irisan sepanjang y): y, r = sisi belakang, f = ujung depan, w = setengah lebar
  // nb/nt/nf = kelengkungan bawah/atas/depan: 2 membulat, di atas 3 mengotak, di bawah 1,7 melipat tajam. sh = letak lipatan bahu
  const SILUET = {
    dekrata: { label:'Matic dek rata', wb:126, kep:[105,-54], st:[91,-79], pg:[24,-61], kk:[74,-9], lb:[-37,-46], kakiLebar:10, setang:34, spatbor:'#',
      tameng:{nf:2.2, sh:.3, i:[[-6,86,94,12],[4,89,98.5,16.5],[14,92,104,19],[26,94,111,20],[38,96,114,19.5],[50,97,112,16],[60,98,107,10.5]]},
      dalam:{nf:5, sh:.4, i:[[-2,83,90,13],[10,87,95,18.4],[26,91,98,19],[42,93,100,17.6],[56,94,101,12]]},
      dek:{nb:7, nt:9, sh:.5, i:[[46,-1,6,14],[56,-1,5,17],[74,-1,4.6,17.5],[92,-1,6,17.5],[99,0,10,15]]}, karpet:[58,92,14.5,5.2],
      rok:{nb:4, nt:4, sh:.5, i:[[38,-4,4,15.5],[56,-4.5,2.5,18],[78,-4.5,2.2,18.4],[95,-4,4,17]]},
      badan:{nb:2.6, nt:3.6, sh:.62, i:[[60,3,42,11],[54,4,44.5,14],[40,12,46,15.8],[18,20,47.5,16],[-6,28,49,14.8],[-24,35,50,11.8],[-37,41.5,49.5,7]]},
      jok:{nb:5, nt:2.7, sh:.55, i:[[63,41,45,7],[56,42.5,51,12],[42,44,52.8,14],[18,45.5,53.8,14.5],[-8,47.5,56,13.6],[-25,49,57.6,11],[-34,50,55.5,6]]},
      batok:{nf:2.1, sh:.45, i:[[61,90,103,8],[67,85,107.5,12.6],[74,84,107.5,13],[80,86,102,10.5],[84,89,97,6]]},
      lampu:{di:'batok', p:[[0,76,66.5],[4,76,66.3],[8,75,66.8],[11,73.2,68]], led:.72}, sein:{di:'tameng', p:[[9,51,46.5],[13.5,48.5,43.5],[17.4,44,40.5]]}, ekor:[44.8,8.5,2.6], lipat:["M-34-45C-6-40 26-37 58-33","M100-50C98-30 94-12 90 2"] },
    maxi: { label:'Matic maxi', wb:141, kep:[117,-52], st:[95,-85], pg:[24,-64], kk:[86,-13], lb:[-47,-53], kakiLebar:15, setang:39,
      tameng:{nf:2.5, sh:.28, i:[[-5,92,104,15],[6,95,110,20],[17,98,116.5,23.5],[28,100,128,25.5],[39,101,135,25.8],[49,101,133,23],[59,100,124,17.5],[68,99,114,12]]},
      dalam:{nf:5, sh:.4, i:[[0,88,96,18],[14,92,100,23],[32,95,104,24.4],[50,96,104,20.5],[66,96,102,12.5]]},
      dek:{nb:6, nt:8, sh:.5, i:[[44,-2,7,17],[58,-3,6,22],[80,-3,6,23],[97,-2,10,22.5],[104,0,17,20]]},
      spine:{nb:7, nt:2.5, sh:.45, i:[[52,3,44,13.5],[62,3,37,11.5],[74,3,33,10.5],[86,3,35,11],[97,4,43,13],[104,8,52,14]]},
      sisi:{nb:2.4, nt:2.4, sh:.55, i:[[30,2,18,17],[44,-5,15,22.8],[64,-7,10.5,25],[86,-7,11,25.4],[100,-5,18,24.2],[108,0,24,21]]},
      badan:{nb:2.2, nt:2.9, sh:.62, i:[[60,2,43,14.5],[52,4,49,18.6],[36,12,52,21],[12,21,54,21.4],[-14,30,56.5,19.8],[-33,38,58.5,16],[-48,46.5,58,10]]},
      jok:{nb:4.5, nt:2.9, sh:.6, i:[[66,42,48,8.5],[58,45,55.5,14.5],[42,49,57.5,17.4],[25,51,58.5,17.8],[16,52,63.5,17.4],[8,53.5,67,16.8],[-14,55.5,68.5,16],[-33,57.5,68.5,12.8],[-45,59,65,7.5]]},
      lampu:{di:'tameng', p:[[2.5,45,38.5],[8,47.5,38.8],[14,50.5,41.5],[19,52,46],[21.4,52,49.5]], led:.62}, sein:{di:'tameng', p:[[12,36.2,33.4],[18,38.8,35.6],[23.2,42.2,39.6]]}, kaca:[[64,113,13],[72,110.5,14.6],[82,105,14.4],[92,98.5,12.6],[98,95,9]], ekor:[53.5,12.5,2.5], lipat:["M-42-52C-10-46 24-42 58-34","M104-46C108-32 106-14 98 0"] },
    sporty: { label:'Matic sporty', wb:129, kep:[108,-54], st:[94,-76], pg:[15,-64], kk:[70,-9], lb:[-45,-58], kakiLebar:9, setang:33,
      tameng:{nf:1.42, sh:.3, i:[[-6,87,95,10],[5,91,101,15],[15,94,107,18.6],[25,96,119,20.4],[34,98,128.5,20],[40,98.5,129,18.6],[50,99,120,15],[60,99,110,9.5]]},
      dalam:{nf:5, sh:.4, i:[[-2,83,90,11.5],[12,88,95,17.4],[28,92,99,18.8],[44,94,101,15.6],[56,95,101,10.5]]},
      dek:{nb:6, nt:5, sh:.5, i:[[44,-1,8,12.5],[58,-1,6,14.6],[72,-1,5,12.2],[86,-1,6,14.6],[98,0,11,14.5]]},
      spine:{nb:7, nt:2.1, sh:.4, i:[[50,3,24,7.5],[62,3,14.5,5],[74,3,11.5,4],[88,3,14.5,5],[97,4,26,8]]},
      rok:{nb:1.6, nt:2.2, sh:.62, i:[[34,1,11,13],[50,-5,6,15.4],[72,-5.5,2.6,13.4],[92,-4,5,15.4],[99,0,8,12]]},
      sisi:{nb:1.5, nt:1.45, sh:.6, i:[[56,4,20,12.6],[42,8,25,16.6],[22,17,30.5,17.8],[2,27,35.5,16],[-14,35.5,39.5,11.5]]},
      badan:{nb:1.75, nt:1.6, sh:.7, i:[[60,5,40,9.5],[52,9,44,14],[36,18,46.5,16.6],[12,28,49.5,16.2],[-12,38,54.5,13.6],[-32,47.5,60,9.6],[-50,57.5,64,3.8]]},
      jok:{nb:4, nt:2.3, sh:.55, i:[[62,40,43.5,6],[54,42.5,49,11],[38,45,51,13],[18,47.5,53,13.4],[8,49.5,57.5,12.8],[-2,51.5,61,12],[-20,55.5,65,10],[-36,60.5,67.5,6.6],[-43,62.5,65.5,3.5]]},
      batok:{nf:1.6, sh:.45, i:[[62,91,104,7],[67,87,109,11.6],[73,86,106,12.4],[78,88,99,9.5],[81.5,90.5,95,5]]},
      lampu:{di:'tameng', p:[[1.6,36.6,32.6],[6,40,33.4],[11,44.6,37],[15,48.6,43],[16.8,49.6,47.6]], led:.6}, sein:{di:'tameng', p:[[9,29.4,26.4],[14,31.6,28],[18.8,34.6,31.6]]}, ekor:[61.4,7.2,1.3], lipat:["M-46-60L-10-46L30-36L58-28","M114-40L104-22L93 0","M50-12L20-24L-10-37"] },
    // spine/tunnel tengah tinggi di antara kaki, sayap samping turun sampai bawah pijakan
    tajam: { label:'Matic sporty, spine tengah', tajam:1, dual:1, ban:[9.2,12], wb:131, kep:[110,-55], st:[95,-81], pg:[17,-65], kk:[77,-10], lb:[-44,-58], kakiLebar:14, setang:35,
      tameng:{nf:1.5, sh:.28, i:[[-6,92,98,12],[6,94,106,18],[18,96,114,21.6],[28,97,125,23],[37,98,133,22],[44,98.5,132,19.6],[54,98,121,15.4],[63,97,110,9.6]]},
      dalam:{nf:5, sh:.4, i:[[0,86,93,14],[14,89,97,20],[32,93,101,21.4],[48,95,103,17.6],[62,96,102,10.6]]},
      dek:{nb:6, nt:6, sh:.5, i:[[44,-3,5,14],[58,-4,5,18],[78,-4,5,18.5],[94,-3,8,18],[102,0,14,15]]},
      spine:{nb:7, nt:2.2, sh:.42, i:[[50,3,41,12],[60,3,34,9.6],[73,3,29.5,8.4],[86,3,32,9],[97,4,41,11.4],[104,8,51,12.6]]},
      sisi:{nb:1.7, nt:1.7, sh:.58, i:[[28,4,17,14.5],[44,-5,16,19.4],[62,-8,13,21],[82,-8,15,21.6],[96,-6,23,21],[105,-1,28,18]]},
      badan:{nb:1.9, nt:1.65, sh:.66, i:[[62,4,42,12],[54,7,46,16.4],[38,16,49,18.8],[14,27,52,18],[-10,37,56.5,15.2],[-30,46,61,10.8],[-47,55,64.5,4.8]]},
      jok:{nb:4, nt:2.4, sh:.55, i:[[64,41,45.5,7],[56,44,51.5,13],[40,47,54,15.4],[22,49,55.5,15.8],[12,51,60,15],[2,53,64,14],[-18,57,67.5,11.4],[-34,61.5,69.5,7.4],[-41,63.5,67.5,4]]},
      lampu:{di:'tameng', p:[[2,37.5,33.8],[7,40.4,34.2],[13,45,37.6],[17,48.4,43],[18.6,49.4,47]], led:.6}, sein:{di:'tameng', p:[[10,29.6,26.8],[15,31.6,28.2],[19.4,34.4,31.6]]}, kaca:[[61,112,8.4],[68,109,9.4],[76,104,8.6],[83,99,6]], ekor:[62.4,8.4,1.4], lipat:["M-46-61L-10-50L34-42L60-34","M126-34L110-20L98 2"],
      hias:[{di:'badan',m:'aks',p:[[-26,52,49.4],[-6,46,40],[16,40.5,31],[36,34,21],[50,29,16]]},{di:'badan',m:'plastik',p:[[18,29.6,27.4],[34,22.4,17.4],[48,16.4,9.6],[56,14.4,8.4]]},{di:'sisi',m:'plastik',p:[[40,.5,-3],[60,1.5,-5.6],[82,3,-5.4],[98,8,-2]]},{di:'sisi',m:'aks',p:[[70,8.6,7],[84,12.4,8.4],[98,19.6,14]]},{di:'tameng',m:'kisi',p:[[100,18,8],[104,20,14],[108,21,17.6]]}] },
    // dek rata paling lebar, tameng tiga lapis: inti, kerah luar, dan dagu
    gahar: { label:'Matic gambot, dek rata lebar', tajam:1, ban:[9.4,12.2], wb:127.7, kep:[107,-54], st:[93,-78], pg:[17,-65], kk:[74,-9], lb:[-42,-57], kakiLebar:14, setang:34.5, spatborLebar:1,
      tameng:{nf:1.75, sh:.26, i:[[-6,87,95,14],[6,90,101,19.6],[18,92,108,23],[30,94,115,23.6],[40,96,122,22],[48,97,123,19.6],[57,98,115,15],[65,98,107,9.4]]},
      lapis:[{D:{nf:1.55, sh:.3, i:[[25,93.4,110,24.4],[30,94,117.6,25.8],[38,95.4,125.6,25.2],[46,96.4,129.4,22.8],[52,97,126,19.4],[58,97.6,117,14.6]]},m:'bodi'},{D:{nf:1.9, sh:.3, i:[[2,94,101.6,11],[8,96,107,15],[15,98,112,16.4],[21,99,115,15.4]]},m:'plastik'}],
      dalam:{nf:5, sh:.4, i:[[-2,83,90,16],[12,87,95,21.6],[28,91,99,22.8],[44,94,102,20],[60,96,102,12]]},
      dek:{nb:7, nt:9, sh:.5, i:[[44,-2,5.6,17.5],[56,-2,4.6,22],[74,-2,4.4,22.6],[92,-2,5.6,22.4],[100,0,10,18]]}, karpet:[57,92,19.6,4.9],
      rok:{nb:2, nt:3.2, sh:.6, i:[[36,-5.5,4,18],[56,-7,2.8,23],[78,-7,2.6,23.6],[95,-5,4.4,21.6]]}, rokM:'plastik',
      badan:{nb:1.9, nt:1.75, sh:.64, i:[[60,4,41,12.4],[53,6,45,17.4],[38,14,47.5,19.6],[14,25,50.5,18.6],[-10,35,55,15.6],[-30,45,60,10.8],[-46,54,63.5,5]]},
      jok:{nb:4, nt:2.5, sh:.55, i:[[62,40,44.5,7.5],[55,43,50.5,13.4],[39,45.5,52.8,15.6],[20,48,54.4,15.8],[8,50,58.4,14.8],[-6,52.6,62.6,13.4],[-22,56.5,65.6,10.6],[-35,60.6,67.6,7],[-41,62.4,66,4]]},
      batok:{nf:1.6, sh:.45, i:[[62,91,104,8],[67.5,87,109,13],[73.5,86,106.6,13.8],[78.5,88,99,10.4],[82,90.5,95,5.4]]}, batokM:'plastik',
      lampu:{di:0, p:[[2.4,43,39.4],[7,44.6,39.8],[12.6,47.4,42.2],[17,49.8,46.2],[18.6,50.4,49.2]], led:.58}, sein:{di:0, p:[[14,37.4,35.2],[19,39.6,37],[22.6,41.4,39.4]]}, ekor:[61.4,8.6,1.5], lipat:["M-45-60L-8-47L30-38L58-30","M50-10L22-24L-12-40"],
      hias:[{di:'badan',m:'aks',p:[[14,33,30.6],[28,30,24],[42,25.4,17],[54,21,13.6]]},{di:'badan',m:'plastik',p:[[-4,37.6,36.4],[14,30,27.6],[32,23,18.4],[48,15.4,9.4],[57,11.6,6.6]]},{di:0,m:'aks',p:[[98,33,31.4],[106,36,32.6],[113,37,35.4]]}] },
    // paling ringkas: dek pendek, muka runcing, lampu sipit
    gesit: { label:'Matic dek rata kompak', tajam:1, ban:[7.6,9.4], wb:126, kep:[105,-53], st:[91,-76], pg:[18,-63], kk:[73,-9], lb:[-41,-55], kakiLebar:10, setang:33,
      tameng:{nf:1.5, sh:.3, i:[[-6,87,94,10.5],[5,90,100,15],[16,93,106,18.4],[27,95,114,19.8],[37,97,121.6,18.6],[45,98,123,16.6],[54,98.4,114,12.6],[62,98.4,106,8]]},
      dalam:{nf:5, sh:.4, i:[[-2,83,90,12],[10,87,95,17.4],[26,91,99,18.8],[42,94,101,16.4],[56,95.4,101,10.4]]},
      dek:{nb:7, nt:9, sh:.5, i:[[50,-1,6,13],[59,-1,4.8,16.4],[76,-1,4.6,16.8],[90,-1,6,16.4],[97,0,10,13]]}, karpet:[61,88,13.6,5],
      rok:{nb:1.8, nt:2.6, sh:.6, i:[[40,-3.6,4.4,13.6],[56,-5,2.8,17.2],[77,-5,2.6,17.6],[94,-4,4.4,15.4]]},
      badan:{nb:1.8, nt:1.7, sh:.66, i:[[59,3,40,10],[52,6,43.5,14.2],[37,15,46,16.2],[12,25.6,49,15.4],[-12,36,53.5,12.6],[-30,44.4,58,8.8],[-45,53,61,4]]},
      jok:{nb:4, nt:2.4, sh:.55, i:[[61,39.4,43.4,6.4],[53,42,48.8,11.4],[37,44.6,51,13.2],[17,47,53,13.4],[5,49,56.4,12.6],[-13,52.6,61,10.4],[-30,57,63.6,6.8],[-39,59,62.4,3.8]]},
      batok:{nf:1.55, sh:.45, i:[[60.5,91,103,7],[65.5,87,107.6,11.4],[71.5,86,105,12],[76.5,88,98,9],[80,90,94.4,4.8]]},
      lampu:{di:'tameng', p:[[1.4,41.4,38.8],[6,43.2,39],[11,45.8,41],[14.6,48,44.6],[15.8,48.6,47]], led:.56}, sein:{di:'tameng', p:[[7,33.6,31],[12,35.4,32.4],[16.4,37.8,35.6]]}, ekor:[58.6,7,1.2], lipat:["M-44-58L-10-46L30-37L56-29","M112-36L104-20L93 0"],
      hias:[{di:'badan',m:'plastik',p:[[-20,42,40.6],[0,35.4,32.6],[20,30,23.4],[40,24.4,14],[55,20,7]]},{di:'badan',m:'aks',p:[[-28,53,51.4],[-6,46.4,43.6],[14,40.6,37.6],[30,37,35.6]]},{di:'tameng',m:'aks',p:[[96,18,12],[102,22,18.4],[107,24.6,23]]}] }
  };
  // memanjangkan jarak sumbu roda: semua bagian di depan lutut ikut maju
  function majukan(P, d) { if (!d) return P; const Q={...P, wb:P.wb+d, kep:[P.kep[0]+d,P.kep[1]], st:[P.st[0]+d,P.st[1]]}, y=D=>D&&({...D,i:D.i.map(([a,r,f,w])=>[a,r+d,f+d,w])}), x=D=>D&&({...D,i:D.i.map(([a,...q])=>[a>70?a+d*Math.min(1,(a-70)/25):a,...q])});
    for (const k of ['tameng','dalam','batok']) if (P[k]) Q[k]=y(P[k]); if (P.lapis) Q.lapis=P.lapis.map(l=>({...l,D:y(l.D)})); for (const k of ['dek','spine','sisi','rok']) if (P[k]) Q[k]=x(P[k]); if (P.kaca) Q.kaca=P.kaca.map(([a,f,w])=>[a,f+d,w]); return Q; }
  // ---------- Tahap 2: pemetaan ke slot motor yang ada. ID tetap, jadi simpanan dan tuning tidak berubah ----------
  const SLOT = {
    gembul:{siluet:'dekrata', wb:128, ubah:{hias:[{di:'badan',m:'plastik',p:[[-6,36,34.4],[14,31,25.4],[34,26,14],[50,22,6.4],[58,20,5.4]]},{di:'badan',m:'aks',p:[[-28,45.6,43.4],[-6,42.6,39.6],[16,39.4,36.6],[34,37.4,35.8]]},{di:'tameng',m:'aks',p:[[95,30,24],[101,35,28],[107,38.6,34]]}]}},
    lincah:{siluet:'sporty', wb:127.5}, bongsor:{siluet:'maxi', wb:145, ubah:{hias:[{di:'badan',m:'plastik',p:[[-24,42,40.6],[-4,35,31],[18,28,20],[38,23,11.6],[52,20,8]]},{di:'sisi',m:'plastik',p:[[42,2,-2],[64,3,-4.6],[88,5,-4.2],[104,10,1]]},{di:'sisi',m:'aks',p:[[52,8.6,7.6],[72,8.6,6.4],[92,12.6,9.4],[106,18,15.4]]}]}},
    tajam_160:{siluet:'tajam'}, gahar_160:{siluet:'gahar'}, gesit_125:{siluet:'gesit'},
    klasik:{siluet:'dekrata', wb:129, label:'Matic dek rata, gaya retro', bulat:[104,71,9.2], ubah:{tameng:{nf:2, sh:.32}, badan:{nb:2.1, nt:2.4, sh:.58}, jok:{nt:3.2}}, lebar:1.05}
  };
  const label = id => SLOT[id] ? SLOT[id].label || SILUET[SLOT[id].siluet].label : '';

  // ---------- pembangun geometri ----------
  const rapat = n => Math.max(8, Math.round(n*Motor3D.detail)), pangkat = (v,n) => Math.sign(v)*Math.abs(v)**(2/n);
  // kurva mulus tanpa lonjakan melalui irisan
  function mulus(P, v, k) {
    const naik = P[P.length-1][0] > P[0][0], Q = naik ? P : [...P].reverse(); let i = 1; while (i < Q.length-1 && v > Q[i][0]) i++;
    const a = Q[i-1], b = Q[i], h = b[0]-a[0], d = (b[k]-a[k])/h, m = (p,q,r) => { const e = (q[k]-p[k])/(q[0]-p[0]), f = (r[k]-q[k])/(r[0]-q[0]); return e*f <= 0 ? 0 : 2*e*f/(e+f); };
    const m0 = i > 1 ? m(Q[i-2],a,b) : d, m1 = i < Q.length-1 ? m(a,b,Q[i+1]) : d, t = Math.min(1,Math.max(0,(v-a[0])/h)), t2 = t*t, t3 = t2*t;
    return (2*t3-3*t2+1)*a[k] + (t3-2*t2+t)*h*m0 + (3*t2-2*t3)*b[k] + (t3-t2)*h*m1;
  }
  function kulit(cincin, sudut) { // jahit cincin titik menjadi permukaan tertutup
    const {C,halus} = Motor3D.alat, pos = [], M = cincin[0].length, tri = (a,b,c) => pos.push(a[0]*C,a[1]*C,a[2]*C,b[0]*C,b[1]*C,b[2]*C,c[0]*C,c[1]*C,c[2]*C);
    for (let i=1;i<cincin.length;i++) for (let j=0;j<M;j++) { const n=(j+1)%M, a=cincin[i-1][j], b=cincin[i-1][n], c=cincin[i][j], d=cincin[i][n]; tri(a,b,c); tri(b,d,c); }
    for (const [L,akhir] of [[cincin[0],0],[cincin[cincin.length-1],1]]) { const p=[0,1,2].map(q=>L.reduce((s,v)=>s+v[q],0)/M); for (let j=0;j<M;j++) { const n=(j+1)%M; akhir ? tri(p,L[j],L[n]) : tri(p,L[n],L[j]); } }
    // arah permukaan harus keluar: periksa isi bertanda, balik bila negatif
    let isi = 0; for (let i=0;i<pos.length;i+=9) isi += pos[i]*(pos[i+4]*pos[i+8]-pos[i+5]*pos[i+7]) - pos[i+1]*(pos[i+3]*pos[i+8]-pos[i+5]*pos[i+6]) + pos[i+2]*(pos[i+3]*pos[i+7]-pos[i+4]*pos[i+6]);
    if (isi < 0) for (let i=0;i<pos.length;i+=9) for (let k=0;k<3;k++) { const t=pos[i+3+k]; pos[i+3+k]=pos[i+6+k]; pos[i+6+k]=t; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
    const uv = new Float32Array(pos.length/3*2); for (let i=0;i<uv.length/2;i++) { uv[i*2]=(pos[i*3]/C+60)/230; uv[i*2+1]=(pos[i*3+1]/C+30)/130; } g.setAttribute('uv',new THREE.BufferAttribute(uv,2));
    return halus(g, sudut);
  }
  const simpan = (kunci, f) => { const s=Motor3D.alat.simpan, k='M'+Motor3D.detail+kunci; if (!s.has(k)) s.set(k,f()); return s.get(k); };
  function badanX(D, lb=1) { return simpan(JSON.stringify(D)+lb+'x', () => {
    const N=rapat(24), R=rapat(18), a=D.i[0][0], b=D.i[D.i.length-1][0], L=[];
    for (let i=0;i<=N;i++) { const u=i/N, e=(1-Math.cos(u*Math.PI))/2, x=a+(b-a)*(e*.5+u*.5), y0=mulus(D.i,x,1), y1=mulus(D.i,x,2), w=mulus(D.i,x,3)*lb, ys=y0+(y1-y0)*D.sh, c=[];
      for (let j=0;j<R*2;j++) { const q=j/(R*2)*Math.PI*2, s=Math.sin(q), k=Math.cos(q), n=k>0?D.nt:D.nb; c.push([x, ys+(k>0?y1-ys:ys-y0)*pangkat(k,n), w*pangkat(s,n)]); } L.push(c); }
    return kulit(L, Math.min(D.nb,D.nt)<1.9?.42:.75); }); }
  function depanX(D, y, z, lb=1) { const r=mulus(D.i,y,1), f=mulus(D.i,y,2), w=mulus(D.i,y,3)*lb, xs=r+(f-r)*D.sh, q=Math.min(1,Math.abs(z)/w); return xs+(f-xs)*Math.max(0,1-q**D.nf)**(1/D.nf); }
  function tamengY(D, lb=1) { return simpan(JSON.stringify(D)+lb+'y', () => {
    const N=rapat(24), R=rapat(18), a=D.i[0][0], b=D.i[D.i.length-1][0], L=[];
    for (let i=0;i<=N;i++) { const u=i/N, e=(1-Math.cos(u*Math.PI))/2, y=a+(b-a)*(e*.4+u*.6), r=mulus(D.i,y,1), f=mulus(D.i,y,2), w=mulus(D.i,y,3)*lb, xs=r+(f-r)*D.sh, c=[];
      for (let j=0;j<R*2;j++) { const q=j/(R*2)*Math.PI*2, s=Math.sin(q), k=Math.cos(q), n=k>0?D.nf:5; c.push([xs+(k>0?f-xs:xs-r)*pangkat(k,n), y, w*pangkat(s,n)]); } L.push(c); }
    return kulit(L, D.nf<1.8?.42:.75); }); }
  // petak tipis di atas tameng, digambar dari tampak depan: [z, y atas, y bawah]
  function petak(D, P, lb, tebal, susut=1) { return simpan(JSON.stringify([D,P,lb,tebal,susut])+'p', () => {
    const {C,halus} = Motor3D.alat, NZ=rapat(20), NY=6, pos=[], uv=[], z0=P[0][0], z1=P[P.length-1][0], zt=(z0+z1)/2;
    const T=(i,j,s)=>{ const z=zt+(z0+(z1-z0)*i/NZ-zt)*(z0?susut:1), q=Math.max(z0,Math.min(z1,z0?z0+(z1-z0)*i/NZ:z)), a=mulus(P,q,1), b=mulus(P,q,2), m=(a+b)/2, y=m+(b+(a-b)*j/NY-m)*susut, zz=z0?z:z*susut; return [[(depanX(D,y,zz*lb,lb)+tebal)*C,y*C,zz*lb*C*s],[(zz-z0)/(z1-z0||1),j/NY]]; };
    for (const s of [1,-1]) for (let i=0;i<NZ;i++) for (let j=0;j<NY;j++) { const a=T(i,j,s),b=T(i+1,j,s),c=T(i,j+1,s),d=T(i+1,j+1,s), u=s>0?[a,c,b,b,c,d]:[a,b,c,b,d,c]; for (const [p,q] of u) { pos.push(...p); uv.push(...q); } }
    const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2)); return halus(g,.9); }); }
  // setengah lebar permukaan di titik (x,y) pada irisan-x (badan) dan irisan-y (tameng)
  const sisa=(u,n)=>Math.max(0,1-Math.min(1,Math.abs(u))**n)**(1/n);
  function zX(D,x,y,lb=1) { const y0=mulus(D.i,x,1), y1=mulus(D.i,x,2), w=mulus(D.i,x,3)*lb, ys=y0+(y1-y0)*D.sh; return w*(y>ys?sisa((y-ys)/(y1-ys),D.nt):sisa((ys-y)/(ys-y0),D.nb)); }
  function zY(D,x,y,lb=1) { const r=mulus(D.i,y,1), f=mulus(D.i,y,2), w=mulus(D.i,y,3)*lb, xs=r+(f-r)*D.sh; return w*(x>xs?sisa((x-xs)/(f-xs),D.nf):sisa((xs-x)/(xs-r),5)); }
  // panel tipis di sisi kiri-kanan yang mengikuti lengkung bodi: [x, y atas, y bawah] dari belakang ke depan
  function petakSisi(D, tegak, P, lb=1, tebal=.4) { return simpan(JSON.stringify([D,P,lb,tebal,tegak])+'s', () => { const {C,halus}=Motor3D.alat, NX=rapat(18), NY=5, pos=[], uv=[], f=tegak?zY:zX, a=P[0][0], b=P[P.length-1][0];
    const T=(i,j,s)=>{ const x=a+(b-a)*i/NX, p=mulus(P,x,1), q=mulus(P,x,2), y=q+(p-q)*j/NY, tepi=(j===0||j===NY||i===0||i===NX)?-.5:tebal; return [x*C,y*C,s*(f(D,x,y,lb)+tepi)*C]; };
    for (const s of [1,-1]) for (let i=0;i<NX;i++) for (let j=0;j<NY;j++) { const A=T(i,j,s),B=T(i+1,j,s),E=T(i,j+1,s),F=T(i+1,j+1,s); for (const p of s>0?[A,B,E,B,F,E]:[A,E,B,B,E,F]) { pos.push(...p); uv.push((p[0]/C+60)/230,(p[1]/C+30)/130); } }
    const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2)); return halus(g,.6); }); }
  function visor(P) { return simpan(JSON.stringify(P)+'k', () => { const {C,halus}=Motor3D.alat, NY=12, NZ=rapat(16), pos=[], T=(i,j)=>{ const y=P[0][0]+(P[P.length-1][0]-P[0][0])*i/NY, q=j/NZ*2-1; return [(mulus(P,y,1)-q*q*9)*C,y*C,q*mulus(P,y,2)*C]; };
    for (let i=0;i<NY;i++) for (let j=0;j<NZ;j++) pos.push(...T(i,j),...T(i,j+1),...T(i+1,j),...T(i,j+1),...T(i+1,j+1),...T(i+1,j)); const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); return halus(g,1); }); }

  // ---------- perakit ----------
  function buat(g, opsi={}) {
    const {C,V,pipa,batang,gabung,panel,bahan,cat,roda,knalpot,pengendara,teksturBodi,teksturPelat} = Motor3D.alat;
    const id=g.jenis, SL=SLOT[id], A0=SILUET[SL.siluet], lb=SL.lebar||1, maxi=SL.siluet==='maxi', sporty=SL.siluet==='sporty'||!!A0.tajam, dual=maxi||!!A0.dual, U={...A0}; for (const k in SL.ubah||{}) U[k]=Array.isArray(SL.ubah[k])?SL.ubah[k]:{...A0[k],...SL.ubah[k]}; const P=majukan(U,(SL.wb||U.wb)-U.wb), acuan=k=>typeof k==='number'?P.lapis[k].D:P[k];
    const r=jariRoda(id), WB=P.wb, lepas=g.bodi==='lepas', lv=g.knalpot||0, cp=g.ceper==='ya'?5:0, cacing=g.ban==='cacing', kk={mount:0,tinggi:0,keras:5,...g.kaki}, mt=kk.mount, LP=WB+mt, miring=kk.tinggi/LP, buang=[];
    const luar=new THREE.Group(), poros=new THREE.Group(), engsel=new THREE.Group(), badan=new THREE.Group(); luar.add(poros); poros.position.y=r*C; poros.add(engsel); engsel.position.x=LP*C; engsel.rotation.z=-miring; engsel.add(badan); badan.position.set(-WB*C,-cp*C,0);
    // letak as belakang dilihat dari badan (y ke bawah, seperti alat lain)
    const cs=Math.cos(miring), sn=Math.sin(miring), A=[WB-LP*cs, LP*sn-cp];
    // sub-grup rig
    // poros tiap sub-grup ada di engsel aslinya: kepala setang, engsel jok, dudukan shock atas, dan baut mounting mesin
    const grup={}, luarG={}, engselCvt=[52,7], sbAtas=[12,dual?38:34]; const wadah=(n,x,y,putar=0,X=x,Y=y)=>{ const a=new THREE.Group(), b=new THREE.Group(); a.name=n; a.position.set(x*C,y*C,0); a.rotation.z=putar; b.position.set(-X*C,-Y*C,0); a.add(b); badan.add(a); grup[n]=b; luarG[n]=a; };
    wadah('bodyShell',0,0); wadah('frontMask',P.kep[0],-P.kep[1]); wadah('deckOrSpine',56,4); wadah('seat',P.jok.i[0][0],P.jok.i[0][1]); wadah('frontFork',P.kep[0],-P.kep[1]); wadah('rearShock',...sbAtas); wadah('kemudi',P.kep[0],-P.kep[1]); wadah('buntut',P.lb[0],-P.lb[1]);
    // bak CVT dan knalpot memakai koordinat as belakang, tetapi berputar di baut mounting, jadi keduanya bergeser bersama roda belakang
    for (const n of ['swingarmOrCvtCase','exhaust']) wadah(n, A[0]+engselCvt[0]*cs-engselCvt[1]*sn, -A[1]+engselCvt[0]*sn+engselCvt[1]*cs, miring, ...engselCvt);
    const pas=(geo,mat,ke)=>{ const o=new THREE.Mesh(geo,typeof mat==='string'?bahan(mat):mat); o.castShadow=o.receiveShadow=true; grup[ke].add(o); return o; };
    const peta=teksturBodi(g,P.lipat), bodi=cat('#ffffff',{map:peta}), polos=cat(g.cat), polos2=cat(g.cat,{side:THREE.DoubleSide,envMapIntensity:.42}), aks=cat(g.aksen), garpu=new THREE.MeshPhysicalMaterial({color:warnaGarpu(g)||'#5c6067',metalness:.45,roughness:.3,clearcoat:.8});
    const pegas=g.warnaShock==='krom'?bahan('krom'):new THREE.MeshPhysicalMaterial({color:warnaShock(g),metalness:0,roughness:.5,clearcoat:.25,emissive:warnaShock(g),emissiveIntensity:.18}), kulitJok=new THREE.MeshStandardMaterial({color:g.jok,roughness:.78}), rk=lepas?aks:'besi'; buang.push(peta,bodi,polos,polos2,aks,garpu,kulitJok);

    // roda: ban cacing menipiskan profil ban dan velg
    const tb=cacing?4.2:P.ban?P.ban[0]:maxi?9.6:sporty?8:id==='klasik'?8:7.4, jb=cacing?'halus':'jalan', bl=roda(r,tb,g.velg,g.warnaVelg,maxi||sporty,cacing?4.4:P.ban?P.ban[1]:maxi?12.5:sporty?10:8.4,jb), dp=roda(r,tb*.92,g.velg,g.warnaVelg,true,cacing?4:maxi?10:tb,jb); bl.name='rearWheel'; dp.name='frontWheel'; poros.add(bl,dp); dp.position.x=LP*C;

    // garpu depan
    const kep=P.kep, fy=-cp, pt=t=>[WB+(kep[0]-WB)*t,fy+(kep[1]-fy)*t];
    for (const s of [-1,1]) { const z=s*(maxi?9.6:8); pas(batang([...pt(0),z],[...pt(.42),z],maxi?2.9:2.5,maxi?3.3:2.9,14),warnaGarpu(g)?garpu:'aluGelap','frontFork'); pas(batang([...pt(.42),z],[...pt(.84),z],maxi?2:1.7,maxi?2:1.7,12),'krom','frontFork'); }
    { const p=pt(.84); pas(new THREE.BoxGeometry(6*C,2.4*C,(maxi?24:20)*C).translate(p[0]*C,-p[1]*C,0),'besi','frontFork'); pas(batang([...p,0],kep.concat(0),2.6,2.6,14),rk,'frontFork'); }
    pas(batang([WB,fy,-10.5],[WB,fy,10.5],1.4),'krom','frontFork'); pas(panel(`M${WB-15} ${fy-14}L${WB-7} ${fy-17}L${WB-4} ${fy-8}L${WB-12} ${fy-5}Z`,2.2,'',.8),'emas','frontFork').position.z=6*C;
    const lengkung=(q,lebar,mulai,panjang,runcing=2.4,turun=4)=>{ const L=[]; for (let i=0;i<=8;i++) { const u=i/8*2-1; L.push(new THREE.Vector2((q-Math.abs(u)**runcing*turun)*C,u*lebar*C)); } for (let i=8;i>=0;i--) { const u=i/8*2-1; L.push(new THREE.Vector2((q-1.2-Math.abs(u)**runcing*turun)*C,u*(lebar-.7)*C)); } return new THREE.LatheGeometry(L,rapat(26),0,panjang).rotateX(Math.PI/2).rotateZ(mulai); };
    const hitam2=bahan('plastik2'); pas(lengkung(r+3.2,Math.max(6.4,tb*.72+2.4),2.3,sporty?1.75:2.1,sporty?1.5:2.6,sporty?5:4),lepas?hitam2:polos2,'frontFork').position.set(WB*C,-fy*C,0);
    for (const s of [-1,1]) pas(batang([WB,fy,s*(maxi?9.6:8)],[WB-9,fy-r,s*6],.9),'besi','frontFork');

    // rangka, terlihat saat bodi dilepas
    const R=(a,b,t,z=0)=>pas(z?gabung([batang([...a,-z],[...b,-z],t),batang([...a,z],[...b,z],t)]):batang([...a,0],[...b,0],t),rk,'deckOrSpine');
    R(kep,[97,-6],2.3); R([97,-6],[56,-2],1.6,7.5); R([56,-2],[44,-26],1.6,7.5); R([44,-26],[-22,-42],1.4,7);

    // dek dan spine
    pas(badanX(P.dek,lb),'plastik','deckOrSpine');
    if (P.karpet) { const [a,b,w,y]=P.karpet; pas(gabung(Array.from({length:9},(_,i)=>new THREE.BoxGeometry((b-a)*C,.5*C,1.5*C).translate((a+b)/2*C,y*C,(i-4)*w*.235*C))),'karet','deckOrSpine'); }
    if (P.spine) pas(badanX(P.spine),lepas?'plastik':maxi||P.dual?bodi:'plastik','deckOrSpine');
    if (maxi) for (const s of [-1,1]) pas(gabung(Array.from({length:6},(_,i)=>new THREE.BoxGeometry(1.6*C,.5*C,8.5*C).translate((62+i*6)*C,6.3*C,s*16.6*C))),'karet','deckOrSpine');

    // bodi belakang
    pas(badanX(P.badan,lb),bodi,'bodyShell');
    if (!P.spine) { const i=P.badan.i, [x,b,t,w]=i[0]; pas(badanX({nb:3.4,nt:3,sh:.6,i:[[x+1.6,b+1,t-1.5,w-1],[x-.4,b,t+.2,w+1],[x-5,b-.6,t+1,Math.min(w+3.6,i[1][3]+.5)]]},lb),'plastik','bodyShell'); } // penutup depan jok
    if (!lepas) { if (P.rok) pas(badanX(P.rok,lb),P.rokM||(sporty&&!P.tajam?aks:polos),'bodyShell'); if (P.sisi) pas(badanX(P.sisi,lb),maxi||P.dual?bodi:'plastik','bodyShell'); }
    if (P.hias) for (const h of P.hias) { const muka=h.di==='tameng'||typeof h.di==='number'; if (lepas&&(muka||h.di==='sisi')) continue; pas(petakSisi(acuan(h.di),muka,h.p,muka&&typeof h.di==='number'?1:lb),h.m==='aks'?aks:h.m,muka?'frontMask':'bodyShell'); }
    pas(badanX(P.jok,lb*.98),kulitJok,'seat');
    if (maxi) pas(gabung([-1,1].map(s=>pipa([[12,-56.5,s*17.6],[4,-58,s*17.6],[-14,-60,s*16.7],[-32,-62,s*13.2]],.45,24,6))),aks,'seat');

    // muka depan
    if (!lepas) {
      pas(tamengY(P.tameng,lb),bodi,'frontMask'); for (const l of P.lapis||[]) pas(tamengY(l.D),l.m==='bodi'?bodi:l.m,'frontMask'); pas(tamengY(P.dalam,lb),'plastik','frontMask');
      pas(petak(acuan(P.sein.di),P.sein.p,lb,.5),'sein','frontMask');
      if (P.tajam&&!P.lapis) pas(petak(P.tameng,[[0,25,9],[4,24,11],[8,21,15]],1,.35),'kisi','frontMask');
      if (sporty&&!P.tajam) { pas(petak(P.tameng,[[0,26,8],[4,25,10],[8,22.5,14]],1,.35),'kisi','frontMask'); pas(petak(P.tameng,[[10,24,20.6],[14,25.6,21.6],[18.4,28,25.4]],1,.45),aks,'frontMask'); }
      if (maxi) pas(petak(P.tameng,[[0,34.5,24],[7,33.5,24.5],[12,30.5,26]],1,.35),'kisi','frontMask'); if (P.kaca) pas(visor(P.kaca),'kaca','frontMask');
      if (SL.siluet==='dekrata'&&!SL.bulat) pas(petak(P.tameng,[[0,30,22],[6,29.4,22.6],[10,27.5,24.5]],1,.35),'kisi','frontMask');
      if (SL.bulat) pas(petak(P.tameng,[[0,55,6],[1.1,55,6]],1,.45),'krom','frontMask');
    }
    if (P.batok) pas(tamengY(P.batok,lb),P.batokM||polos,'kemudi');
    const lampu=new THREE.Vector3(), diMuka=P.lampu.di!=='batok', LD=acuan(P.lampu.di), gl=diMuka?'frontMask':'kemudi';
    if (SL.bulat) { const [x,y,q]=SL.bulat; pas(new THREE.SphereGeometry(q*1.08*C,rapat(28),rapat(18)).scale(.9,1,1).translate((x-1)*C,y*C,0),polos,'frontMask'); const k=new THREE.SphereGeometry(q*.98*C,rapat(36),rapat(18),0,Math.PI*2,0,Math.PI/2), pp=k.attributes.position, uu=k.attributes.uv; for (let i=0;i<pp.count;i++) uu.setXY(i,.5+pp.getX(i)/(q*.98*C)*.5,.5-pp.getZ(i)/(q*.98*C)*.5); k.rotateZ(-Math.PI/2).rotateX(Math.PI/2).scale(.3,1,1).translate((x+6)*C,y*C,0); pas(k,'lampuBulat','frontMask'); pas(new THREE.TorusGeometry(q*C,1*C,8,rapat(32)).rotateY(Math.PI/2).translate((x+5.4)*C,y*C,0),'krom','frontMask'); lampu.copy(V(x+9,-y)); }
    else if (!(lepas&&diMuka)) { pas(petak(LD,P.lampu.p,lb,.45),'lensa',gl); pas(petak(LD,P.lampu.p,lb,.85,P.lampu.led),'led',gl);
      if (diMuka) pas(gabung([1,-1].map(s=>pipa(P.lampu.p.map(([z,a])=>[depanX(LD,a+.7,z*lb,lb)+.7,-(a+.7),s*z*lb]),.4,24,6))),'lampu','frontMask');
      const [z,a,b]=P.lampu.p[1]; lampu.set(depanX(LD,(a+b)/2,z,lb)*C,(a+b)/2*C,0); }
    else { pas(new THREE.SphereGeometry(6*C,20,14).scale(.6,1,1.2).translate((kep[0]+6)*C,-(kep[1]-6)*C,0),'lensa','frontMask'); pas(new THREE.SphereGeometry(4.4*C,18,12).scale(.6,.8,1.3).translate((kep[0]+8)*C,-(kep[1]-6)*C,0),'led','frontMask'); lampu.copy(V(kep[0]+10,kep[1]-6)); } // lampu darurat saat tameng dilepas

    // kemudi
    let st=P.st; const jepit_=g.setang==='jepit'; if (jepit_) st=[st[0]+3,st[1]+7]; const S=P.setang;
    pas(pipa([[st[0]-3,st[1]+1,-S],[st[0]+2,st[1],-S*.62],[kep[0]-6,st[1]+(jepit_?0:4),-7],[kep[0]-6,st[1]+(jepit_?0:4),7],[st[0]+2,st[1],S*.62],[st[0]-3,st[1]+1,S]],1.25,rapat(36),8),'besi','kemudi'); pas(batang([kep[0],kep[1]+2,0],[kep[0]-6,st[1]+4,0],2.2),'besi','kemudi');
    for (const s of [-1,1]) { pas(batang([st[0],st[1]+.4,s*S*.7],[st[0]-3.4,st[1]+1.1,s*(S+2)],2,2.1,14),'karet','kemudi'); pas(pipa([[st[0]+3,st[1]+1,s*S*.6],[st[0]+6,st[1]+2,s*S*.78],[st[0]+2,st[1]+3,s*(S+2)]],.6,14,6),'krom','kemudi'); pas(new THREE.BoxGeometry(4*C,4*C,5*C).translate((st[0]+2)*C,-st[1]*C,s*S*.6*C),'plastik','kemudi');
      if (!jepit_) { const z=S*.58; pas(pipa([[st[0]+2,st[1],s*z],[st[0]+4,st[1]-9,s*(z+5)],[st[0]+3,st[1]-15,s*(z+11)]],.6,12,6),'besi','kemudi'); pas(new THREE.SphereGeometry(5.4*C,18,12).scale(.42,maxi||sporty?.6:.78,maxi||sporty?1.4:1.15).translate((st[0]+3)*C,-(st[1]-19)*C,s*(z+13)*C),'plastik','kemudi'); pas(new THREE.CircleGeometry(4.6*C,20).scale(maxi||sporty?1.45:1.2,maxi||sporty?.6:.78,1).rotateY(-Math.PI/2).translate((st[0]+.55)*C,-(st[1]-19)*C,s*(z+13)*C),'cermin','kemudi'); } }
    { const d=new THREE.Group(); d.position.set((maxi?103:st[0]+5)*C,(maxi?71:-st[1]+3.5)*C,0); d.rotation.z=maxi?1:.8; grup.kemudi.add(d); for (const [h,a,b,y,w] of [[2.4,4.4,maxi?11:8,0,'plastik'],[.3,3.5,maxi?9.6:6.8,1.3,'layar']]) { const o=new THREE.Mesh(new THREE.CylinderGeometry(1,1,h*C,24).scale(a*C,1,b*C).translate(0,y*C,0),bahan(w)); o.castShadow=true; d.add(o); } }
    pas(pipa([[st[0]+3,st[1]+2,S*.6],[kep[0]+2,st[1]+9,13],[kep[0]+1,kep[1]+8,10],[pt(.4)[0]-3,pt(.4)[1],10.5],[WB-10,fy-13,8.5]],.42,rapat(34),5),'karet','kemudi');

    // sisi kiri: bak CVT besar. Sisi kanan: kipas atau radiator, lalu knalpot
    const mz=(geo,mat)=>pas(geo,mat,'swingarmOrCvtCase');
    mz(panel("M-11-6C-9-15 2-18 14-16L48-14C58-12 60 1 51 6C36 11 10 11-2 9C-10 7-13 1-11-6Z",5.6),'aluGelap').position.z=-8*C;
    mz(panel("M-7-5C-5-12 4-14 14-12.6L46-11C53-9 54 0 47 3.4C34 7 10 7.6 0 6C-7 4.4-8.6 0-7-5Z",2.1,'',1.2),'alu').position.z=-14.6*C;
    mz(new THREE.CylinderGeometry(5.6*C,5.6*C,.9*C,rapat(28)).rotateX(Math.PI/2).translate(41*C,4*C,-17*C),'aluGelap'); mz(new THREE.CylinderGeometry(4.4*C,4.4*C,.9*C,rapat(24)).rotateX(Math.PI/2).translate(4*C,2.4*C,-17*C),'aluGelap');
    mz(gabung([[-4,-9],[12,-12.6],[30,-11.6],[48,-8.6],[49,1.4],[32,6],[14,6.6],[-3,4.4]].map(([x,y])=>new THREE.CylinderGeometry(.75*C,.75*C,.7*C,6).rotateX(Math.PI/2).translate(x*C,-y*C,-16.9*C))),'krom');
    mz(gabung([batang([22,-2,-17.2],[36,3,-17.8],.7,.7,8),batang([36,3,-17.8],[36,3,-21.5],1,1,8)]),'krom');                              // engkol
    mz(panel("M-6-17L30-19L34-30L22-33L-2-29Z",6,'',1.6),'plastik').position.z=-6*C;                                                             // boks filter udara
    mz(panel("M24-13L52-16L57 0L28 5Z",7),'aluGelap').position.z=3*C;
    if (maxi) { mz(new THREE.BoxGeometry(13*C,13*C,2.6*C).translate(43*C,5*C,11.4*C),'kisi'); mz(gabung(Array.from({length:8},(_,i)=>new THREE.BoxGeometry(12*C,.35*C,3*C).translate(43*C,(5+(i-3.5)*1.5)*C,11.5*C))),'alu'); }
    else { mz(new THREE.CylinderGeometry(7.4*C,7.8*C,3*C,rapat(30)).rotateX(Math.PI/2).translate(43*C,4*C,10.6*C),'plastik'); mz(gabung(Array.from({length:12},(_,i)=>new THREE.BoxGeometry(5*C,.5*C,.6*C).translate(3.6*C,0,0).rotateZ(i*Math.PI/6).translate(43*C,4*C,12.3*C))),'aluGelap'); }
    mz(gabung(Array.from({length:8},(_,i)=>new THREE.CylinderGeometry(6*C,6*C,.7*C,16).rotateZ(Math.PI/2).translate((54+i*1.7)*C,6*C,2*C))),'alu'); mz(batang([0,0,-11],[0,0,12],1.5),'krom');
    for (const s of [-1,1]) { const p=[60,-4], q=[52-A[0]*0+Math.min(0,A[0]),-7], z=s*9.5; pas(batang([...p,z],[...q,z],1.9,1.9,10),'krom','deckOrSpine'); for (const e of [p,q]) pas(new THREE.CylinderGeometry(2.6*C,2.6*C,2.4*C,14).rotateX(Math.PI/2).translate(e[0]*C,-e[1]*C,z*C),'aluGelap','deckOrSpine'); }
    const geserKnalpot=maxi?3.4:sporty?1.4:0, u0=knalpot((geo,mat)=>{const o=pas(geo,mat,'exhaust');o.position.z=geserKnalpot*C;return o},id,lv,g), ujung=[u0[0]+A[0],u0[1]+A[1],u0[2]+geserKnalpot];
    if (!lepas&&lv<2) pas(panel("M-26-1L6 5L4 11L-24 4Z",.8,'',.5),'plastik','exhaust').position.z=(19.4+geserKnalpot)*C;

    // shock belakang: titik bawah ikut bak CVT, titik atas ikut bodi, jadi sudutnya berubah saat ceper, ditinggikan, atau mounting dipanjangkan
    for (const z of dual?[-13.5,13.5]:[-12.5]) { const a=[A[0]+1,A[1]-5], b=[sbAtas[0],-sbAtas[1]], T=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,z], L=[], N=rapat(90); pas(batang(T(0),T(1),1.3),'krom','rearShock'); pas(batang(T(0),T(.4),2),'besi','rearShock'); for (let i=0;i<=N;i++) { const q=i/N*Math.PI*2*7, p=T(.1+i/N*.8); L.push([p[0]+Math.cos(q)*3.5,p[1],z+Math.sin(q)*3.5]); } pas(pipa(L,.62+kk.keras*.05,rapat(140),6),pegas,'rearShock'); for (const t of [.07,.93]) pas(batang(T(t-.02),T(t+.02),4.5,4.5,16),'alu','rearShock'); if (dual) { const p=T(.98); pas(batang([p[0]-3,p[1]+4,z],[p[0]-9,p[1]+9,z],1.9,1.9,12),pegas,'rearShock'); } }

    // buntut
    { const [y,w,h]=P.ekor, x=P.badan.i[P.badan.i.length-1][0], o=pas(pipa(sporty?[[x+7,-y+2.4,-w],[x+1,-y+.4,-w*.5],[x-1.6,-y,0],[x+1,-y+.4,w*.5],[x+7,-y+2.4,w]]:[[x+5,-y,-w],[x+.6,-y,-w*.6],[x-1,-y,0],[x+.6,-y,w*.6],[x+5,-y,w]],1,24,10),'merah','buntut'); o.scale.set(1,1,1); if (h>1.4) { const k=pas(new THREE.SphereGeometry(1,24,14).scale(4.4*C,h*C,w*C).translate((x+3)*C,y*C,0),'merah','buntut'); k.castShadow=false; } }
    const lbk=P.lb; pas(batang([lbk[0]+9,lbk[1]+5,0],[lbk[0]-5,lbk[1]+27,0],1.6),'plastik','buntut'); pas(new THREE.BoxGeometry(1.4*C,21*C,(maxi?14:sporty?8:11)*C).rotateZ(-.42).translate((lbk[0]+2)*C,-(lbk[1]+15)*C,0),'plastik','buntut');
    { const t=teksturPelat(g.plat), m=new THREE.MeshStandardMaterial({map:t,roughness:.5,side:THREE.DoubleSide}), o=pas(new THREE.PlaneGeometry(24*C,9*C),m,'buntut'); buang.push(t); o.rotation.y=-Math.PI/2; o.position.set((lbk[0]-6)*C,-(lbk[1]+19)*C,0); }
    for (const s of [-1,1]) { pas(batang([lbk[0]+5,lbk[1]+7,s*4],[lbk[0]+2,lbk[1]+8,s*13],.7),'plastik','buntut'); pas(new THREE.SphereGeometry(2.5*C,12,8).scale(1.6,.6,1).translate((lbk[0]+1)*C,-(lbk[1]+8)*C,s*14*C),'sein','buntut'); }
    { const o=pas(lengkung(r+4,Math.max(5.4,tb*.8),2.5,maxi?1.95:1.7,2.6,3),hitam2,'swingarmOrCvtCase'); o.position.y=.6*C; }
    if (!lepas) { const j=P.jok.i, y=-(j[j.length-1][2]-2.5), x=j[j.length-1][0]; if (sporty) for (const s of [-1,1]) pas(pipa([[x+36,y+9,s*11.8],[x+24,y+3,s*12.6],[x+8,y-2,s*9.4],[x+2,y-2,s*6]],1.15,24,8),'plastik','seat'); else { const w=maxi?17:14.6; pas(pipa([[x+42,y+8,w-4],[x+36,y+3,w],[x+18,y,w+.4],[x+3,y-2,w-3],[x-4,y-2.6,w*.45],[x-5.4,y-2.6,0],[x-4,y-2.6,-w*.45],[x+3,y-2,3-w],[x+18,y,-w-.4],[x+36,y+3,-w],[x+42,y+8,4-w]],maxi?1.5:1.1,rapat(56),8),maxi?'plastik':'alu','seat'); } }
    pas(batang([46,3,-9],[32,16,-16],1,1,8),'besi','deckOrSpine');

    if (g.neon&&g.neon!=='mati') { const n=new THREE.Mesh(new THREE.PlaneGeometry(2.1,1.3),new THREE.MeshBasicMaterial({color:g.neon,map:Motor3D.glow(),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false})); n.rotation.x=-Math.PI/2; n.position.set(LP/2*C,.012,0); luar.add(n); const t=new THREE.Mesh(gabung([-1,1].map(s=>batang([56,5.4,s*9],[94,5.4,s*9],.7))),new THREE.MeshBasicMaterial({color:g.neon})); grup.deckOrSpine.add(t); }
    const rig={...luarG,frontWheel:dp,rearWheel:bl}; for (const n in rig) Motor3D.alat.ringkas(rig[n]);
    let org=null; if (opsi.orang) { org=pengendara(g,{...P,wb:WB},[st[0],st[1]],P.kakiLebar); org.name='rider'; badan.add(org); }
    const api=Motor3D.alat.semburan(ujung); badan.add(api); if (opsi.hantu) Motor3D.alat.jadiHantu(luar);
    Object.assign(luar.userData,{depan:dp,belakang:bl,poros,badan,orang:org,api,lampu,r:r*C,rd:r*C,wb:LP*C,buang,rig,siluet:SL.siluet,label:label(id),mata:org?org.userData.kepala.position.clone():null});
    return luar;
  }
  return {buat, label, SILUET, SLOT, bisa:id=>!!SLOT[id], alat:{badanX,tamengY,petak,petakSisi,visor,depanX,zX,zY,mulus,rapat,simpan,kulit}};
})();
