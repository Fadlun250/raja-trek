// Gambar motor dan pengendara. 100 satuan = 1 meter, titik (0,0) = as roda belakang, y ke atas negatif.
// Bentuknya mengikuti proporsi umum tiap kelas motor, bukan meniru satu merek.
const jariRoda = j => ({gembul:26, lincah:26, klasik:24.5, bongsor:25, lumpur:31, tajam_160:26.5, gahar_160:26, gesit_125:26.5, raja_250:29, sangar_250_2t:29}[j] || 28.5);
const MATIC = ['gembul','bongsor','lincah','klasik','gesit_125','tajam_160','gahar_160'], DUATAK = ['asap','ngebul','sangar_250_2t'], TIDUR = ['cempreng','sepuh'];
const RANGKA = {
  lincah:  {wb:127.5, kep:[103,-52], st:[89,-73], pg:[22,-60], kk:[71,-9], lb:[-39,-54]},
  klasik:  {wb:129, kep:[103,-50], st:[89,-75], pg:[24,-58], kk:[72,-9], lb:[-37,-45]},
  ngebul:  {wb:134, kep:[103,-58], st:[91,-69], pg:[15,-63], kk:[26,-13], lb:[-38,-62]},
  sepuh:   {wb:122, kep:[99,-56], st:[86,-74], pg:[25,-59], kk:[48,-4], lb:[-35,-45]}, // wb: jarak sumbu roda, kep: kepala setang, st: genggaman, pg: pinggul, kk: pijakan, lb: lampu belakang
  cempreng:{wb:123.5, kep:[100,-56], st:[88,-73], pg:[26,-60], kk:[48,-4], lb:[-34,-49]},
  jago:    {wb:128, kep:[101,-56], st:[90,-70], pg:[22,-60], kk:[36,-8], lb:[-36,-54]},
  gembul:  {wb:128, kep:[104,-52], st:[90,-74], pg:[24,-58], kk:[72,-9], lb:[-35,-47]},
  bongsor: {wb:145, kep:[111,-50], st:[92,-76], pg:[26,-60], kk:[82,-14], lb:[-40,-50]},
  asap:    {wb:126.5, kep:[101,-58], st:[88,-74], pg:[20,-62], kk:[38,-6], lb:[-33,-49]},
  lanang:  {wb:133.5, kep:[104,-58], st:[90,-75], pg:[18,-62], kk:[32,-10], lb:[-36,-60]},
  kilat:   {wb:135.5, kep:[104,-58], st:[93,-66], pg:[14,-64], kk:[24,-14], lb:[-38,-66]},
  lumpur:  {wb:136, kep:[105,-68], st:[88,-88], pg:[24,-70], kk:[42,-12], lb:[-38,-62]}
};
// lima motor baru memakai profil 2D hasil olahan profil sekelasnya; bentuk 3D-nya punya ukuran sendiri
Object.assign(RANGKA, {gesit_125:{wb:126, kep:[105,-53], st:[91,-76], pg:[18,-63], kk:[73,-9], lb:[-41,-55]}, tajam_160:{wb:135, kep:[107,-57], st:[99,-84], pg:[33,-62], kk:[82,-16], lb:[-14,-56]}, gahar_160:{wb:127.7, kep:[95.5,-66], st:[88,-83], pg:[31,-61], kk:[78,-8], lb:[-16,-55]}, raja_250:{wb:138, kep:[108,-60], st:[97,-67], pg:[18,-66], kk:[24,-15], lb:[-41,-69]}, sangar_250_2t:{wb:137.5, kep:[107,-60], st:[96,-66], pg:[16,-65], kk:[23,-15], lb:[-39,-66]}});
const J = d => new Path2D(d);
const BODI = { // cat: bagian berwarna, htm: plastik hitam, jok, lekuk: garis panel, samping: indeks cat yang hilang saat bodi dilepas
 lincah:{
  cat:["M55-41L60-25L49-8L37-10L25-24L-6-37L-41-53L-35-58L-4-50L28-44Z",
       "M96-63L109-57L119-43L111-26L99-6L88-3L94-22L93-45Z",
       "M86-70L95-79L109-75L115-65L108-57L95-59Z"], samping:[1],
  htm:["M92-46C95-30 92-14 86-7L54-6L50 2L92 3L104-10L94-6C97-18 98-34 95-48Z","M38-26L56-31L50-12L40-13Z"], jok:"M57-42C54-50 46-53 36-52L8-54L-4-60C-16-64-29-63-37-58L-4-49C18-44 40-42 57-42Z",
  lekuk:["M-32-52L6-38L30-33L57-34","M104-56L103-36L92-10"], lampu:"M103-55L117-43L106-40Z", sein:"M107-72L113-65L106-65Z"},
 klasik:{
  cat:["M56-40C63-24 57-7 42-5C27-4 20-15 5-19C-14-24-36-28-40-42C-38-49-31-51-22-50C6-49 34-46 56-40Z",
       "M96-64C108-61 115-51 113-37C111-21 104-9 94-3L86-3C92-18 94-34 93-48Z",
       "M86-70C88-80 104-82 109-73C111-64 107-58 100-57C91-57 86-62 86-70Z"], samping:[1],
  htm:["M92-46C95-30 92-14 86-7L54-6L50 2L92 3C98-1 102-6 104-10L94-6C97-18 98-34 95-48Z"], jok:"M58-40C58-50 50-54 38-53C22-52 10-53-4-55C-20-58-32-55-36-49C-12-48 26-44 58-40Z",
  lekuk:["M-34-41C-6-35 26-32 57-31","M108-50C108-34 102-19 92-7"], bulat:[109,-69,8], sein:"M111-51a3.4 3.4 0 1 0 .1 0Z"},
 ngebul:{
  cat:["M50-45C50-58 61-67 75-66C87-66 96-62 100-55L90-45C76-41 62-40 50-45Z",
       "M47-44C24-45 4-52-12-62L-42-66C-40-58-24-50-8-43C12-35 34-33 47-44Z",
       "M94-72C108-74 122-67 128-54L118-47L108-34L94-38L90-52Z",
       "M48 0L68 3L92-10L98-20L104-18L94 2L72 10L46 9Z"], samping:[2,3],
  htm:["M20-37L48-42L52-32L42-20L28-22Z"], jok:"M53-46C45-52 34-54 24-54L8-57L-4-65C-14-69-28-71-38-68L-12-60C6-51 28-45 53-46Z",
  lekuk:["M56-49C70-54 84-54 97-50","M-34-61C-10-53 14-44 42-41","M98-64L104-44"], lampu:"M114-63C121-61 125-57 126-52L114-53Z", kaca:"M92-71C92-80 88-85 84-87C98-88 112-78 120-65Z"},
 sepuh:{
  cat:["M60-38C40-40 8-41-33-46L-38-41C-28-32 2-24 30-21L62-19C75-21 83-28 87-36L81-42C75-35 68-34 60-38Z",
       "M94-61C103-58 107-50 106-40C104-24 98-8 86 4L70 3C78-8 80-20 80-30C86-40 91-50 92-60Z",
       "M86-68C89-75 100-76 104-70C106-63 102-57 97-56C90-56 85-61 86-68Z"], samping:[1],
  htm:["M66-16L84-29C82-18 79-8 73-1L62-5Z"], jok:"M62-39C62-48 54-51 44-50C20-49 0-49-24-51C-32-52-36-49-36-45C-10-44 28-42 62-39Z",
  lekuk:["M-32-39C0-31 30-28 62-27","M100-52C99-34 92-16 78-1"], bulat:[106,-66,7.5], sein:"M108-52a3 3 0 1 0 .1 0Z"},
 cempreng:{
  cat:["M62-40C40-42 8-43-14-50C-24-53-31-53-36-49C-30-41-16-36-4-31C10-24 24-17 42-16L64-17C74-18 82-23 87-31L82-38C75-31 68-32 62-40Z",
       "M95-62C104-60 109-52 108-42C106-28 100-15 90-5C85 0 78 2 73 0C79-8 82-18 82-27L78-35C86-40 91-50 92-61Z",
       "M86-69C91-77 103-78 110-70C114-65 113-58 107-55L95-57C89-59 86-63 86-69Z"], samping:[1],
  htm:["M66-17L86-30C84-18 80-8 74-1L62-5Z"], jok:"M64-41C61-48 52-51 42-50C24-48 6-50-8-55C-19-58-28-57-31-52C-12-49 26-42 64-41Z",
  lekuk:["M-26-46C0-38 22-29 44-27L66-28","M100-52C99-36 93-20 84-6"], lampu:"M103-73C109-71 113-66 111-59C107-58 103-61 101-66Z", sein:"M104-46L109-42L105-32L102-36Z"},
 jago:{
  cat:["M58-42C44-41 26-42 6-48L-22-60C-30-61-37-58-39-54L-10-39C6-30 22-23 40-22L56-28L70-27L80-37C72-34 64-36 58-42Z",
       "M94-62L105-58C110-50 111-42 108-34L96-14L80 2L62 6L70-6L84-14L78-24L66-28L82-36C90-42 93-52 94-62Z",
       "M88-67L98-76L108-72L116-60L112-54L98-57Z"], samping:[1],
  htm:["M40-22L58-28L72-24L66-14L46-14Z"], jok:"M60-42C56-49 46-51 36-49L10-50L2-58C-8-63-22-65-32-62L-24-59L6-47C26-41 46-41 60-42Z",
  lekuk:["M-30-55L4-38L38-31L60-33","M104-50L98-32L82-10","M100-38L86-26L74-24"], lampu:"M106-71L117-60L111-57L102-64Z", sein:"M110-46L114-43L109-37Z"},
 gembul:{
  cat:["M56-39C59-28 57-15 50-6L38-7C30-18 12-26-10-34C-24-39-34-43-36-48C-10-46 24-42 56-39Z",
       "M97-62C107-58 114-49 113-38C112-25 106-14 98-5L88-3C93-16 95-30 93-44Z",
       "M88-71C94-80 106-79 112-71C115-66 113-60 107-57L96-59C90-61 87-66 88-71Z"], samping:[1],
  htm:["M92-46C95-30 92-14 86-7L54-6L50 2L92 3C98-1 102-6 104-10L94-6C97-18 98-34 95-48Z"], jok:"M58-39C57-47 49-51 38-51C20-50 4-52-10-56C-22-59-31-57-34-52C-14-46 24-42 58-39Z",
  lekuk:["M-24-43C2-36 28-30 54-28","M106-52C107-36 103-20 95-8"], lampu:"M104-75C111-73 115-67 112-60C107-60 103-64 101-70Z", sein:"M109-48L113-42L110-30L106-38Z"},
 bongsor:{
  cat:["M60-42C64-28 62-14 54-4L38-6C30-16 10-26-14-35C-28-40-40-45-42-51C-12-51 28-46 60-42Z",
       "M98-68C112-65 124-55 126-43C122-37 116-34 113-31C110-18 104-8 94-2L82-2C92-14 96-30 95-46Z",
       "M58-30C68-23 80-23 90-31L87-16C78-9 66-9 56-12Z"], samping:[1,2],
  htm:["M54-8C66-6 80-8 92-14L98-6L88 4L46 4Z","M98-68L95-46L90-48L92-66Z"], jok:"M62-42C60-51 51-55 38-54L12-53L2-59C-12-63-30-63-40-57C-34-51-10-50 14-47C32-45 48-42 62-42Z",
  lekuk:["M-32-46C0-39 30-34 58-31","M118-44C108-40 102-28 96-12"], lampu:"M108-62C117-59 124-52 125-45L112-49Z", sein:"M113-43L122-41L114-37Z", kaca:"M100-68C102-80 98-88 92-93C104-90 114-78 116-62Z"},
 asap:{
  cat:["M50-42C48-52 56-61 68-63C82-65 94-62 98-55C98-48 92-43 82-41C70-38 58-37 50-42Z",
       "M16-44C28-42 40-40 50-38L46-18C36-16 26-20 22-27Z"], samping:[1],
  htm:["M-33-48C-20-46 0-42 18-42L22-34C2-34-22-38-33-48Z"], jok:"M56-49C46-52 32-51 18-52C2-53-18-57-31-56C-36-53-35-49-31-47C-10-44 28-41 52-42Z",
  lekuk:["M54-46C66-42 82-44 94-52"], bulat:[110,-61,9.5]},
 lanang:{
  cat:["M50-43C50-56 60-67 74-67C86-67 96-62 100-54L112-46L100-33L86-40C74-41 62-39 50-43Z",
       "M46-43C24-45 2-54-14-64C-24-68-34-67-40-62C-26-54-6-42 14-37C28-34 40-35 46-43Z",
       "M64-14C76-14 88-12 96-18L90 0L70 8L54 8Z"], samping:[2],
  htm:["M18-38L48-42L52-32L40-20L26-22Z"], jok:"M54-46C46-52 34-54 24-53L10-55L0-66C-10-71-24-72-34-68L-10-62C8-52 30-44 54-46Z",
  lekuk:["M56-48C70-54 84-54 100-46","M-30-60C-10-52 14-44 40-42"], lampu:"M106-68L118-62L118-50L108-50Z"},
 kilat:{
  cat:["M50-46C50-58 60-68 73-67C84-67 94-63 99-56L88-46C76-42 62-41 50-46Z",
       "M46-45C26-47 6-58-10-69C-22-74-34-73-42-68C-28-59-8-46 14-40C28-37 40-38 46-45Z",
       "M96-74C108-73 122-65 130-53C124-47 116-44 111-38C108-26 102-14 94-4L72 9L42 10L52 0C64-4 70-14 68-24L60-36C74-34 86-40 92-52Z"], samping:[2],
  htm:["M18-41L48-45L60-34L52-22L30-24Z"], jok:"M52-47C44-53 32-55 24-55L10-58L-2-71C-14-76-28-77-38-73L-12-66C6-54 28-46 52-47Z",
  lekuk:["M112-52C100-40 92-22 74-6","M96-44L104-34","M-30-66C-10-56 14-47 40-44"], lampu:"M112-64C120-61 126-57 129-53L114-53Z", kaca:"M94-73C90-84 84-88 80-88C96-90 114-80 122-66Z"},
 lumpur:{
  cat:["M54-52C56-64 68-73 82-72L98-66L108-50L92-34L80-44C70-48 62-50 54-52Z",
       "M18-55L44-52L40-34C30-32 20-38 14-46Z",
       "M88-34C102-46 124-48 142-40L152-34C134-40 114-38 98-28Z",
       "M20-57C0-59-22-64-46-74L-42-66C-24-56 0-50 20-49Z"], samping:[1],
  htm:["M44-52L56-52L50-36L42-36Z"], jok:"M66-66C52-62 36-62 20-63L-20-66C-8-58 14-55 36-54L56-53Z",
  lekuk:["M62-56L98-46"], lampu:"M106-80L118-74L120-60L108-60Z", plat:"M100-86L114-82L122-58L108-56Z"}
};
{ // skala sebuah profil 2D: fx/fy pengali, dx geseran
  const olah = (d,fx,fy,dx) => { let x=true; return d.replace(/-?\d*\.?\d+/g, n=>{ const v=x?+n*fx+dx:+n*fy; x=!x; const q=+v.toFixed(1); return (q<0?'':' ')+q; }); };
  const turunkan = (id, asal, fx, fy, dx=0) => { const B=BODI[asal], o=d=>/a/.test(d)?undefined:olah(d,fx,fy,dx); BODI[id]={...B, cat:B.cat.map(o), htm:B.htm.map(o), jok:o(B.jok), lekuk:B.lekuk.map(o), lampu:B.lampu&&o(B.lampu), sein:B.sein&&o(B.sein), kaca:B.kaca&&o(B.kaca)}; };
  turunkan('gesit_125','lincah',1.01,1); turunkan('tajam_160','bongsor',.98,1.04); turunkan('gahar_160','gembul',1.03,1.08); turunkan('raja_250','kilat',1.05,1.05); turunkan('sangar_250_2t','kilat',1.03,1.02);
}
function roda(c, x, y, r, jenis, warna, putar, lebar, cakram) {
  c.save(); c.translate(x,y);
  c.beginPath(); c.arc(0,0,r-lebar/2,0,TAU); c.strokeStyle='#17181a'; c.lineWidth=lebar; c.stroke();
  c.beginPath(); c.arc(0,0,r-lebar*.45,3.5,5.3); c.strokeStyle='#3d3f45'; c.lineWidth=lebar*.3; c.stroke();
  const d=r-lebar; bulat(c,0,0,d,'rgba(0,0,0,.18)'); c.rotate(putar);
  const P=(q,z)=>[Math.cos(q)*z,Math.sin(q)*z];
  if (jenis==='cakram') { bulat(c,0,0,d,gelap(warna,-.1)); bulat(c,0,0,d*.74,gelap(warna,-.3)); for (let i=0;i<6;i++) bulat(c,...P(i*TAU/6,d*.56),2,'#141416'); }
  else if (jenis==='jari') { c.beginPath(); for (let i=0;i<28;i++) { const a=i*TAU/28,b=a+(i%2?.7:-.7); c.moveTo(...P(b,4)); c.lineTo(...P(a,d)); } c.strokeStyle='#cfd2d6'; c.lineWidth=.5; c.stroke(); }
  else if (jenis==='palang') for (let i=0;i<5;i++) garis(c,[P(i*TAU/5,3),P(i*TAU/5,d)],warna,3.4);
  else if (jenis==='palang3') for (let i=0;i<3;i++) garis(c,[P(i*TAU/3,3),P(i*TAU/3,d)],warna,4.6);
  else if (jenis==='palang6') for (let i=0;i<6;i++) garis(c,[P(i*TAU/6,3),P(i*TAU/6,d)],warna,2.4);
  else if (jenis==='bintang') for (let i=0;i<10;i++) garis(c,[P(i*TAU/10,3),P(i*TAU/10+(i%2?.1:-.1),d)],warna,1.6);
  else if (jenis==='cabang') for (let i=0;i<3;i++) { const a=i*TAU/3; garis(c,[P(a,3),P(a,d*.45),P(a-.42,d)],warna,2.8); garis(c,[P(a,d*.45),P(a+.42,d)],warna,2.8); }
  else for (let i=0;i<5;i++) { const a=i*TAU/5; garis(c,[P(a-.35,4),P(a-.13,d)],warna,1.9); garis(c,[P(a+.35,4),P(a+.13,d)],warna,1.9); }
  c.beginPath(); c.arc(0,0,d,0,TAU); c.strokeStyle=warna; c.lineWidth=2.4; c.stroke();
  if (cakram) { c.beginPath(); c.arc(0,0,d*.5,0,TAU); c.strokeStyle='#b4b8be'; c.lineWidth=3; c.setLineDash([3,1.1]); c.stroke(); c.setLineDash([]); }
  else bulat(c,0,0,d*.36,'#8b8f96');
  bulat(c,0,0,3.6,'#4b4e54'); bulat(c,0,0,1.6,'#b9bdc4'); c.restore();
}
// ---------- pilihan modifikasi per bagian. Kunci yang tidak ada berarti bawaan pabrik ----------
const COPOT = {depan:['Tameng depan',1.6], dek:['Sayap samping dan kolong',1.4], belakang:['Bodi belakang',1.8], batok:['Batok setang',.4], spatborD:['Spatbor depan',.4], spatborB:['Spatbor belakang',.3], behel:['Behel',.6], kaca:['Kaca depan',.4], pelat:['Dudukan pelat',.3]};
const LEPAS_LAMA = ['depan','dek','behel','kaca']; // arti pilihan lama "bodi dilepas", totalnya tetap 4 kg
const copot = g => { const o={}; for (const k in COPOT) o[k] = g['x_'+k] !== undefined ? g['x_'+k]==='ya' : g.bodi==='lepas' && LEPAS_LAMA.includes(k); o.apa = o.depan||o.dek||o.belakang; return o; };
const velgD = g => g.velgD||g.velg, velgB = g => g.velgB||g.velg, warnaVelgD = g => g.warnaVelgD||g.warnaVelg, warnaVelgB = g => g.warnaVelgB||g.warnaVelg;
// rem bawaan: matic CBS = cakram depan dan tromol belakang, matic ABS = cakram depan dan belakang dengan cincin sensor
const REM_PABRIK = {bongsor:'abs', cempreng:'tromol', sepuh:'tromol', asap:'tromol', raja_250:'abs'};
const REM = {cbs:['CBS',0], tromol:['Tromol belakang',0], cakram:['Cakram belakang',.8], abs:['ABS',1.6]};
const pilihanRem = id => MATIC.includes(id) ? ['cbs','abs'] : ['tromol','cakram','abs'];
const remPabrik = id => REM_PABRIK[id] || (MATIC.includes(id) ? 'cbs' : 'cakram');
const rem = g => { const p=pilihanRem(g.jenis), k=p.includes(g.rem)?g.rem:remPabrik(g.jenis); return {jenis:k, abs:k==='abs', cakramB:k==='cakram'||k==='abs'}; };
const spion = g => g.spion || (g.setang==='jepit' ? 'lepas' : 'standar');
const warnaShock = g => (g.warnaShock==='krom' ? '#dfe3e8' : g.warnaShock) || (g.cat==='#d81e2c' ? '#ffd21f' : '#d81e2c'), warnaGarpu = g => g.warnaGarpu && g.warnaGarpu!=='bawaan' ? g.warnaGarpu : null;
const LIVERY = {polos:'Polos', garis:'Garis balap', kilat:'Petir', api:'Lidah api', kotak:'Kotak finis'};
function livery(c, g) {
  const w=g.aksen;
  if (g.livery==='garis') { poli(c,[[-44,-64],[10,-42],[44,-33],[44,-29],[4,-36],[-44,-56]],w); poli(c,[[128,-62],[108,-40],[80,-2],[73,-2],[102,-42],[118,-62]],w); poli(c,[[54,-58],[80,-52],[102,-56],[102,-53],[80,-48],[54,-53]],w); }
  if (g.livery==='kilat') { poli(c,[[-44,-58],[6,-42],[2,-38],[46,-28],[36,-36],[50,-34],[8,-50],[12,-44]],w); poli(c,[[124,-60],[100,-42],[108,-40],[78,0],[96,-28],[88,-28],[106,-54]],w); }
  if (g.livery==='api') { poli(c,[[132,-70],[96,-62],[70,-58],[90,-52],[60,-46],[92,-44],[72,-30],[100,-32],[82,-14],[112,-24]],w); poli(c,[[58,-46],[20,-44],[-14,-54],[8,-40],[-4,-36],[24,-34],[18,-26],[48,-24]],w); }
  if (g.livery==='kotak') { c.fillStyle=w; for (let i=0;i<36;i++) for (let j=0;j<18;j++) if ((i+j)%2 && (i<10||i>25)) c.fillRect(-46+i*5,-80+j*5,5,5); }
}
function bagian(c, d, cat, g) { // satu panel bodi: gradasi, livery, kilap, tepi
  const p=J(d); c.save(); c.clip(p);
  const q=c.createLinearGradient(0,-74,0,6); q.addColorStop(0,gelap(cat,.3)); q.addColorStop(.35,cat); q.addColorStop(1,gelap(cat,-.42)); c.fillStyle=q; c.fillRect(-60,-100,230,130);
  livery(c,g); c.strokeStyle='rgba(255,255,255,.42)'; c.lineWidth=2.6; c.stroke(p); c.translate(0,-1.8); c.strokeStyle='rgba(0,0,0,.28)'; c.lineWidth=2.4; c.stroke(p); c.restore();
  c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=.8; c.stroke(p);
}
const isi=(c,d,w)=>{c.fillStyle=w;c.fill(J(d))};
function mesin(c, m) {
  if (MATIC.includes(m)) { // blok CVT menyatu dengan lengan ayun
    isi(c,"M-9-7C-6-14 4-16 14-14L44-13C52-11 54-2 48 4C36 9 10 9-2 8C-9 6-11 0-9-7Z",'#5f636a'); isi(c,"M2-9L40-9C46-7 46-1 42 2L4 4C-3 2-3-6 2-9Z",'#7b8087');
    for (let i=0;i<6;i++) garis(c,[[8+i*5,-6],[6+i*5,1]],'#565a61',1.3); bulat(c,40,-4,5.5,'#8d9198'); isi(c,"M-4-15L32-16L34-25L6-27Z",'#26282c'); return;
  }
  const g=c.createLinearGradient(0,-22,0,12); g.addColorStop(0,'#a2a6ad'); g.addColorStop(1,'#54575d');
  if (TIDUR.includes(m)) {
    isi(c,"M66-14L96-16C100-15 101-3 97 1L66 2Z",'#8c9097'); for (let i=0;i<7;i++) garis(c,[[69+i*3.3,-15],[69+i*3.3,1]],'#55585e',1); isi(c,"M90-17L101-15L102-1L92 2Z",'#a9adb4');
    isi(c,"M30-13C40-17 58-17 70-14L72 4C62 10 42 11 34 7C28 2 28-8 30-13Z",g);
  } else {
    isi(c,"M56-16L62-40L84-37L80-12Z",'#8c9097'); for (let i=0;i<7;i++) garis(c,[[57+i*.8,-18-i*2.9],[81+i*.5,-15-i*2.9]],'#4f5258',1.1); isi(c,"M60-39L86-36L85-45L64-47Z",'#a9adb4');
    isi(c,"M28-12C36-19 56-19 74-17L82-6L76 8C60 12 42 12 33 8C27 3 26-7 28-12Z",g); isi(c,"M44-24L58-30L60-39L48-38Z",'#2a2c30');
  }
  bulat(c,46,-3,8.5,'#7d8188'); c.beginPath(); c.arc(46,-3,8.5,0,TAU); c.strokeStyle='#44474d'; c.lineWidth=1; c.stroke(); bulat(c,46,-3,3,'#4d5057'); bulat(c,65,-3,6.5,'#8a8e95'); bulat(c,65,-3,2.2,'#4d5057');
}
function knalpot(c, m, lv) {
  const leher=lv>3?'#b9784a':lv>1?'#c3c7cc':'#4a4d53', tb=lv>3?'#5b6fa8':lv>1?'#c9cdd2':'#2b2d31';
  if (DUATAK.includes(m)) { garis(c,[[80,-20],[94,-8,82,8],[66,11]],leher,4.5); isi(c,"M70 7C54 5 38 3 22 3L-18-5L-20-2L18 13C38 16 56 16 70 14Z",lv>1?'#aeb2b8':'#4a4d53'); garis(c,[[-18,-4],[-28,-8]],leher,3); garis(c,[[-26,-7],[-44,-14]],tb,5.5); return; }
  const cvt=MATIC.includes(m), naikan=m==='lumpur'?-24:0;
  if (naikan) garis(c,[[82,-26],[96,-10,72,-12],[40,-22],[16,-28]],leher,4);
  else garis(c, TIDUR.includes(m)?[[97,-1],[95,11,74,12],[34,12],[14,8]]:cvt?[[50,2],[36,12],[16,9]]:[[84,-22],[98,-4,80,13],[34,13],[14,8]],leher,3.8);
  c.save(); c.translate(16,8+naikan); c.rotate(lv>1?.3:.2); const p=lv>1?44:50, t=lv>1?9:11;
  const q=c.createLinearGradient(0,-t/2,0,t/2); q.addColorStop(0,lv>1?'#f0f2f4':'#5a5d63'); q.addColorStop(.4,tb); q.addColorStop(1,'#1b1c1f');
  c.fillStyle=q; c.beginPath(); c.moveTo(4,-2.4); c.lineTo(-8,-t/2); c.lineTo(-p,-t/2); c.lineTo(-p-3,-t/2+2.4); c.lineTo(-p-3,t/2-2.4); c.lineTo(-p,t/2); c.lineTo(-8,t/2); c.lineTo(4,2.4); c.closePath(); c.fill();
  if (lv<2) { c.fillStyle='#8b8f96'; c.fillRect(-p+8,-t/2+1.6,p-20,3.4); } else { c.fillStyle='rgba(0,0,0,.35)'; c.fillRect(-p+7,-t/2,1.6,t); c.fillRect(-14,-t/2,1.6,t); }
  c.fillStyle='#0c0c0d'; c.fillRect(-p-5,-2.6,4,5.2); c.restore();
}
// rangka rebah versi 2D: pipa, rel jok lurus, tangki kecil, tanpa bodi. Bentuk 3D-nya ada di rebah3d.js
function motorRebah(c, g, O) {
  const m=RANGKA[g.jenis]?g.jenis:'cempreng', cvt=MATIC.includes(m), tidur=TIDUR.includes(m), r=jariRoda(m), WB=139, put=O.putar||0, tb=g.ban==='cacing'?4:5.6, lv=Math.max(2,g.knalpot||0), krom='#c3c7cc', rk=g.warnaRangka&&g.warnaRangka!=='bawaan'?g.warnaRangka==='krom'?krom:g.warnaRangka:g.cat, kep=cvt||tidur?[113,-45]:[112,-52];
  c.save();
  if (g.neon&&g.neon!=='mati') { c.save(); c.globalAlpha=.6; c.translate(WB/2,r); c.scale(1,.2); const q=c.createRadialGradient(0,0,4,0,0,95); q.addColorStop(0,g.neon); q.addColorStop(1,'transparent'); c.fillStyle=q; c.fillRect(-100,-100,200,200); c.restore(); }
  c.rotate(-(O.angkat||0));
  if (O.lampu) { const q=c.createLinearGradient(WB-10,0,WB+200,0); q.addColorStop(0,'rgba(255,244,205,.4)'); q.addColorStop(1,'rgba(255,244,205,0)'); poli(c,[[WB-18,-44],[WB+200,-30],[WB+200,r],[WB-18,-36]],q); }
  roda(c,0,0,r,velgB(g),warnaVelgB(g),put,g.fuel==='ya'?8:tb,rem(g).cakramB); roda(c,WB,0,r,velgD(g),warnaVelgD(g),put,tb*.86,true);
  if (!cvt) { garis(c,[[0,0],[42,-5]],rk,4.6); garis(c,[[2,-4],[44,-9]],'#8a7d55',1.3); garis(c,[[2,4],[44,3]],'#8a7d55',1.3); bulat(c,0,0,7,'#6f737a'); } bulat(c,0,0,3,'#d0d3d7');
  garis(c,[[WB,0],kep],'#d2d5d9',3.2); garis(c,[[WB,0],[(WB+kep[0])/2,kep[1]/2]],warnaGarpu(g)||'#8d9198',5);
  if (!copot(g).spatborD) { c.save(); c.translate(WB,0); c.beginPath(); c.arc(0,0,r+4.4,-2.2,-.9); c.arc(0,0,r+1.6,-.9,-2.2,true); c.closePath(); c.fillStyle=g.cat; c.fill(); c.restore(); }
  garis(c,[[3,-4],[14,-32]],krom,2.2); for (let i=2;i<8;i++) { const t=i/9; garis(c,[[3+11*t-3,-4-28*t+1],[3+11*t+3,-4-28*t-1]],warnaShock(g),1.5); }
  if (cvt) { garis(c,[kep,[107,-24],[98,-8],[87,4],[72,7],[59,3]],rk,5.4); garis(c,[[59,3],[46,-28],[34,-19]],rk,2.6); garis(c,[[72,7],[56,-28]],rk,2.6); }
  else if (tidur) garis(c,[kep,[104,-30],[88,-27],[66,-25],[46,-16],[40,0]],rk,5);
  else { garis(c,[kep,[104,-20],[94,4],[80,12],[40,8],[42,-36]],rk,4); garis(c,[kep,[92,-54],[66,-52],[44,-37]],rk,3.4); }
  if (g.fuel==='ya') { garis(c,[[-6,-34],[-24,-16],[-64,r-6]],rk,2.6); garis(c,[[24,4],[-64,r-6]],rk,2.2); bulat(c,-64,r-5,5,'#17181a'); bulat(c,-64,r-5,2,'#aeb2b8'); isi(c,'M-26-33L-10-31L-11-21L-25-23Z',g.aksen); }
  mesin(c,m); knalpot(c,m,lv);
  if (g.turbo==='ya'&&cvt) { bulat(c,34,-19,5.6,'#aeb2b8'); bulat(c,34,-19,2.6,'#4d5057'); }
  if (O.semburan) { poli(c,[[-40,-10],[-66-Math.random()*26,-16],[-39,-4]],'#5fc8ff'); poli(c,[[-40,-9],[-52-Math.random()*10,-12],[-39,-5.4]],'#fff'); }
  const y=cvt?0:tidur?-1:-5; garis(c,[cvt||tidur?[107,-31]:[44,-37],[88,-27+y],[50,-28+y],[8,-32+y],[-29,-37.6+y]].filter((_,i)=>i!==1||cvt||tidur),rk,3.4);
  isi(c,`M31 ${-30+y}L25 ${-34+y}L12 ${-35.6+y}L-4 ${-38+y}L-24 ${-41+y}L-29 ${-40+y}L-27 ${-37.6+y}L0 ${-33.6+y}Z`,g.jok); isi(c,`M-32 ${-39.6+y}h3v3h-3z`,'#ff2a2a');
  isi(c,`M${kep[0]-4} ${kep[1]-11}L${kep[0]+8} ${kep[1]-13}L${kep[0]+15} ${kep[1]-8}L${kep[0]+12} ${kep[1]-1}L${kep[0]-3} ${kep[1]-2}Z`,g.aksen);
  if (cvt) { garis(c,[[66,-10],[64,-22]],'#aeb2b8',5); if (g.turbo!=='ya') isi(c,'M61-22L66-22L68-30L57-30Z','#c98f1c'); } // throttle body downdraft
  const st=[kep[0]-5,kep[1]+4.5]; garis(c,[[st[0]+4,st[1]],[st[0]-5,st[1]+1.4]],'#121315',4.4); garis(c,[[cvt?13:17,-15],[24,-30+y]],rk,2); garis(c,[[cvt?8:12,-15],[cvt?19:23,-15]],'#1a1b1e',3);
  if (O.orang) orang(c,g,{pg:[2,-46+y],kk:[cvt?8:12,-14]},st);
  c.restore();
}
function motor(c, g, o) {
  if (g.sasis==='rebah') return motorRebah(c,g,o||{});
  const m=RANGKA[g.jenis]?g.jenis:'cempreng', K=RANGKA[m], B=BODI[m], O=o||{}, r=jariRoda(m), rd=m==='lumpur'?34:r, WB=K.wb, xx=copot(g), lepas=xx.apa, cvt=MATIC.includes(m);
  const lv=g.knalpot||0, put=O.putar||0, tebal=(g.ban==='cacing'?4:{bongsor:9.5,kilat:8.5,lanang:8.5,ngebul:8,klasik:8,lumpur:9}[m]||7), cp=g.ceper==='ya'?5:0, fy=r-rd, krom='#c3c7cc', rk=lepas?g.aksen:'#2b2d31';
  c.save();
  if (g.neon && g.neon!=='mati') { c.save(); c.globalAlpha=.6; c.translate(WB/2,r); c.scale(1,.2); const q=c.createRadialGradient(0,0,4,0,0,95); q.addColorStop(0,g.neon); q.addColorStop(1,'transparent'); c.fillStyle=q; c.fillRect(-100,-100,200,200); c.restore(); }
  c.rotate(-(O.angkat||0));
  if (O.lampu) { const y=-60+cp, q=c.createLinearGradient(WB-10,0,WB+200,0); q.addColorStop(0,'rgba(255,244,205,.5)'); q.addColorStop(1,'rgba(255,244,205,0)'); poli(c,[[WB-12,y-4],[WB+200,y+14],[WB+200,r],[WB-12,y+6]],q); }
  // roda, lengan ayun, garpu
  roda(c,0,0,r,velgB(g),warnaVelgB(g),put,tebal,rem(g).cakramB);
  roda(c,WB,fy,rd,velgD(g),warnaVelgD(g),put*r/rd,tebal*.86,true);
  if (!cvt) { garis(c,[[0,0],[42,-5]],['kilat','lanang','ngebul','raja_250','sangar_250_2t'].includes(m)?krom:'#3a3d43',5.5); garis(c,[[2,-4],[44,-9]],'#8a7d55',1.3); garis(c,[[2,4],[44,3]],'#8a7d55',1.3); bulat(c,0,0,7,'#6f737a'); }
  bulat(c,0,0,3,'#d0d3d7');
  c.save(); c.translate(0,cp);
  const kep=K.kep, fx=WB-1, fyy=fy-cp;
  garis(c,[[fx,fyy],kep],'#d2d5d9',3.6); { const t=m==='lumpur'?.55:.42; garis(c,[[fx,fyy],[fx+(kep[0]-fx)*t,fyy+(kep[1]-fyy)*t]],warnaGarpu(g)||'#4a4d53',6); }
  isi(c,`M${WB-13} ${fyy-13}l6-3l4 6l-6 4z`,'#d8a11e'); // kaliper
  if (m!=='lumpur'&&!xx.spatborD) { const q=rd+3.4; c.save(); c.translate(WB,fyy); c.beginPath(); c.arc(0,0,q+1.8,-2.75,-.85); c.arc(0,0,q-2.2,-.8,-2.7,true); c.closePath(); c.fillStyle=lepas?'#26282c':g.cat; c.fill(); c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=.7; c.stroke(); garis(c,[[-13,-12],[-14,-q]],lepas?'#26282c':g.cat,4); c.restore(); }
  // sokbreker belakang
  const sb=['kilat','lanang','jago','lumpur','ngebul','raja_250','sangar_250_2t'].includes(m)?[[22,-6],[34,-34]]:[[3,-3-cp],[13,-34]]; garis(c,sb,krom,2.2); { const [a,b]=sb; for (let i=1;i<8;i++) { const t=i/9+.08, x=a[0]+(b[0]-a[0])*t, y=a[1]+(b[1]-a[1])*t; garis(c,[[x-3.4,y+1],[x+3.4,y-1]],warnaShock(g),1.5); } }
  // rangka
  if (cvt) garis(c,[kep,[96,-8],[52,-2],[40,-24],[-20,-44]],rk,4.4);
  else if (TIDUR.includes(m)||m==='jago') { garis(c,[kep,[78,-28],[44,-14]],rk,6); garis(c,[[62,-20],[34,-34],[-26,-48]],rk,3.6); garis(c,[[40,-8],[18,-38]],rk,3); }
  else { garis(c,[kep,[62,-46],[34,-34],[36,-4]],rk,5); garis(c,[kep,[88,-18],[72,4]],rk,4); garis(c,[[38,-36],[-26,m==='asap'?-48:-60]],rk,3.6); garis(c,[[34,-14],[8,-46]],rk,3); }
  mesin(c,m); if (m!=='lumpur') knalpot(c,m,lv);
  if (O.semburan) { const y=DUATAK.includes(m)?-15:-7; poli(c,[[-40,y-3],[-66-Math.random()*26,y-9],[-39,y+3]],'#5fc8ff'); poli(c,[[-40,y-1.6],[-52-Math.random()*10,y-5],[-39,y+1.6]],'#fff'); }
  // spatbor belakang, pelat, lampu belakang
  const lb=K.lb; isi(c,`M${lb[0]+12} ${lb[1]+4}L${lb[0]+1} ${lb[1]+4}L${lb[0]-8} ${lb[1]+26}L${lb[0]-3} ${lb[1]+27}Z`,'#1d1e21');
  c.save(); c.translate(lb[0]-6,lb[1]+17); c.rotate(-1.18); c.fillStyle='#f4f4f0'; c.fillRect(-12,-3.6,24,8); c.fillStyle='#17181a'; c.font='700 5.6px Barlow,sans-serif'; c.textAlign='center'; c.fillText(g.plat||'',0,2.4,22); c.restore();
  // bodi
  if (!lepas) for (const h of B.htm) isi(c,h,'#232529'); else if (cvt) isi(c,B.htm[0],'#232529');
  B.cat.forEach((d,i)=>{ if (!(lepas&&B.samping.includes(i))) bagian(c,d,g.cat,g); });
  if (!lepas) for (const l of B.lekuk) { const p=J(l); c.strokeStyle='rgba(0,0,0,.38)'; c.lineWidth=1.2; c.stroke(p); c.translate(0,1.1); c.strokeStyle='rgba(255,255,255,.22)'; c.lineWidth=.8; c.stroke(p); c.translate(0,-1.1); }
  if (m==='lumpur') { knalpot(c,m,lv); }
  { const p=J(B.jok); isi(c,B.jok,g.jok); c.save(); c.clip(p); c.strokeStyle='rgba(255,255,255,.3)'; c.lineWidth=2; c.stroke(p); c.restore(); }
  isi(c,`M${lb[0]-1} ${lb[1]-3}l9 1l-2 6l-8-1z`,'#ff2a2a');
  if (B.sein&&!lepas) isi(c,B.sein,'#ff9d2e');
  // lampu depan dan kaca
  const nyala=O.lampu?'#fffdf0':'#dfe6e8';
  if (B.kaca&&!xx.kaca) { isi(c,B.kaca,'rgba(70,95,105,.62)'); c.strokeStyle='rgba(255,255,255,.4)'; c.lineWidth=.8; c.stroke(J(B.kaca)); }
  if (B.bulat) { const [x,y,q]=B.bulat; if (m==='asap') garis(c,[kep,[x,y]],'#26282c',5); bulat(c,x-1,y,q,'#26282c'); c.beginPath(); c.ellipse(x+5,y,4.6,q-.6,0,0,TAU); c.fillStyle=nyala; c.fill(); c.strokeStyle=krom; c.lineWidth=1.5; c.stroke(); }
  else { if (B.plat) isi(c,B.plat,g.cat); isi(c,B.lampu,'#15171a'); c.save(); c.clip(J(B.lampu)); c.translate(.8,.4); isi(c,B.lampu,nyala); c.restore(); c.strokeStyle='#15171a'; c.lineWidth=1.4; c.stroke(J(B.lampu)); }
  // setang, tuas, spion
  let st=K.st; if (g.setang==='jepit'&&m!=='kilat'&&m!=='ngebul') st=[st[0]+4,st[1]+8];
  if (['asap','ngebul','lanang','lumpur','kilat','bongsor'].includes(m)) garis(c,[[kep[0]-1,kep[1]-4],[kep[0]-4,st[1]+2],st],'#33363b',3.2);
  garis(c,[[st[0]+4,st[1]+1],[st[0]-8,st[1]+2]],'#121315',4.6); garis(c,[[st[0]+5,st[1]+3],[st[0]-4,st[1]+7]],krom,1.2);
  if (spion(g)!=='lepas') { const q=st[1]-17; garis(c,[[st[0]+4,st[1]],[st[0]+5,q+4]],'#202226',1.5); isi(c,`M${st[0]-3} ${q-3}q8-4 13 0l-1 7q-7 3-11 0z`,'#202226'); }
  garis(c,[[K.kk[0]-4,K.kk[1]+1],[K.kk[0]+6,K.kk[1]+1]],'#1a1b1e',3);
  if (O.orang) orang(c,g,K,st);
  c.restore(); c.restore();
}
function orang(c, g, K, st) {
  const pg=K.pg, kk=[K.kk[0]+1,K.kk[1]-3], bh=[(pg[0]+st[0])/2+8,Math.min(pg[1],st[1])-30], kp=[bh[0]+15,bh[1]-12], baju=g.baju, cel='#2c3140';
  // lutut dari panjang paha dan betis
  const dx=kk[0]-pg[0], dy=kk[1]-pg[1], D=Math.min(76,Math.hypot(dx,dy)), h=Math.sqrt(Math.max(0,40*40-(D/2)**2)), lt=[(pg[0]+kk[0])/2-dy*-h/D*1, (pg[1]+kk[1])/2-dx*h/D];
  garis(c,[pg,lt],cel,13.5); garis(c,[lt,kk],cel,9.5); garis(c,[pg,lt],'#3a4052',5); garis(c,[[kk[0]-4,kk[1]],[kk[0]+9,kk[1]+1]],'#f0eee6',6);
  const a=pg, b=bh, nx=(b[1]-a[1]), ny=-(b[0]-a[0]), L=Math.hypot(nx,ny), u=[nx/L,ny/L];
  poli(c,[[a[0]+u[0]*8,a[1]+u[1]*8+2],[(a[0]+b[0])/2+u[0]*17,(a[1]+b[1])/2+u[1]*17,b[0]+u[0]*8,b[1]+u[1]*8],[b[0]+8,b[1]-3],[b[0]+9,b[1]+9],[a[0]-u[0]*9+2,a[1]-u[1]*9]],baju);
  poli(c,[[a[0]+u[0]*8,a[1]+u[1]*8+2],[(a[0]+b[0])/2,(a[1]+b[1])/2,b[0]+9,b[1]+9],[a[0]-u[0]*9+2,a[1]-u[1]*9]],gelap(baju,-.22));
  const sk=[(bh[0]+st[0])/2-3,(bh[1]+st[1])/2+9]; garis(c,[[bh[0]+1,bh[1]+4],sk],gelap(baju,-.1),9); garis(c,[sk,[st[0]-3,st[1]]],gelap(baju,-.1),7); bulat(c,st[0]-2,st[1],4.6,'#17181a');
  bulat(c,kp[0],kp[1],13,g.helm); poli(c,[[kp[0]+1,kp[1]-7],[kp[0]+13.5,kp[1]-5],[kp[0]+13,kp[1]+4],[kp[0]+2,kp[1]+3]],'#1a2329'); garis(c,[[kp[0]+4,kp[1]-4],[kp[0]+10,kp[1]-3]],'rgba(255,255,255,.5)',1.4); poli(c,[[kp[0]+1,kp[1]+5],[kp[0]+13,kp[1]+5],[kp[0]+11,kp[1]+12],[kp[0]+1,kp[1]+12.5]],gelap(g.helm,-.12)); garis(c,[[kp[0]-9,kp[1]-6],[kp[0]-2,kp[1]-10.5]],'rgba(255,255,255,.55)',2.2);
}
