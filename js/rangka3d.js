// Sepuluh motor berangka: bebek, ayam jago, trail, naked, dan sport. Desain sendiri, tanpa merek, logo, atau badge pabrikan.
// Koordinat irisan bodi dalam cm: x ke depan dari as roda belakang, y ke atas dari as. Titik rangka (kep, st, pg, kk, lb) dan pipa memakai y ke bawah.
const Rangka3D = (() => {
  // i pada bodi memanjang: x, tepi bawah, tepi atas, setengah lebar. i pada bodi tegak (tegak:1): y, sisi belakang, ujung depan, setengah lebar.
  // bagian: [sub-grup, bahan, bentuk]. Bahan 'bodi' memakai livery, 'cat' warna polos, 'aks' warna aksen. x:1 = hilang saat bodi dilepas
  const B=(ke,m,nb,nt,sh,i,x)=>({ke,m,x,D:{nb,nt,sh,i}}), T=(ke,m,nf,sh,i,x=1)=>({ke,m,x,tegak:1,D:{nf,sh,i}});
  const MODEL = {
    cempreng: { label:'Bebek komuter', kelas:'bebek', mesin:'tidur', knalpot:'panjang', shock:'dual', ban:[7,8.2], cakram:0, kaki:9, behel:1, wb:123.5,
      bagian:[
        B('bodyShell','bodi',2,2.1,.6,[[72,17,28,6.4],[62,16,35,9],[48,18,41,11.6],[28,25,44.5,12.6],[6,33,47,12.4],[-16,40,49.5,10.4],[-34,45.4,51,6.4]]),
        B('deckOrSpine','plastik',3,2.2,.5,[[60,14,30,7.4],[72,12,24.5,7.2],[82,13,29,7],[91,22,45,6.6],[98,38,58,6]]),
        B('bodyShell','plastik',2.4,2.4,.5,[[64,8,19,6.6],[46,10,24,8.4],[24,18,33,8.8],[4,28,38,7.6]]),
        B('seat','jok',4,2.6,.55,[[63,38.5,42,7],[54,40.5,47,11.6],[36,43,50.4,13],[12,45.4,53,13],[-10,48,55.6,11.8],[-28,50.4,56.4,8.2],[-35,51.6,54.6,4.6]]),
        T('frontMask','bodi',2.1,.34,[[-7,75,84,10],[6,80,92,14.6],[20,86,100,17.2],[34,91,106,17],[46,94,109,14.8],[56,95.4,109,11.4],[63,96,106,7.4]]), T('frontMask','plastik',5,.4,[[-4,72,79,10.6],[10,78,85,15.4],[26,85,93,16.6],[42,90,99,14],[56,93.4,101,9.6]]),
        T('kemudi','cat',2,.46,[[60,87,102,7.6],[66,84,107.6,12],[72,83,107.6,12.4],[78,85,101,9.4],[82,88,96,5]],0) ],
      hias:[[0,'aks',[[-30,49,47.6],[-10,44.6,41.6],[14,38.6,34],[36,32.6,28],[56,28,25]]],[4,'plastik',[[93,29,20],[98,33.4,25],[103,36,31]]]],
      lampu:{di:6, p:[[0,76.4,68],[4,76,67.8],[8,74.8,68.2],[10.6,73,69.4]], led:.72}, sein:{di:4, p:[[6,48,43.6],[10.6,46,41.4],[14,42.6,39]]}, ekor:[47.6,6.4,2.4] },
    sepuh: { label:'Bebek klasik', kelas:'bebek', mesin:'tidur', knalpot:'panjang', shock:'dual', ban:[6.6,7.8], cakram:0, tromolDepan:1, kaki:9, behel:1, wb:122, tutupShock:1,
      bagian:[
        B('bodyShell','bodi',2.6,2.6,.55,[[70,17,28,7],[60,17,35,9.6],[46,20,39.6,11.8],[24,27,42.4,12.2],[0,33,44,11.4],[-20,37.6,45.4,9.4],[-34,41,46,6]]),
        B('deckOrSpine','plastik',3,2.6,.5,[[58,14,29,8],[70,12,24,8],[80,13,29,7.6],[90,23,45,7],[97,38,58,6.4]]),
        B('bodyShell','plastik',2.4,2.4,.5,[[62,8,20,7],[44,11,26,8.6],[20,20,33,8.6],[0,28,37,7.4]]),
        B('seat','jok',4,3.4,.55,[[62,37,41,8],[54,38.6,45.6,12],[36,40.6,48,13.2],[8,42.4,49.6,13.2],[-16,44,50.6,12.6],[-32,45.6,50.8,9.6],[-37,46.6,49.6,6]]),
        T('frontMask','bodi',2.6,.32,[[-7,74,83,11],[6,79,90,15.6],[20,84.6,97,18.4],[34,89.6,102.6,18],[46,92.6,105.6,15.4],[56,94.4,106,11.6],[62,95,104,8]]), T('frontMask','plastik',5,.4,[[-4,71,78,11.4],[10,77,84,16.2],[26,84,91,17.6],[42,89,96.4,15],[56,92.4,99,10]]),
        T('kemudi','cat',2.8,.46,[[59,87,103,8.6],[64,84.6,107,11.4],[71,84,107,11.6],[76,86,102,9.6],[79.6,88.6,97,6]],0) ],
      hias:[[0,'aks',[[-26,42.4,41.2],[0,38.6,36.6],[26,34,31.4],[50,28.6,25.4],[62,25.6,23.6]]]],
      bulat:[101.6,-67,8.4], sein:{di:4, p:[[8,50,46],[12,48.6,44.4],[15,45.6,42.4]]}, ekor:[43.4,6,2.8] },
    jago: { label:'Ayam jago', kelas:'ayam', mesin:'miring', knalpot:'naik', shock:'mono', ban:[7.6,9.4], kaki:10, radiator:1, wb:128,
      bagian:[
        B('bodyShell','bodi',1.8,1.8,.62,[[62,26,41,8.6],[48,27,44,11.6],[28,33,47,12.4],[6,40,50.6,11.6],[-16,48,55.4,8.8],[-36,56.4,60.4,3.8]]),
        B('deckOrSpine','bodi',1.9,1.75,.55,[[54,22,38,8.4],[64,20,37.6,9.6],[76,21,41,10],[86,27,49.6,9.4],[95,38,57.6,7.4],[100,46,60,5.6]]),
        B('bodyShell','plastik',2.2,2.2,.5,[[60,16,28,7],[40,19,33,8.6],[18,29,40,8],[0,38,45,6.2]]),
        B('seat','jok',4,2.4,.55,[[64,40,43.6,6],[55,42,48,10.6],[38,44.4,50.4,12.4],[18,47.6,53.4,12.2],[6,49.6,57,11.4],[-12,53.6,61,9.4],[-28,57.6,62.6,6],[-34,59.4,61.6,3.6]]),
        T('frontMask','bodi',1.6,.34,[[-12,62,74,8],[-2,66,86,11.6],[10,74,95,14.4],[24,82,102,16],[38,89,108,15.6],[50,93.4,111,12.8],[60,95.6,108,8]]),
        T('kemudi','cat',1.6,.46,[[60,89,105,7],[65.6,86,110.6,11.2],[71,85.4,108,11.4],[75.6,87,100,8.4],[79,90,96,4.4]],0) ],
      hias:[[0,'aks',[[-32,57.4,56.2],[-10,50.4,47.4],[14,43.8,39.4],[36,38.6,33.6],[54,36.4,33]]],[1,'plastik',[[62,30,24],[74,31.6,24.4],[86,38.4,31]]],[4,'kisi',[[82,22,8],[88,27,14],[94,31,24]]],[4,'aks',[[72,2,-4],[82,6,1],[91,14,9.6]]]],
      lampu:{di:5, p:[[0,72.6,65.6],[4,72.4,65.8],[8,71.4,66.8],[10,70,67.8]], led:.66}, sein:{di:4, p:[[6,50.6,47.4],[10,48,44.6],[13,44,41.4]]}, ekor:[57.8,5,1.5] },
    lumpur: { label:'Trail', kelas:'trail', mesin:'tegak', knalpot:'tinggi', shock:'mono', ban:[9,10.6], jenisBan:'trail', kaki:9, wb:136, spatborTinggi:1,
      bagian:[
        B('bodyShell','bodi',2.2,2,.5,[[50,48,56,6.4],[60,44,65,11.4],[74,40,71,13.6],[88,41,70,12.6],[100,48,65,8.6]]),
        B('seat','jok',4,2.8,.5,[[70,62,66.6,7],[60,58,65.4,9.6],[42,56,63.4,11],[18,57.6,64.6,11.2],[-6,60,66,9.8],[-22,62,66.6,6.6]]),
        B('bodyShell','cat',2.2,2,.55,[[28,50,57,9.4],[8,54,60,9.4],[-14,59,64.4,8.6],[-30,63.6,67.6,7.6],[-45,68,70.4,5]]),
        B('bodyShell','plastik',2.4,2.4,.5,[[54,30,50,7],[36,28,54,8.4],[18,38,55,7.4]]),
        B('frontFork','cat',2.4,1.9,.5,[[88,49.6,54,7],[106,52.4,57,9],[128,53,56.8,9.4],[146,50.4,53,7.8],[159,46.6,48.2,4]]),
        T('frontMask','cat',2.4,.5,[[62,101,111,8.4],[70,99.6,113.4,11.4],[79,98,112.6,11.6],[87,97,108.6,9],[92,97,104,5.4]],0) ],
      pelat:[["M60-62L84-70L108-50L100-34L86-30L74-42Z",11.6,1.3,'bodi',1],["M70-46L90-50L99-42L94-35L84-34Z",13.2,.8,'aks',1],["M14-54L38-56L36-36L26-32L16-42Z",9.6,1.6,'cat',1]],
      lampu:{di:5, p:[[0,81,69.6],[4,80.8,69.8],[8,78.6,72]], led:.74}, ekor:[67,5,1.8] },
    asap: { label:'Sport lawas 2-tak', kelas:'cradle', mesin:'dua', knalpot:'chamber', shock:'dual', ban:[7.2,8.6], cakram:0, kaki:10, behel:1, wb:126.5,
      bagian:[
        B('bodyShell','bodi',2.4,2.1,.42,[[45,45,50,6],[52,41.6,56,10],[64,40,62.4,13.4],[78,41,65,14.4],[90,44,63,12.6],[99,49,58.4,7.4]]),
        B('seat','jok',5,3.2,.55,[[56,46,50,8],[48,46,53,11.6],[30,46,54.6,13],[4,47.4,56.4,13.2],[-20,49.4,58,12.4],[-33,51,57.4,9]]),
        B('bodyShell','bodi',2.8,2.8,.5,[[46,20,40,10.4],[36,18,42,12.2],[22,24,42.4,12],[14,31,41,9.4]]),
        B('bodyShell','plastik',2.4,2.6,.5,[[42,41,46,8],[10,42,47.4,9],[-20,45,49.4,8.4],[-36,47,50.4,6]]) ],
      hias:[[0,'aks',[[52,50.6,48.4],[66,54,49.6],[80,56,53],[93,55.6,54]]],[2,'aks',[[17,37.6,35.4],[30,38,35],[43,35.6,33]]]],
      bulat:[106.6,-60.6,9.6], jam:2, ekor:[50.4,6.4,3] },
    lanang: { label:'Sport naked', kelas:'delta', mesin:'tegak', knalpot:'pendek', shock:'mono', ban:[9.4,12.8], kaki:11, radiator:1, wb:133.5,
      bagian:[
        B('bodyShell','bodi',2,1.8,.52,[[44,44,51,8.4],[53,42,60,12.6],[66,42,67.4,16.8],[80,43,69,18],[92,45,65,15],[101,50,60,8.4]]),
        B('seat','jok',4,2.4,.55,[[55,46,50.4,8.4],[47,47,54,12],[28,49.6,56.6,13],[12,52,59.6,12],[2,55,65,10.6],[-16,60.6,69.6,9],[-30,65.6,71,6]]),
        B('bodyShell','bodi',1.8,1.7,.62,[[48,38,48.4,9],[30,43,53,12],[8,50,58.6,11.4],[-16,59,66.4,8.6],[-38,67.6,71.4,4]]),
        B('bodyShell','plastik',2.2,2.2,.5,[[54,28,45,9],[36,26,48,9.4],[18,38,52,8]]),
        B('bodyShell','plastik',1.9,2.4,.6,[[46,-14,-7,8],[60,-15,-4,12],[78,-13,1,12.4],[92,-6,9,9.4]],1),
        T('frontMask','cat',1.7,.5,[[50,101,113,7.6],[56,99,117.6,10.6],[64,97.6,117,11.2],[71,97,110.6,9.2],[77,97.6,103.6,5.6]],0) ],
      pelat:[["M74-60L100-62L112-46L104-30L92-24L88-42Z",13.6,2,'bodi',1],["M84-48L102-50L107-43L101-33L94-31Z",16,.8,'aks',1]],
      hias:[[2,'aks',[[-34,69.4,68.4],[-12,61.6,59.6],[12,54,51],[34,49,45.6]]]],
      lampu:{di:5, p:[[0,67.4,55.6],[4,67,55.8],[8,64.8,58]], led:.7}, ekor:[69,4.6,1.4] },
    ngebul: { label:'Sport 2-tak, half fairing', kelas:'delta', mesin:'dua', knalpot:'chamber', shock:'mono', ban:[8.6,10.8], kaki:11, wb:134, jepitan:1, radiator:1,
      bagian:[
        B('bodyShell','bodi',2.1,1.9,.5,[[45,43,50,7.6],[54,41,59,12],[67,41,66,15.6],[81,42,67.4,16.2],[93,45,63.4,13.4],[101,50,59,7.6]]),
        B('seat','jok',4,2.5,.55,[[55,45,49.4,8],[47,46,52.6,11.6],[28,48.4,55,12.8],[8,51.4,58,12],[-4,54.6,63.4,10.6],[-20,60,67,8.4],[-31,64,67.6,5]]),
        B('bodyShell','bodi',1.75,1.7,.62,[[50,36,47,9],[32,41,51.6,12.2],[10,48,56.4,11.8],[-14,56.6,64,8.8],[-40,66.4,69.6,3.4]]),
        B('bodyShell','plastik',2.2,2.2,.5,[[54,26,43,8.4],[36,24,46,9],[18,36,49.6,7.8]]),
        T('frontMask','bodi',1.55,.32,[[22,86,103,14.6],[31,87,109,17],[40,87.6,118,18.2],[48,88,126,18.6],[56,88.6,128.6,17.4],[64,90,121.6,14.4],[71,92.6,111,10],[75,95,104,6]]),
        T('frontMask','plastik',4,.4,[[34,82,92,14],[48,84,95,15.6],[60,86,98,13.6],[70,90,101,9]]) ],
      pelat:[["M80-46L99-44L103-26L95-14L88-20Z",14.6,1.4,'bodi',1],["M86-38L98-37L100-28L94-20Z",16,.7,'aks',1]],
      hias:[[4,'aks',[[90,44,33],[100,48,38.6],[112,51,45],[121,52,49.6]]],[2,'aks',[[-36,67.8,66.8],[-14,60,58],[12,52,48.8],[36,46.4,42]]]],
      lampu:{di:4, p:[[2.4,52.4,47.6],[6.6,54.4,47.8],[11,57.4,50],[14,59.4,54.6]], led:.64}, kaca:[[69,114,9],[76,109,10.4],[84,101,10],[90,94,7]], sein:{di:4, p:[[13,41.4,38.8],[15.6,42.8,39.8],[17.6,44.4,42.6]]}, ekor:[67.6,4.6,1.4] },
    kilat: { label:'Sport fairing', kelas:'delta', mesin:'tegak', knalpot:'pendek', shock:'mono', ban:[9.2,13], kaki:11, wb:135.5, jepitan:1, usd:1,
      bagian:[
        B('bodyShell','bodi',2,1.9,.5,[[46,44,50.6,7.6],[55,43,60,12.4],[68,43,67.6,16.2],[82,44,69,16.6],[94,46,65,13.4],[102,51,60,7.6]]),
        B('seat','jok',4,2.5,.55,[[54,46.4,50.6,8],[46,48,54,11.6],[28,50.4,56,12.4],[12,53,58.6,10.6],[4,55.4,59.4,7.4]]), B('seat','jok',4,2.5,.55,[[2,61.4,65.4,6],[-8,64,70.6,8.2],[-22,69,75,7.4],[-32,72.6,75.8,4.6]]),
        B('bodyShell','bodi',1.8,1.8,.62,[[48,38,49,8.6],[30,44,53.4,11.8],[8,52,61.6,11.4],[-14,61.4,69.6,8.8],[-40,72.4,76,3.6]]),
        B('bodyShell','plastik',2.2,2.2,.5,[[54,28,45,8.4],[36,26,49,9],[18,40,53,7.6]]),
        T('frontMask','bodi',2.4,.5,[[-15,50,80,8],[-7,46,91,12],[4,49,98,15.4],[16,56,102,17.4],[28,66,107,18.4],[40,76,112,18]]),
        T('frontMask','bodi',1.55,.32,[[31,88,110,15.6],[39,88,122,19],[47,88.6,132,20],[55,89.6,134,18.4],[63,91,126,14.8],[70,93,116,10.4],[75,95.6,107,6.4]]), T('frontMask','plastik',4,.4,[[36,82,92,14.6],[50,84,95.4,16.4],[62,86,98.6,13.6],[72,91,102,8.6]]) ],
      hias:[[5,'plastik',[[62,17,4],[74,21.6,1],[87,24,4.6],[97,20,13]]],[5,'kisi',[[78,31,24.4],[88,34,26],[98,36,31.6]]],[5,'aks',[[52,-3,-9],[66,-1.6,-11],[82,1,-7]]],[6,'aks',[[96,46,38],[110,48.6,42],[123,49.6,46.6]]],[3,'aks',[[-36,74,73],[-14,65.6,63.4],[10,57,53.6],[34,49.6,45.6]]]],
      lampu:{di:6, p:[[3,49.4,45.6],[7.6,51.6,45.8],[12.4,54.4,48],[15.4,56.4,52]], led:.62}, kaca:[[70,118,9.6],[78,112,10.6],[86,102.6,9.8],[92,95,7]], sein:{di:6, p:[[15,42.6,40.4],[17.4,44,41.4],[19,45.4,43.6]]}, ekor:[74,4,1.3] },
    raja_250: { label:'Sport fairing 250', kelas:'delta', mesin:'kembar', knalpot:'ganda', shock:'mono', ban:[10.6,15.4], cakram2:1, kaki:12, wb:138, jepitan:1, usd:1,
      bagian:[
        B('bodyShell','bodi',2.1,1.8,.5,[[47,44,51,8.4],[56,43,61.6,14],[69,43,69.6,18.2],[84,44,71,18.6],[97,46,66.6,15],[105,52,61,8.4]]),
        B('seat','jok',4,2.5,.55,[[56,47,51,8.8],[48,48.4,54.6,12.8],[28,51,57,13.8],[12,53.6,59.6,11.6],[4,56,60.4,8]]), B('seat','jok',4,2.5,.55,[[2,63,67,6.8],[-8,66,72.6,9],[-22,71,77,8.2],[-33,75,78,5]]),
        B('bodyShell','bodi',1.75,1.7,.62,[[49,38,50,9.4],[30,44.6,54.4,13],[8,53,63.6,12.8],[-14,63,72,10],[-42,75,79,3.8]]),
        B('bodyShell','plastik',2.2,2.2,.5,[[56,27,46,9.4],[36,26,50,10],[18,41,54,8.4]]),
        T('frontMask','bodi',2.5,.5,[[-17,48,84,9.4],[-8,44,94,14],[4,48,100,18],[17,56,104.6,20.4],[30,66,109,21.6],[42,76,114,21]]),
        T('frontMask','bodi',1.5,.32,[[32,90,113,18],[40,90,126,21.8],[48,90.6,137,23],[56,91.6,140,21.2],[64,93,131,17],[72,95,119,11.8],[78,98,109.6,7]]), T('frontMask','plastik',4,.4,[[38,83,94,16.8],[52,86,97.6,18.8],[64,88,101,15.8],[75,93,104.6,9.8]]) ],
      hias:[[5,'plastik',[[60,18,3],[74,24,-1],[89,27,3],[100,22,13]]],[5,'aks',[[50,-1,-8],[66,-3,-13.6],[84,1,-10]]],[5,'kisi',[[76,34,27],[90,37.6,30],[102,38.6,34]]],[6,'aks',[[98,51,42],[112,53,46],[127,53.6,50.6]]],[6,'kisi',[[100,39,35.6],[108,41,36.6],[117,41,38.4]]],[3,'aks',[[-38,76.8,75.6],[-16,68,65.6],[10,59,55],[36,51,46.4]]]],
      lampu:{di:6, p:[[3.4,50.4,46.6],[8,52.4,46.6],[13.4,55.4,48.4],[17,58.4,53],[18.2,59.2,56.6]], led:.62}, kaca:[[72,122,10.8],[80,116,11.8],[89,106,10.8],[95,98,7.8]], sein:{di:6, p:[[17,44,41.8],[19.6,45.4,42.8],[21.6,47,45.2]]}, ekor:[77,4.2,1.3] },
    sangar_250_2t: { label:'2-tak balap retro', kelas:'delta', mesin:'dua', knalpot:'chamber2', shock:'mono', ban:[10,14], cakram2:1, kaki:12, wb:137.5, jepitan:1,
      bagian:[
        B('bodyShell','bodi',2.4,2.4,.5,[[46,43,50,9],[55,42,60,13.6],[68,42,66.4,17],[84,43,67.6,17.2],[97,46,64,14.4],[105,51,59.6,8.4]]),
        B('seat','jok',4,3,.55,[[56,45.6,49.6,9],[48,46.6,52.8,12.6],[28,48.6,54.6,13.4],[10,51,56.6,11.6],[2,53,57.4,8]]),
        B('bodyShell','bodi',2.6,2.5,.55,[[50,36,48,9.4],[30,41,51.6,13],[8,48,59,13.6],[-4,52.6,69,13],[-22,59,72.6,11.4],[-38,65,72.4,8.6]]),
        B('seat','plastik',3,2.8,.5,[[2,65,68.6,8.4],[-10,69,73,9.4],[-26,71.6,75,8],[-34,72,74.4,5.4]]),
        B('bodyShell','plastik',2.2,2.2,.5,[[54,26,44,9],[36,24,47,9.4],[18,37,51,8.4]]),
        T('frontMask','bodi',3,.5,[[-17,46,86,10],[-8,42,95,14.6],[4,46,101,18],[18,54,105.6,20],[32,64,110,20.8],[44,74,114,20]]),
        T('frontMask','bodi',2.2,.34,[[34,90,115,18.4],[42,90,126,20.8],[50,90.6,132.6,21.4],[58,91.4,133,20],[66,93,126.6,16.8],[73,95,117,12],[78,97.6,109,7.4]]), T('frontMask','plastik',4,.4,[[38,83,94,16.4],[52,86,97.6,18],[64,88,101,15],[75,93,104,9.6]]) ],
      hias:[[5,'aks',[[46,6,-9],[62,13,-4],[80,24,8],[97,33,20]]],[5,'plastik',[[56,20,14],[70,24,17],[82,28,22.4]]],[6,'aks',[[95,49,40],[110,53,45.4],[125,55.6,51]]],[2,'aks',[[-36,69.6,66],[-16,66,60],[4,59,52.6],[30,48,44]]]],
      lampu:{di:6, p:[[0,60.4,51.6],[5,60.2,51.6],[10,59,52],[12.6,57.6,53.2]], led:.76}, kaca:[[72,121,11],[80,116.6,12.4],[89,107.6,11.8],[96,98,8.4]], sein:{di:6, p:[[17,48.6,45.6],[19,49,46],[20.6,48.8,46.8]]}, ekor:[68.6,6.4,1.9] }
  };

  // pipa dengan jari-jari berubah sepanjang jalur: dipakai chamber 2-tak dan leher knalpot. Titik: x, y (ke bawah), z, jari-jari
  function pipaR(P, seg=48, rad=18) { const {V,C,halus}=Motor3D.alat, k=new THREE.CatmullRomCurve3(P.map(p=>V(p[0],p[1],p[2])),false,'centripetal'), n=P.length-1, S=Matik3D.alat.rapat(seg), R=Matik3D.alat.rapat(rad), F=k.computeFrenetFrames(S,false), pos=[], L=[], v=new THREE.Vector3(), J=P.map((p,i)=>[i,p[3]]);
    for (let i=0;i<=S;i++) { const t=i/S; k.getPoint(t,v); const r=Matik3D.alat.mulus(J,t*n,1)*C, c=[]; for (let j=0;j<R;j++) { const a=j/R*Math.PI*2, x=Math.cos(a)*r, y=Math.sin(a)*r, N=F.normals[i], B=F.binormals[i]; c.push([v.x+N.x*x+B.x*y, v.y+N.y*x+B.y*y, v.z+N.z*x+B.z*y]); } L.push(c); }
    for (let i=1;i<=S;i++) for (let j=0;j<R;j++) { const m=(j+1)%R, a=L[i-1][j], b=L[i-1][m], d=L[i][j], e=L[i][m]; pos.push(...a,...b,...d,...b,...e,...d); }
    const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); return halus(g,1); }

  // ---------- mesin ----------
  function mesin(kg, jn) {
    const {C,batang,pipa,gabung,panel}=Motor3D.alat, r=Matik3D.alat.rapat, sil=(x,y,z,j1,j2,t,seg=30)=>new THREE.CylinderGeometry(j1*C,j2*C,t*C,r(seg)).rotateX(Math.sign(z)*Math.PI/2).translate(x*C,-y*C,z*C), dua=jn==='dua', kembar=jn==='kembar', tidur=jn==='tidur';
    kg(panel(tidur?"M31-12C42-17 60-17 73-13L78-6L74 4C62 10 42 11 34 7C28 2 28-7 31-12Z":"M27-10C34-18 52-20 66-20L82-14L87-3L80 8C62 13 42 13 32 8C26 3 24-5 27-10Z",kembar?14:11.5,'',2.2),'aluGelap');
    // tutup kopling (kanan) dan tutup magnet (kiri), masing-masing dua lapis
    for (const s of [1,-1]) { const zb=(kembar?14.6:12)*s, a=[s>0?62:66,-1.5], b=[s>0?44:45,1]; kg(gabung([sil(...a,zb,9.4,10.6,3.2),sil(...b,zb-s*.6,7,8,2.4)]),'aluGelap'); kg(gabung([sil(...a,zb+s*1.9,7.6,8.8,1.6),sil(...b,zb+s*1,4.4,5.4,1.4)]),'alu'); kg(gabung(Array.from({length:7},(_,i)=>sil(a[0]+Math.cos(i*Math.PI*2/7)*9.4,a[1]+Math.sin(i*Math.PI*2/7)*9.4,zb+s*1.6,.75,.75,.9,6))),'krom'); }
    // silinder: badan, sirip, dan kepala
    const [a,b]=tidur?[[71,-6],[98,-9]]:jn==='miring'?[[70,-14],[82,-42]]:dua?[[70,-16],[77,-43]]:kembar?[[72,-16],[86,-44]]:[[70,-16],[78,-47]], lw=kembar?25:17, dl=kembar?15:16, arah=new THREE.Vector3(b[0]-a[0],-(b[1]-a[1]),0).normalize(), Q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),arah), di=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t], kotak=(t,x,y,z)=>{ const g=new THREE.BoxGeometry(x*C,y*C,z*C); g.applyQuaternion(Q); const p=di(t); return g.translate(p[0]*C,-p[1]*C,0); };
    if (kembar) { kg(kotak(.34,dl-1,18,lw-1),'aluGelap'); kg(gabung([kotak(.1,dl+1,1.6,lw+1),kotak(.62,dl+1.4,1.6,lw+1.4)]),'alu'); }
    else { kg(batang([...a,0],[...di(.8),0],6.4,6.4,r(22)),'aluGelap'); kg(gabung(Array.from({length:dua?9:11},(_,i)=>kotak(.08+i/(dua?8:10)*(dua?.62:.56),dl,dua?.8:.7,lw))),'alu'); }
    if (dua) { kg(gabung(Array.from({length:6},(_,i)=>new THREE.BoxGeometry(1*C,8*C,16*C).translate((i-2.5)*2.7*C,0,0).applyQuaternion(Q).translate(di(.9)[0]*C,-di(.9)[1]*C,0))),'alu'); kg(kotak(.84,16.4,1.6,16.4),'aluGelap'); const p=di(1.02); kg(batang([...di(.96),0],[p[0]+1,p[1]-2,0],1.1,.8,8),'besi'); }
    else { kg(kotak(.76,dl-1,6.4,lw-1.4),'aluGelap'); kg(kotak(.94,dl-3,5.4,lw-2.6),kembar?'plastik':'aluGelap'); kg(gabung([1,-1].map(s=>{const p=di(.92);return sil(p[0],p[1],s*(lw/2-.6),4,4.6,1.4,20)})),'alu'); }
    // pemasok bahan bakar dan boks udara di belakang silinder
    if (tidur) { kg(batang([82,-13,0],[74,-21,0],2.4,2.8,14),'aluGelap'); kg(batang([88,3,8],[88,3,13],2.2,2.2,12),'aluGelap'); }
    else { const p=di(.6); kg(batang([p[0]-7,p[1]-1,0],[p[0]-19,p[1]-3,0],3.2,3.8,r(18)),'karet'); kg(sil(p[0]-15,p[1]+1.6,.01,3,3,9,18),'alu'); kg(new THREE.BoxGeometry(5*C,6*C,7*C).translate((p[0]-14.6)*C,-(p[1]+5)*C,0),'aluGelap'); }
    kg(gabung([batang([56,8,13],[70,9.6,15.6],.8,.8,8),batang([70,9.6,15.6],[70,9.6,19.4],1,1,8)]),'krom');              // pedal
    kg(panel("M30-13L44-14L46 5L33 7Z",2,'',.8),'plastik').position.z+=-11.4*C;                                         // tutup gir depan
    if (dua) kg(pipa([[60,-18,-9],[52,-30,-10],[44,-34,-9]],.6,r(16),6),'karet');
  }

  // ---------- knalpot: mengembalikan ujung untuk semburan ----------
  function knalpot(kx, jn, lv, g) {
    const {C,batang,panel}=Motor3D.alat, rp=Matik3D.alat.rapat, lh=lv>3?'leher':lv>1?'krom':'besi', tb=lv>3?'titan':lv>1?'krom':'aluGelap', lepas=lv>1&&g.silenser==='lepas', step=g.leher==='step'&&lv>1;
    const silinder=(a,b,r1)=>{ const T=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]; kx(pipaR([[...T(0),r1*.5],[...T(.1),r1*.96],[...T(.5),r1],[...T(.9),r1*.98],[...T(1),r1*.7]],26,22),tb); for (const t of [.14,.86]) kx(batang(T(t-.012),T(t+.012),r1*1.05,r1*1.05,rp(22)),lv>1?'besi':'alu'); kx(batang(T(.99),T(1.05),r1*.44,r1*.4,rp(16)),'karet'); return T(1.05); };
    if (jn==='chamber'||jn==='chamber2') { const besar=step?1.14:1, mat=lv>1?'alu':'besi', satu=(z,dy,naik,kiri)=>{ const s=kiri?-1:1;
        kx(pipaR([[80,-32,s*3,2.2],[92,-26,s*6,2.4],[96,-10,s*8,3],[86,6+dy,s*(z-2),4.6*besar],[70,10+dy,s*z,6.8*besar],[52,9.6+dy,s*z,7.4*besar],[34,6+dy-naik*.2,s*z,5.6*besar],[18,1+dy-naik*.45,s*z,3],[6,-3+dy-naik*.7,s*z,1.7]],64,20),lv>3?'titan':mat);
        const a=[8,-2+dy-naik*.68,s*z], b=[lepas?-14:-32,-10+dy-naik*1.15,s*(z+.6)]; return silinder(a,b,lepas?3.4:2.9); };
      if (jn==='chamber') return satu(13,0,6); satu(13.4,2,4); return satu(14.6,-13,22); }
    if (jn==='tinggi') { kx(pipaR([[84,-44,2,2],[97,-38,7,2.1],[92,-26,12,2.1],[70,-26,14,2.2],[44,-32,13.4,2.3],[24,-38,12.6,2.4]],48,12),lh); return silinder([26,-37,12.6],[lepas?-10:-24,-54,13.4],lepas?5:5.6); }
    if (jn==='panjang') { kx(pipaR([[99,-4,0,2],[100,7,3,2],[88,12,7,2.1],[50,12.4,10,2.1],[22,10,12.6,2.2]],48,12),lh); const u=silinder([24,10,12.6],[lepas?-14:lv>1?-26:-36,lv>1?-5:-1,13.4],lv>1?4.2:5); if (lv<2) kx(panel("M-20-1L12 5.4L11 9L-20 4Z",.6,'',.4),'alu').position.z+=17.4*C; return u; }
    if (jn==='naik') { kx(pipaR([[88,-40,2,2],[99,-30,5,2],[97,-6,7,2.1],[80,10,8,2.2],[46,11,11,2.3],[22,6,13,2.4]],54,12),lh); return silinder([24,6.4,13],[lepas?-8:-24,-15,14.6],lepas?5:lv>1?4.8:5.6); }
    if (jn==='ganda') { for (const s of [-1,1]) kx(pipaR([[92,-40,s*5,2],[103,-28,s*6,2],[98,-6,s*6,2.1],[84,10,s*4,2.4]],36,10),lh); kx(pipaR([[86,10,0,4.4],[66,12.4,4,5.6],[42,10,10,4.2],[26,4,13.4,3.2]],34,16),lh); silinder([28,3,14],[lepas?-2:-18,-13,17],lepas?4.6:5.4); return silinder([30,-6,13.6],[lepas?0:-16,-23,16.6],lepas?4.6:5.4); }
    kx(pipaR([[88,-42,2,2],[100,-30,5,2],[97,-6,6,2.1],[82,10,6,2.3],[56,12,8,3.6],[36,8,12,3.2],[24,2,14,2.8]],54,12),lh); const u=silinder([26,2.6,14],[lepas?-4:-18,-16,16.4],lepas?5:6.4); if (lv<2) kx(panel("M-14-15L18-3L16 3L-14-7Z",.7,'',.5),'plastik').position.z+=21.6*C; return u;
  }

  // ---------- perakit ----------
  function buat(g, opsi={}) {
    const {C,V,pipa,batang,gabung,panel,bahan,cat,roda,pengendara,teksturBodi,teksturPelat,semburan,jadiHantu,racik,remBelakang,garpuModif,adaTabung,tabungShock,spionBulat,isiKolong}=Motor3D.alat, {badanX,tamengY,petak,petakSisi,visor,depanX,rapat}=Matik3D.alat;
    const id=MODEL[g.jenis]?g.jenis:'cempreng', M=MODEL[id], K=RANGKA[id], WB=M.wb, r=jariRoda(id), rd=id==='lumpur'?34:r, bebek=M.kelas==='bebek', ayam=M.kelas==='ayam', trail=M.kelas==='trail', xx=copot(g), lepas=xx.apa, lv=g.knalpot||0, cp=g.ceper==='ya'?5:0, cacing=g.ban==='cacing', kk={mount:0,tinggi:0,keras:5,...g.kaki}, mt=kk.mount, LP=WB+mt, miring=kk.tinggi/LP, buang=[];
    const luar=new THREE.Group(), poros=new THREE.Group(), engsel=new THREE.Group(), badan=new THREE.Group(); luar.add(poros); poros.position.y=r*C; poros.add(engsel); engsel.position.set(LP*C,(rd-r)*C,0); engsel.rotation.z=-miring; engsel.add(badan); badan.position.set(-WB*C,(-cp-(rd-r))*C,0);
    const cs=Math.cos(miring), sn=Math.sin(miring), dx=-LP, dy=-(rd-r), A=[WB+dx*cs-dy*sn, -(dx*sn+dy*cs)-cp-(rd-r)], PV=[40-mt,-3], kep=K.kep, fy=r-rd-cp;
    // sub-grup rig dengan poros di engsel aslinya. y di sini ke atas
    const grup={}, rig={}, wadah=(n,x,y)=>{ const a=new THREE.Group(), b=new THREE.Group(); a.name=n; a.position.set(x*C,y*C,0); b.position.set(-x*C,-y*C,0); a.add(b); badan.add(a); grup[n]=b; rig[n]=a; };
    const jokD=M.bagian.find(b=>b.ke==='seat').D.i[0], mono=M.shock==='mono', sbB=mono?[(A[0]+PV[0])/2+5,(A[1]+PV[1])/2-5]:[A[0]+2,A[1]-4], sbA=mono?[36,trail?-44:-35]:[bebek?13:12,bebek?-37:-42];
    wadah('bodyShell',0,0); wadah('frontMask',kep[0],-kep[1]); wadah('deckOrSpine',40,3); wadah('seat',jokD[0],jokD[1]); wadah('frontFork',kep[0],-kep[1]); wadah('rearShock',sbA[0],-sbA[1]); wadah('swingarmOrCvtCase',PV[0],-PV[1]); wadah('exhaust',88-mt,34); wadah('kemudi',kep[0],-kep[1]); wadah('mesin',50-mt,-2); wadah('buntut',K.lb[0],-K.lb[1]);
    const peta=teksturBodi(g,[]), bodi=cat('#ffffff',{map:peta}), polos=cat(g.cat), polos2=cat(g.cat,{side:THREE.DoubleSide,envMapIntensity:.42}), aks=cat(g.aksen), garpu=new THREE.MeshPhysicalMaterial({color:warnaGarpu(g)||'#5c6067',metalness:.45,roughness:.3,clearcoat:.8}), pegas=g.warnaShock==='krom'?bahan('krom'):new THREE.MeshPhysicalMaterial({color:warnaShock(g),metalness:0,roughness:.5,clearcoat:.25,emissive:warnaShock(g),emissiveIntensity:.18}), kulitJok=new THREE.MeshStandardMaterial({color:g.jok,roughness:.78}); buang.push(peta,bodi,polos,polos2,aks,garpu,kulitJok);
    const X=racik(g,buang), MT={bodi,cat:polos,aks,jok:kulitJok}, rk=X.pakai('warnaRangka',lepas?aks:'besi'), pas=(geo,mat,ke)=>{ const o=new THREE.Mesh(geo,typeof mat==='string'?MT[mat]||bahan(mat):mat); o.castShadow=o.receiveShadow=true; grup[ke].add(o); return o; };

    // roda: lebar profil boleh berubah, hub dan garis tengah ban tetap
    const [bt,tw]=M.ban, jb=trail?'trail':cacing?'halus':'jalan', bl=X.belakang(r,cacing?4.2:bt,cacing?4.4:tw,jb), dp=X.depan(rd,(cacing?4.2:bt)*.92,!M.tromolDepan,cacing?4:Math.min(tw,bt*1.12),jb); bl.name='rearWheel'; dp.name='frontWheel'; poros.add(bl,dp); dp.position.set(LP*C,(rd-r)*C,0); Object.assign(rig,{frontWheel:dp,rearWheel:bl});
    if (M.cakram2) dp.add(...dp.children.filter(o=>o.material===bahan('cakram')).map(o=>{ const q=o.clone(); q.position.z=-10.4*C; return q; }));

    // garpu depan: teleskopik biasa, atau terbalik (tabung besar di atas)
    const pt=t=>[WB+(kep[0]-WB)*t,fy+(kep[1]-fy)*t], zg=trail?9.4:M.cakram2?10:8.4, wg=warnaGarpu(g)?garpu:null, bagi=M.usd?.36:trail?.5:.44;
    for (const s of [-1,1]) { const z=s*zg; if (garpuModif(pas,g,pt,z,wg,1.04)) continue; if (M.usd) { pas(batang([...pt(0),z],[...pt(.1),z],3.4,2.4,rapat(16)),'aluGelap','frontFork'); pas(batang([...pt(.08),z],[...pt(bagi),z],1.8,1.8,rapat(14)),'krom','frontFork'); pas(batang([...pt(bagi),z],[...pt(1.06),z],2.9,2.9,rapat(18)),wg||'emas','frontFork'); } else { pas(batang([...pt(0),z],[...pt(bagi),z],2.6,3,rapat(18)),wg||'aluGelap','frontFork'); pas(batang([...pt(bagi),z],[...pt(1.04),z],1.8,1.8,rapat(14)),'krom','frontFork'); if (trail) pas(batang([...pt(bagi-.02),z],[...pt(bagi+.14),z],2.9,2.4,rapat(14)),'karet','frontFork'); } }
    for (const t of [.84,1.02]) { const p=pt(t); pas(new THREE.BoxGeometry(6.4*C,2.6*C,(zg*2+5.6)*C).translate(p[0]*C,-p[1]*C,0),'aluGelap','frontFork'); }
    pas(batang([kep[0]+2,kep[1]-7,0],[kep[0]-1.5,kep[1]+8,0],3.2,3.2,rapat(18)),rk,'frontFork'); pas(batang([WB,fy,-zg-2],[WB,fy,zg+2],1.4),'krom','frontFork');
    if (!M.tromolDepan) for (const s of M.cakram2?[1,-1]:[1]) pas(panel(`M${WB-15} ${fy-15}L${WB-7} ${fy-18}L${WB-4} ${fy-9}L${WB-12} ${fy-6}Z`,2.3,'',.8),X.kaliper,'frontFork').position.z=s*6*C;
    const lengkung=(q,lebar,mulai,panjang,turun=4)=>{ const L=[], n=rapat(8), f=(u,t,w)=>new THREE.Vector2((q-t-Math.abs(u)**2.4*turun)*C,u*w*C); for (let i=0;i<=n;i++) L.push(f(i/n*2-1,0,lebar)); for (let i=n;i>=0;i--) L.push(f(i/n*2-1,1.2,lebar-.7)); return new THREE.LatheGeometry(L,rapat(28),0,panjang).rotateX(Math.PI/2).rotateZ(mulai); }, hitam2=bahan('plastik2');
    if (!trail&&!xx.spatborD) { pas(lengkung(rd+3.4,Math.max(6,bt*.72+2.6),bebek?2.36:2.3,bebek?2.02:1.62,bebek?3.4:4.4),g.bodi==='lepas'?hitam2:polos2,'frontFork').position.set(WB*C,-fy*C,0); for (const s of [-1,1]) pas(batang([WB,fy,s*zg],[WB-8,fy-rd-.6,s*(bt*.6+1.6)],.9),'besi','frontFork'); }

    // lengan ayun, rantai, dan spatbor dalam
    const lengan=M.kelas==='delta'?'alu':'besi', zl=Math.max(8,tw*.5+3.4);
    for (const s of [-1,1]) { if (M.kelas==='delta') pas(pipa([[A[0]-3,A[1],s*zl],[A[0]+8,A[1]-1,s*zl],[(A[0]+PV[0])/2,(A[1]+PV[1])/2-2.4,s*(zl-.6)],[PV[0],PV[1],s*7]],2.7,rapat(16),rapat(10)),lengan,'swingarmOrCvtCase'); else pas(batang([...A,s*zl],[...PV,s*7],2.1,2.6,rapat(12)),lengan,'swingarmOrCvtCase'); pas(panel(`M${A[0]-6} ${A[1]-3}L${A[0]+7} ${A[1]-3.4}L${A[0]+7} ${A[1]+3.4}L${A[0]-6} ${A[1]+3}Z`,.7,'',.4),'aluGelap','swingarmOrCvtCase').position.z=s*(zl+1.4)*C; }
    if (mono) pas(batang([sbB[0],sbB[1]+3,-7.4],[sbB[0],sbB[1]+3,7.4],2.4,2.4,rapat(12)),lengan,'swingarmOrCvtCase');
    const zr=-zl-.2; pas(gabung([batang([A[0]+2,A[1]-6,zr],[PV[0]+4,-8,zr],.75),batang([A[0]+2,A[1]+6,zr],[PV[0]+4,4,zr],.75)]),'emas','swingarmOrCvtCase'); pas(new THREE.CylinderGeometry(7.2*C,7.2*C,.7*C,rapat(30)).rotateX(Math.PI/2).translate(A[0]*C,-A[1]*C,zr*C),'emas','swingarmOrCvtCase'); if (bebek) pas(panel(`M${A[0]+2} ${A[1]-9}L${PV[0]+4} -11L${PV[0]+4} -5L${A[0]+4} ${A[1]-4}Z`,1.2,'',.8),'plastik','swingarmOrCvtCase').position.z=(zr-.8)*C;
    pas(batang([...A,-zl-2.6],[...A,zl+2.6],1.4),'krom','swingarmOrCvtCase'); pas(batang([...PV,-9.4],[...PV,9.4],2),'krom','swingarmOrCvtCase');
    remBelakang(pas,'swingarmOrCvtCase',A,X);
    if (!xx.spatborB) { const o=pas(lengkung(r+4,Math.max(5,tw*.5+1.4),bebek||M.kelas==='cradle'?2.72:2.3,bebek||M.kelas==='cradle'?2.1:1.2,3),hitam2,'swingarmOrCvtCase'); o.position.set(A[0]*C,-A[1]*C+.008,0); }

    // sokbreker: bawah di lengan ayun, atas di rangka, jadi sudutnya berubah saat ceper, buntut naik, atau mounting dipanjangkan
    for (const z of mono?[0]:[-11.4,11.4]) { const a=sbB, b=sbA, T=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,z], N=rapat(90), q0=mono?4:3.3, L=[]; pas(batang(T(0),T(1),1.2),'krom','rearShock'); pas(batang(T(0),T(.42),2),'besi','rearShock'); if (M.tutupShock) pas(batang(T(.5),T(.94),4.2,4.2,rapat(18)),'krom','rearShock'); for (let i=0;i<=N;i++) { const q=i/N*Math.PI*2*7, p=T(.1+i/N*.8); L.push([p[0]+Math.cos(q)*q0,p[1],z+Math.sin(q)*q0]); } pas(pipa(L,.62+kk.keras*.05,rapat(140),6),pegas,'rearShock'); for (const t of [.07,.93]) pas(batang(T(t-.02),T(t+.02),q0+1,q0+1,rapat(16)),'alu','rearShock'); if (adaTabung(g)) tabungShock(pas,T,X,mono?7.6:-7); }

    // rangka
    const R=(a,b,t,z=0)=>pas(z?gabung([batang([...a,-z],[...b,-z],t),batang([...a,z],[...b,z],t)]):batang([...a,0],[...b,0],t),rk,'deckOrSpine');
    if (bebek||ayam) { R(kep,[80,-26],3); R([80,-26],[46,-16],3); R([62,-22],[34,-32],1.6,7); R([34,-32],[-26,ayam?-52:-43],1.5,7); R([40,-4],[18,-36],1.5,7); R([46,-16],[40,-1],2,7.6); }
    else if (M.kelas==='delta') { const tepi=(z)=>pas(panel(`M${kep[0]-1} ${kep[1]-4}L${kep[0]-3} ${kep[1]+8}L78-36L50-28L46-2L36-1L38-36L64-47Z`,1.7,'',1),rk!=='besi'?rk:id==='sangar_250_2t'?'alu':'aluGelap','deckOrSpine').position.z=z*C; tepi(11.6); tepi(-11.6); R([42,-34],[-28,K.lb[1]+6],1.5,6.6); R([38,-14],[4,-47],1.4,6.6); }
    else { R(kep,[60,-46],2.8); R([60,-46],[34,-38],2,8); R([34,-38],[38,-2],2,9); R(kep,[90,-16],2,trail?0:5); R([90,-16],[80,9],1.8,6); R([80,9],[40,8],1.6,8); R([40,-42],[-30,K.lb[1]+4],1.6,7); R([38,-14],[6,-45],1.4,7); }
    // mesin dan knalpot mundur bersama roda belakang saat mounting dipanjangkan
    const geser=(n)=>(geo,mat)=>{ const o=pas(geo,mat,n); o.position.x=-mt*C; return o; };
    const gm=geser('mesin'), gx=geser('exhaust'); mesin((q,m)=>gm(q,X.mesin(m)),M.mesin); const kx=(q,m)=>gx(q,X.knalpot(m)), u0=knalpot(kx,M.knalpot,lv,g), ujung=[u0[0]-mt,u0[1],u0[2]];
    if (mt>0) for (const s of [-1,1]) { const z=s*9; pas(batang([80,-16,z],[72-mt,-13,z],1.9,1.9,rapat(12)),'krom','deckOrSpine'); pas(batang([48,-20,z],[46-mt,-12,z],1.7,1.7,rapat(12)),'krom','deckOrSpine'); for (const e of [[80,-16],[72-mt,-13]]) pas(new THREE.CylinderGeometry(2.6*C,2.6*C,2.4*C,14).rotateX(Math.PI/2).translate(e[0]*C,-e[1]*C,z*C),'aluGelap','deckOrSpine'); }

    // bodi, panel hias, dan pelat samping
    const utama=bebek||ayam, kat=(b,i)=>{ const L=b.D.i, x0=b.tegak?0:Math.min(...L.map(q=>q[0])); return b.ke==='frontMask'?'depan':b.ke==='kemudi'?'batok':b.ke==='frontFork'?'spatborD':b.ke==='deckOrSpine'?'dek':b.ke==='seat'?(b.m==='plastik'||(!utama&&L[0][0]<10)?'belakang':''):!utama&&i===0?'':x0<-10?'belakang':utama&&i===0?'belakang':'dek'; };
    const ada=M.bagian.map((b,i)=>!xx[kat(b,i)]); if (xx.belakang) isiKolong(pas,'deckOrSpine',-(M.bagian.find(b=>b.ke==='seat').D.i[2][1])); M.bagian.forEach((b,i)=>{ if (ada[i]) pas((b.tegak?tamengY:badanX)(b.D),b.m,b.ke); });
    for (const [i,m,p] of M.hias||[]) if (ada[i]) pas(petakSisi(M.bagian[i].D,!!M.bagian[i].tegak,p),m,M.bagian[i].ke);
    for (const [d,z,t,m] of M.pelat||[]) if (!xx[Math.max(...d.match(/[ML]?-?[\d.]+(?=-)/g).map(q=>+q.replace(/[ML]/,'')))>60?'depan':'belakang']) for (const s of [-1,1]) pas(panel(d,t,'',1),m,'bodyShell').position.z=s*z*C;
    if (['delta','cradle','trail'].includes(M.kelas)) { const T0=M.bagian[0].D.i, m=T0[Math.floor(T0.length/2)]; pas(new THREE.CylinderGeometry(3*C,3.4*C,1.4*C,rapat(22)).rotateZ(-.08).translate((m[0]-1)*C,(m[2]+.5)*C,0),'aluGelap','bodyShell'); }
    if (M.radiator&&!M.bagian.some(b=>b.D.nf===2.4)) { const G=new THREE.Group(); G.position.set(94*C,20*C,0); G.rotation.z=.24; grup.deckOrSpine.add(G); const q=(geo,m)=>{ const o=new THREE.Mesh(geo,bahan(m)); o.castShadow=true; G.add(o); }; q(new THREE.BoxGeometry(3*C,18*C,16*C),'kisi'); q(gabung(Array.from({length:10},(_,i)=>new THREE.BoxGeometry(3.4*C,.3*C,15*C).translate(0,(i-4.5)*1.7*C,0))),'alu'); q(gabung([-1,1].map(s=>new THREE.BoxGeometry(4*C,18.6*C,1.6*C).translate(0,0,s*8.4*C))),'aluGelap'); }
    if (M.behel&&!xx.behel) { const y=K.lb[1]; pas(pipa([[10,y+3,10],[2,y-1,13],[-14,y-4,13.4],[-30,y-5.6,11],[-38,y-6,5],[-39.4,y-6,0],[-38,y-6,-5],[-30,y-5.6,-11],[-14,y-4,-13.4],[2,y-1,-13],[10,y+3,-10]],1.05,rapat(56),8),'krom','seat'); }

    // lampu, kaca, sein
    const lampu=new THREE.Vector3(), LD=M.lampu&&M.bagian[M.lampu.di], hidup=M.lampu&&ada[M.lampu.di];
    if (M.bulat) { const [x,y,q]=M.bulat; pas(new THREE.SphereGeometry(q*1.08*C,rapat(28),rapat(18)).scale(.95,1,1).translate((x-1)*C,-y*C,0),id==='asap'?'krom':polos,'frontMask'); const b=new THREE.SphereGeometry(q*.98*C,rapat(36),rapat(18),0,Math.PI*2,0,Math.PI/2), pp=b.attributes.position, uu=b.attributes.uv; for (let i=0;i<pp.count;i++) uu.setXY(i,.5+pp.getX(i)/(q*.98*C)*.5,.5-pp.getZ(i)/(q*.98*C)*.5); b.rotateZ(-Math.PI/2).rotateX(Math.PI/2).scale(.3,1,1).translate((x+6.2)*C,-y*C,0); pas(b,'lampuBulat','frontMask'); pas(new THREE.TorusGeometry(q*C,1*C,rapat(9),rapat(32)).rotateY(Math.PI/2).translate((x+5.5)*C,-y*C,0),'krom','frontMask'); lampu.copy(V(x+9,y)); }
    else if (hidup) { const D=LD.D, p=M.lampu.p; pas(petak(D,p,1,.45),'lensa',LD.ke); pas(petak(D,p,1,.85,M.lampu.led),'led',LD.ke); const [z,a,b]=p[1]; lampu.set(depanX(D,(a+b)/2,z)*C,(a+b)/2*C,0); }
    else { pas(new THREE.SphereGeometry(6.4*C,rapat(22),rapat(14)).scale(.6,1,1.1).translate((kep[0]+8)*C,-kep[1]*C,0),'lensa','kemudi'); pas(new THREE.SphereGeometry(4.6*C,rapat(18),rapat(12)).scale(.6,.9,1.2).translate((kep[0]+10)*C,-kep[1]*C,0),'led','kemudi'); lampu.copy(V(kep[0]+12,kep[1])); }
    if (M.kaca&&!xx.kaca) pas(visor(M.kaca),'kaca','frontMask');
    if (M.sein&&ada[M.sein.di]) pas(petak(M.bagian[M.sein.di].D,M.sein.p,1,.5),'sein','frontMask'); else for (const s of [-1,1]) { const x=kep[0]+4, y=kep[1]+4; pas(batang([x,y,s*7],[x,y,s*13],.7),'plastik','kemudi'); pas(new THREE.SphereGeometry(2.6*C,rapat(14),rapat(10)).scale(1.3,.8,1.1).translate((x+1)*C,-y*C,s*14.6*C),'sein','kemudi'); }

    // kemudi: setang, tuas, spion, spidometer, kabel
    let st=K.st; const jepit_=g.setang==='jepit'||M.jepitan; if (g.setang==='jepit'&&!M.jepitan) st=[st[0]+4,st[1]+8]; const tengah=jepit_?0:4;
    if (M.jepitan) for (const s of [-1,1]) { pas(batang([kep[0]-2,st[1]+1,s*zg],[st[0]+1,st[1],s*20],1.6,1.4,rapat(12)),'aluGelap','kemudi'); pas(batang([st[0]+1,st[1],s*18],[st[0]-3,st[1]+1.2,s*35],1.2,1.2,rapat(12)),'besi','kemudi'); }
    else { pas(pipa([[st[0]-3,st[1]+1,-34],[st[0]+2,st[1],-22],[kep[0]-3,st[1]+tengah,-7],[kep[0]-3,st[1]+tengah,7],[st[0]+2,st[1],22],[st[0]-3,st[1]+1,34]],1.25,rapat(40),rapat(9)),'besi','kemudi'); pas(batang([kep[0]-1,kep[1]-3,0],[kep[0]-3,st[1]+3,0],2),'besi','kemudi'); if (trail) pas(batang([kep[0]-1,st[1]-1,-11],[kep[0]-1,st[1]-1,11],2,2,rapat(12)),aks,'kemudi'); }
    for (const s of [-1,1]) { pas(batang([st[0],st[1]+.4,s*24],[st[0]-3.4,st[1]+1.1,s*36],2,2.1,rapat(16)),X.grip,'kemudi'); pas(pipa([[st[0]+3,st[1]+1,s*20],[st[0]+6,st[1]+2,s*26],[st[0]+2,st[1]+3,s*36]],.6,rapat(16),6),X.handel,'kemudi'); pas(new THREE.BoxGeometry(4*C,4*C,5*C).translate((st[0]+2)*C,-st[1]*C,s*20*C),'plastik','kemudi');
      if (spion(g)==='standar') { const f=M.kaca&&M.bagian.some(b=>b.D.nf===2.4||b.D.nf===2.5||b.D.nf===3), x=f?M.kaca[0][1]-6:st[0]+3, y=f?-(M.kaca[0][0]+13):st[1]-19, z=f?25:32; pas(pipa(f?[[x+2,-(M.kaca[0][0]-1),s*10],[x+3,y+6,s*17],[x+1,y+2,s*21]]:[[st[0]+2,st[1],s*19],[st[0]+4,st[1]-9,s*24],[st[0]+3,st[1]-15,s*30]],.6,rapat(14),7),'besi','kemudi'); pas(new THREE.SphereGeometry(5.4*C,rapat(20),rapat(14)).scale(.42,.7,1.25).translate(x*C,-y*C,s*z*C),'plastik','kemudi'); pas(new THREE.CircleGeometry(4.6*C,rapat(24)).scale(1.3,.7,1).rotateY(-Math.PI/2).translate((x-2.45)*C,-y*C,s*z*C),'cermin','kemudi'); }
      pas(batang([K.kk[0],K.kk[1],s*9],[K.kk[0],K.kk[1],s*21],1.3,1.3,rapat(12)),'karet','deckOrSpine'); if (!bebek) pas(panel(`M${K.kk[0]-4} ${K.kk[1]+3}L${K.kk[0]+4} ${K.kk[1]+3}L${K.kk[0]+10} ${K.kk[1]-14}L${K.kk[0]+2} ${K.kk[1]-14}Z`,.6,'',.4),'aluGelap','deckOrSpine').position.z=s*10.6*C; if (!trail) { pas(batang([20,K.kk[1]-8,s*8.6],[8,-12,s*13],1,.9,8),'aluGelap','deckOrSpine'); pas(batang([8,-12,s*12],[8,-12,s*20],1.1,1.1,rapat(10)),'karet','deckOrSpine'); } }
    if (spion(g)==='bulat') spionBulat(pas,st,34,'kemudi');
    for (const s of M.jam===2?[-1,1]:[0]) { const G=new THREE.Group(), x=M.kaca?kep[0]-1:st[0]+(bebek||ayam?6:12), y=M.kaca?-kep[1]+16:-st[1]+(bebek||ayam?3:4); G.position.set(x*C,y*C,s*6*C); G.rotation.z=.75; grup.kemudi.add(G); const b=M.jam===2?4.8:8, q=(t,a,c,yy,m)=>{ const o=new THREE.Mesh(new THREE.CylinderGeometry(1,1,t*C,rapat(28)).scale(a*C,1,c*C).translate(0,yy*C,0),bahan(m)); o.castShadow=true; G.add(o); }; q(M.jam===2?5:2.6,M.jam===2?4.8:4.4,b,0,'plastik'); q(.3,M.jam===2?4:3.5,b*.85,M.jam===2?2.6:1.4,'layar'); }
    pas(pipa([[st[0]+3,st[1]+2,21],[kep[0]+6,st[1]+9,13],[kep[0]+5,kep[1]+8,10.6],[pt(.4)[0]-3,pt(.4)[1],zg+2],[WB-10,fy-14,8.5]],.42,rapat(36),5),'karet','kemudi'); pas(pipa([[st[0]+3,st[1]+2,-21],[kep[0]+4,st[1]+9,-13],[kep[0],kep[1]+8,-8],[74,-26,-9]],.42,rapat(36),5),'karet','kemudi');

    // buntut
    const lb=K.lb, [ye,we,he]=M.ekor, xe=Math.min(...M.bagian.filter(b=>b.ke==='bodyShell'&&!b.tegak&&b.m!=='plastik').map(b=>b.D.i[b.D.i.length-1][0]).concat(id==='asap'?-35:99)); pas(new THREE.SphereGeometry(1,rapat(26),rapat(14)).scale(4.6*C,he*C,we*C).translate((xx.belakang?lb[0]+1:xe+(trail?8:2.6))*C,(xx.belakang?-lb[1]+1:ye)*C,0),'merah','buntut');
    if (xx.belakang) pas(batang([-26,lb[1]+5,0],[lb[0]+3,lb[1]+3,0],1.5),rk,'buntut');
    if (!xx.pelat) { pas(batang([lb[0]+9,lb[1]+4,0],[lb[0]-5,lb[1]+26,0],1.5),'plastik','buntut'); pas(new THREE.BoxGeometry(1.4*C,20*C,10*C).rotateZ(-.4).translate((lb[0]+2)*C,-(lb[1]+14)*C,0),'plastik','buntut');
    { const t=teksturPelat(g.plat), o=pas(new THREE.PlaneGeometry(24*C,9*C),new THREE.MeshStandardMaterial({map:t,roughness:.5,side:THREE.DoubleSide}),'buntut'); buang.push(t); o.rotation.y=-Math.PI/2; o.position.set((lb[0]-6)*C,-(lb[1]+18)*C,0); }
    for (const s of [-1,1]) { pas(batang([lb[0]+5,lb[1]+6,s*4],[lb[0]+2,lb[1]+7,s*13],.7),'plastik','buntut'); pas(new THREE.SphereGeometry(2.5*C,rapat(12),rapat(9)).scale(1.5,.65,1).translate((lb[0]+1)*C,-(lb[1]+7)*C,s*14*C),'sein','buntut'); } }
    pas(batang([44,6,-9],[30,r-10,-17],1,1,8),'besi','deckOrSpine');

    if (g.neon&&g.neon!=='mati') { const n=new THREE.Mesh(new THREE.PlaneGeometry(2.1,1.3),new THREE.MeshBasicMaterial({color:g.neon,map:Motor3D.glow(),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false})); n.rotation.x=-Math.PI/2; n.position.set(LP/2*C,.012,0); luar.add(n); grup.deckOrSpine.add(new THREE.Mesh(gabung([-1,1].map(s=>batang([44,14,s*7],[84,14,s*7],.7))),new THREE.MeshBasicMaterial({color:g.neon}))); }
    for (const n in rig) Motor3D.alat.ringkas(rig[n]);
    let org=null; if (opsi.orang) { org=pengendara(g,K,st,M.kaki); org.name='rider'; badan.add(org); }
    const api=semburan(ujung); badan.add(api); if (opsi.hantu) jadiHantu(luar);
    Object.assign(luar.userData,{depan:dp,belakang:bl,poros,badan,orang:org,api,lampu,r:r*C,rd:rd*C,wb:LP*C,buang,rig,siluet:M.kelas,label:M.label,mata:org?org.userData.kepala.position.clone():null});
    return luar;
  }
  return {buat, MODEL, mesin, knalpot, label:id=>MODEL[id]?MODEL[id].label:'', bisa:id=>!!MODEL[id]};
})();
