// Data game dan fisika. Tidak menyentuh DOM, jadi bisa diuji terpisah.
const MOTOR = {
  cempreng: {cr:9.3, b:50, s:55.6, nama:'Cempreng 110', jenis:'Bebek harian, 4 percepatan', harga:0, T:9, pk:.68, red:9500, m:98, r:.28, g:[30,19,13.2,10]},
  sepuh:    {cr:9, b:50, s:49.5, nama:'Sepuh 100', jenis:'Bebek lawas, 4 percepatan', harga:4000, T:8.8, pk:.64, red:9200, m:88, r:.28, g:[29,18.6,13,10]},
  klasik:   {cr:9.5, rol:12, b:50, s:55, nama:'Klasik 110', jenis:'Matic retro, tanpa oper gigi', harga:8000, T:10.2, pk:.68, red:9000, m:97, r:.245, cvt:[25,7]},
  gembul:   {cr:11, fi:1, rol:13, b:52.4, s:57.9, nama:'Gembul 125', jenis:'Matic harian, tanpa oper gigi', harga:9000, T:11, pk:.72, red:9200, m:108, r:.25, cvt:[26,7.2]},
  lincah:   {cr:10.6, fi:1, rol:11, b:52, s:54, nama:'Lincah 115', jenis:'Matic ringan, tanpa oper gigi', harga:11000, T:10.8, pk:.74, red:9600, m:94, r:.26, cvt:[27,7.4]},
  jago:     {cr:11.3, fi:1, air:1, b:57, s:58.7, nama:'Jago 150', jenis:'Ayam jago, 5 percepatan', harga:14000, T:12.6, pk:.74, red:10500, m:113, r:.285, g:[31.5,21,15.4,12,10]},
  lumpur:   {cr:9.5, b:57, s:58, nama:'Lumpur 150', jenis:'Trail, 5 percepatan', harga:16000, T:13.4, pk:.68, red:9600, m:114, r:.31, g:[34,23,17,13.6,11.4]},
  asap:     {cr:7, b:58, s:51, dua:1, nama:'Asap 135', jenis:'2-tak lawas, 6 percepatan', harga:18000, T:13.5, pk:.8, red:10500, m:106, r:.29, g:[31,21,15.6,12.4,10.4,8.9]},
  bongsor:  {cr:11.6, fi:1, air:1, rol:17, b:58, s:58.7, nama:'Bongsor 155', jenis:'Matic besar, tanpa oper gigi', harga:20000, T:14, pk:.72, red:9300, m:128, r:.25, cvt:[25,6.6]},
  lanang:   {cr:11.6, fi:1, air:1, b:57.3, s:57.8, nama:'Lanang 150', jenis:'Sport naked, 6 percepatan', harga:24000, T:14.6, pk:.74, red:10600, m:124, r:.29, g:[32,22,16.5,13.2,11,9.5]},
  ngebul:   {cr:7.2, air:1, b:59, s:54.4, dua:1, nama:'Ngebul 150', jenis:'Sport 2-tak, 6 percepatan', harga:28000, T:16, pk:.82, red:11000, m:120, r:.29, g:[33,22.5,16.8,13.4,11.2,9.6]},
  kilat:    {cr:11.6, fi:1, air:1, cda:.35, b:58, s:58.7, nama:'Kilat 155', jenis:'Sport fairing, 6 percepatan', harga:29000, T:15.5, pk:.76, red:11500, m:122, r:.3, g:[33,22.5,16.8,13.4,11.2,9.5]},
  gesit_125:{cr:11, fi:1, rol:12.5, b:53.5, s:55.5, nama:'Gesit 125', jenis:'Matic kompak, dek rata', harga:10500, T:11.2, pk:.73, red:9500, m:101, r:.258, cvt:[26.5,7.2]},
  tajam_160:{cr:11.6, fi:1, air:1, rol:15, b:60, s:55.1, nama:'Tajam 160', jenis:'Matic sporty, spine tengah', harga:22000, T:14.4, pk:.745, red:9800, m:119, r:.262, cvt:[26,6.8]},
  gahar_160:{cr:11.8, fi:1, air:1, rol:16, b:59, s:57, nama:'Gahar 160', jenis:'Matic gambot, dek rata lebar', harga:21500, T:14.6, pk:.73, red:9500, m:121, r:.262, cvt:[25.6,6.8]},
  raja_250:{cr:11.6, fi:1, air:1, cda:.35, b:73, s:59.7, nama:'Raja 250', jenis:'Sport fairing 250, 6 percepatan', harga:46000, T:24, pk:.78, red:12000, m:150, r:.3, g:[30,20.5,15.4,12.4,10.4,9]},
  sangar_250_2t:{cr:7.3, air:1, cda:.36, b:70, s:64.7, dua:1, nama:'Sangar 250R', jenis:'2-tak balap retro, 6 percepatan', harga:52000, T:28.5, pk:.83, red:10600, m:134, r:.3, g:[29,19.8,14.9,12,10,8.6]}
};
// Watak rangka. kuat = cc setara yang masih ditahan rangka tanpa liukan, tapak = traksi, angin = hambatan udara
const WATAK = {
  cempreng:{kuat:150, tapak:1, angin:1}, sepuh:{kuat:140, tapak:1, angin:.99}, klasik:{kuat:140, tapak:1.012, angin:1.04}, gembul:{kuat:158, tapak:1.01, angin:1.03}, lincah:{kuat:150, tapak:1.012, angin:1},
  jago:{kuat:200, tapak:1.005, angin:.98}, lumpur:{kuat:195, tapak:1.03, angin:1.1}, asap:{kuat:185, tapak:1, angin:.98}, bongsor:{kuat:215, tapak:1.012, angin:1}, lanang:{kuat:240, tapak:1.012, angin:.97}, ngebul:{kuat:240, tapak:1.01, angin:.95}, kilat:{kuat:260, tapak:1.012, angin:.94},
  gesit_125:{kuat:155, tapak:1.012, angin:1}, tajam_160:{kuat:228, tapak:1.02, angin:.97}, gahar_160:{kuat:220, tapak:1.022, angin:1}, raja_250:{kuat:345, tapak:1.035, angin:.88}, sangar_250_2t:{kuat:345, tapak:1.03, angin:.87}
};
// Part balap: sekali beli per motor, di luar tingkat 1 sampai 5
const BALAP = {
  kruk:  {nama:'Kruk as balap', ket:'Torsi naik 2,5%', harga:38000},
  titan: {nama:'Baut dan poros titanium', ket:'Bobot turun 3,5 kg', harga:30000},
  cepat: {nama:'Quickshifter', cvt:'Puli dan rumah roller balap', ket:'Waktu oper gigi berkurang 40%', ketCvt:'Gesekan CVT berkurang 2%', harga:26000},
  slick: {nama:'Kompon slick', ket:'Traksi naik 2,5% di aspal kering', harga:34000},
  aero:  {nama:'Paket angin', ket:'Hambatan udara turun 7%, terasa di trek panjang', harga:22000},
  // khusus matic: menutup dua kelemahan yang tidak dimiliki motor kopling, yaitu gesekan CVT dan tenaga per cc di bawah 2-tak
  puli:  {matic:1, nama:'CVT drag', ket:'Puli bubut, belt kevlar, gir rasio panjang. Tenaga yang hilang di CVT berkurang, belt tahan torsi besar, napas atas lebih panjang', harga:42000},
  turbo: {matic:1, nama:'Turbo kecil dan intercooler', ket:'Torsi naik sampai 28%, penuh mulai putaran tengah. Batas aman kompresi turun 0,6 dan bobot naik 3 kg', harga:60000},
  // khusus motor kopling
  boks:  {kopling:1, nama:'Gearbox balap 6 percepatan', ket:'Rasio lebih rapat dan gir potong lurus. Oper 30% lebih cepat, tenaga yang hilang 2% lebih sedikit. Motor 4 dan 5 percepatan jadi 6', harga:42000},
  // semua motor
  isap:  {nama:'Karburator besar dan head balap', cvt:'Throttle body downdraft dan head balap', dua:'Karburator besar dan membran balap', fi:'Throttle body besar dan head balap', ket:'Torsi naik 7%. Batas aman kompresi turun 0,2', harga:56000},
  // rangka drag: dipilih di bagian Rangka, bukan di daftar part balap
  // khusus seru-seruan: hanya hidup di rangka rebah, punya kelas dan rekor sendiri supaya kelas lain tetap seimbang
  fuel:  {rangka:1, nama:'Paket Top Fuel', ket:'Nitrometana, supercharger, slick lebar, dan palang anti-standing', harga:100000},
  rebah: {rangka:1, nama:'Rangka rebah', ket:'Rangka drag tanpa bodi dan tanpa suspensi belakang yang panjang mainnya', harga:48000}
};
const BALAP_BOS = ['kruk','titan','cepat','slick','aero']; // urutan part balap yang dipakai bos musim
const balapUntuk = id => Object.keys(BALAP).filter(k => !BALAP[k].rangka && (!BALAP[k].matic || MOTOR[id].cvt) && (!BALAP[k].kopling || !MOTOR[id].cvt));
const namaBalap = (k, id) => { const B = BALAP[k], M = MOTOR[id]; return (M.cvt && B.cvt) || (M.dua && B.dua) || (M.fi && B.fi) || B.nama; };
const FUEL = {torsi:2.55, ban:1.65, tumpu:2.1, angin:.75, gir:.67, kg:6, kuat:1.4}; // pengali tenaga, cengkeraman, batas roda depan terangkat, hambatan udara, rasio gir, tambahan berat, dan kekuatan rangka
const REBAH = {kg:16, kuat:1.55, angin:.8, tumpu:.9}; // kg yang hilang, kekuatan rangka, hambatan udara, dan pindah beban dibanding rangka pabrik
const hargaBalap = (k, id) => Math.round(BALAP[k].harga*(.8 + MOTOR[id].harga/52000*.9)/500)*500;
// nama ID panjang pada dokumen acuan. Simpanan tetap memakai ID pendek yang sudah ada
const ALIAS = {cempreng_110:'cempreng', sepuh_100:'sepuh', klasik_110:'klasik', gembul_125:'gembul', lincah_115:'lincah', jago_150:'jago', lumpur_150:'lumpur', asap_135:'asap', bongsor_155:'bongsor', lanang_150:'lanang', ngebul_150:'ngebul', kilat_155:'kilat'};
const PART = {
  noken: {nama:'Noken as dan per klep', dua:'Porting dan membran', ket:'Isi silinder lebih baik, klep tidak mengambang di putaran tinggi', ketDua:'Lubang bilas lebih besar, putaran naik', harga:700},
  karbu: {nama:'Karburator', fi:'Throttle body', ket:'Pasokan bensin dan udara lebih deras', harga:600},
  knalpot:{nama:'Knalpot', ket:'Buang gas lebih lega, sedikit lebih ringan', harga:550},
  cdi:   {nama:'CDI racing', fi:'ECU racing', ket:'Batas putaran naik dan pengapian lebih tepat', harga:500},
  kopling:{nama:'Kopling', cvt:'Kampas ganda dan mangkok', ket:'Gigitan kuat, oper gigi lebih cepat', ketCvt:'Kampas menggigit lebih kuat, tidak gampang selip', harga:500},
  rantai:{nama:'Gir dan rantai', cvt:'V-belt dan gir rasio', ket:'Tenaga yang hilang di jalan berkurang', harga:450},
  ban:   {nama:'Ban kompon', ket:'Traksi saat start lebih kuat', harga:650},
  rangka:{nama:'Rangka ringan', ket:'Bobot turun mendekati motor drag', harga:800},
  nitro: {nama:'Nitro', ket:'Dorongan sesaat, 0,6 detik per tingkat', harga:1200}
};
const namaPart = (id, m) => { const P = PART[id], M = MOTOR[m]; return (M.dua && P.dua) || (M.cvt && P.cvt) || (M.fi && P.fi) || P.nama; };
const ketPart = (id, m) => { const P = PART[id], M = MOTOR[m]; return (M.dua && P.ketDua) || (M.cvt && P.ketCvt) || P.ket; };
const MAKS = 5;
const hargaPart = (id, lv, motor) => Math.round(PART[id].harga * (1 + lv * .8) * ({cempreng:1,sepuh:1.05,gembul:1.25,klasik:1.2,lincah:1.3,jago:1.35,lumpur:1.4,asap:1.5,bongsor:1.5,lanang:1.65,ngebul:1.75,kilat:1.8,gesit_125:1.28,tajam_160:1.55,gahar_160:1.55,raja_250:2.3,sangar_250_2t:2.4}[motor]) / 50) * 50;
const LINTASAN = {
  kampung:{nama:'Gang Kampung', jarak:100, mu:.95, kasar:.9, ket:'Pendek, agak licin, dan bergelombang. Motor ceper gampang mentok.'},
  sirkuit:{nama:'Sirkuit Tua', jarak:201, mu:1, kasar:.4, ket:'Aspal tua di bawah lampu sorot, jarak klasik.'},
  basah:{nama:'Lereng Hujan', jarak:201, mu:.84, basah:1, kasar:.25, ket:'Aspal basah. Sekali ban selip, traksinya sulit kembali. Ban hujan sangat membantu.'},
  pantai:{nama:'Jalur Pantai', jarak:402, mu:1, kasar:.15, ket:'Panjang. Oper gigi rapi lebih penting dari start.'},
  kota:{nama:'Lintas Kota', jarak:800, mu:1, kasar:.05, ket:'Top speed. Atur gir akhir supaya napas tidak habis.'}
};
// ---------- mesin: piston (b) x langkah (s) dalam mm ----------
const isiCc = (b, s) => Math.PI/4*b*b*s/1000;
const KELAS = {k130:{nama:'130 cc', cc:130, hadiah:700}, k155:{nama:'155 cc', cc:156, hadiah:1100}, k200:{nama:'200 cc', cc:200, hadiah:1700}, k250:{nama:'250 cc', cc:251, hadiah:2600}, bebas:{nama:'Bebas', cc:Infinity, rakit:400, hadiah:3800}, pro:{nama:'Drag Pro', cc:Infinity, rakit:400, hadiah:9000}, fuel:{nama:'Top Fuel', cc:Infinity, rakit:400, hadiah:15000}};
const PISTON = [50,52,54,57,60,63,66,68,70,73,76,80], LANGKAH = [50,52,55,58,61,65,69,73,77,82];
const hargaMesin = (id, jenis, mm) => Math.round((350 + Math.max(0, mm-MOTOR[id][jenis])*110)/50)*50;
const ccKelas = (id, cc) => cc*(MOTOR[id].dua ? 1.3 : 1); // 2-tak dihitung 1,3 kali
const kelasDari = (id, cc) => Object.keys(KELAS).find(k => ccKelas(id,cc) <= KELAS[k].cc) || 'bebas';
// rakit mesin untuk cc tertentu; rho = langkah dibagi piston
function rakit(cc, rho) {
  const b = Math.round(Math.cbrt(4000*cc/(Math.PI*rho))*2)/2; return {b, s: Math.floor(cc*4000/(Math.PI*b*b)*2)/2};
}
const campur = (a, b, t) => a + (b-a)*t;
// kaki: mount = tambahan panjang mounting mesin (cm), tinggi = shock belakang naik/turun (cm), keras = 1 (empuk) .. 10 (keras)
const KAKI = {mount:0, tinggi:0, keras:5};
// Pilihan di luar tingkat part. Semua boleh kosong.
const BAN = {
  standar:{nama:'Ban harian', kering:1, basah:1, gulir:24, massa:0, ket:'Serba bisa.'},
  cacing: {nama:'Ban cacing', kering:.955, basah:.76, gulir:13, massa:2.5, ket:'Ringan dan minim hambatan, tapi start lebih selip dan parah di hujan.'},
  hujan:  {nama:'Ban hujan', kering:.93, basah:1.17, gulir:29, massa:0, ket:'Alur dalam. Unggul di aspal basah, boros tenaga di aspal kering.'}
};
const LEHER = {standar:{nama:'Standar', dua:'Perut standar'}, step:{nama:'Leher bertingkat', dua:'Perut gendut'}}, SILENSER = {standar:{nama:'Standar'}, lepas:{nama:'Freeflow', dua:'Silenser pendek'}};
const NITRO = {kering:{nama:'Dry shot', ket:'Cuma nendang di putaran atas, lebih awet, tapi campuran jadi kering dan gampang ngelitik.'}, basah:{nama:'Wet shot', ket:'Lebih besar dan masuk dari putaran tengah, tapi cepat habis dan gampang bikin selip.'}};
const jepit = (x, a, b) => Math.min(b, Math.max(a, x));
// gigi 1 dan gigi terakhir tetap, empat gigi di antaranya dibagi dengan loncatan yang makin rapat ke atas
const enamGigi = g => { const a = g[0], z = g[g.length-1], L = [1.3,1.12,1,.88,.78], n = L.reduce((q,x) => q+x, 0), k = Math.log(a/z)/n; let s = 0; return [a, ...L.map(x => a*Math.exp(-k*(s += x)))]; };
// o: {mesin, kaki, enteng, ban, ceper, cr, leher, silenser, nitro, suhu, kampas}
function spek(id, lv, setel, jalan, o) {
  o = o || {}; const J = typeof jalan === 'number' ? {mu:jalan} : jalan || {mu:1}, kk = {...KAKI, ...o.kaki}, B = BAN[o.ban] || BAN.standar, rebah = !!(o.balap && o.balap.rebah), ceper = o.ceper === 'ya' && !rebah, kasar = J.kasar || 0;
  const M = MOTOR[id], L = k => (lv && lv[k]) || 0, st = {akhir:1, rapat:0, roller:M.rol, per:0, sentri:0, ...setel}, {b,s} = o.mesin || M;
  const cc = isiCc(b,s), k0 = M.T/(isiCc(M.b,M.s)*(M.s/M.b)**.55), kM = M.dua ? .167 : .133;
  // makin matang korekannya, makin kecil beda bawaan pabrik antarmotor
  const t = (.35*L('karbu') + .25*L('noken') + .25*L('knalpot') + .15*L('cdi'))/5, u = (L('noken')*.55 + L('cdi')*.45)/5;
  // kompresi: tenaga naik sampai batas aman, setelah itu ngelitik (detonasi)
  const crDasar = campur(M.cr, M.dua ? 8 : 11.6, t), crAman = campur(M.cr+.9, M.dua ? 8.9 : 12.6, t) - Math.max(0, b-57)*.014 + (M.fi ? .15 : 0) - (M.cvt && o.balap && o.balap.turbo ? .6 : 0) - (o.balap && o.balap.isap ? .2 : 0), cr = o.cr || crDasar;
  let T = cc*campur(k0, kM, t)*(s/b)**.55*(1 + (M.dua ? .045 : .028)*(cr-crDasar)), geser = 0;
  if (o.leher === 'step') { T *= 1.012; geser -= .022; } if (o.silenser === 'lepas') { T *= 1.01; geser += .024; }
  const suhu = o.suhu || 85; T *= 1 - .0014*Math.max(0, suhu-100);
  const BL = o.balap || {}, WT = WATAK[id], turbo = M.cvt && BL.turbo ? .28 : 0, puli = !!(M.cvt && BL.puli), boks = !M.cvt && BL.boks, isap = !!BL.isap, fuel = !!(rebah && BL.fuel); if (BL.kruk) T *= 1.025; if (fuel) T *= FUEL.torsi; if (isap) T *= 1.07;
  // batas putaran mengikuti kecepatan piston: langkah panjang = putaran lebih rendah
  const vp = campur(M.s*M.red, 58*12600, u), red = Math.min(13800, vp/s), tr = L('rangka')/5, wet = !!J.basah;
  const p = {id, T, cc, b, s, cr, crAman, dua:!!M.dua, suhu, pk: campur(M.pk, .78, u) - .10*(s/b-1) + geser, lebar: M.dua ? .7 : .8, red,
    // per klep lemah membuat klep mengambang sebelum batas putaran
    klep: M.dua ? 1e9 : campur(M.red*1.05, 13300, L('noken')/5), knock: Math.max(0, cr - crAman + Math.max(0, suhu-100)*.02),
    m: campur(M.m, 80 + (M.m-88)*.12, tr) + 58 + Math.max(0, cc-150)*.03 - .6*L('knalpot') - (o.enteng||0) - B.massa - (BL.titan ? 3.5 : 0) + (turbo ? 3 : 0) - (rebah ? REBAH.kg - Math.min(REBAH.kg, o.buka || 0) : 0) + (fuel ? FUEL.kg : 0), r: M.r, turbo, rebah, fuel,
    mu: (.92 + .045*L('ban')) * J.mu * (wet ? B.basah : B.kering) * WT.tapak * (BL.slick && !wet ? 1.025 : 1) * (fuel ? FUEL.ban : 1) * (1 - .04*(1 - (o.aus ?? 1))), kin: wet ? .85 : .96, peka: wet ? 2 : 1, licin: wet ? .45 : .22, pulih: wet ? 1.05 : 1.6,
    cap: T * (1 + turbo) * (1.5 + .12*L('kopling')) * (.42 + .58*(o.kampas ?? 1)), eff: (.84 + .018*L('rantai'))*(M.cvt ? 1 - .115*t : 1), oper: (.2 - .028*L('kopling'))*(BL.cepat ? .6 : 1)*(boks ? .7 : 1),
    nos: .6*L('nitro')*(o.nitro === 'basah' ? .72 : 1), jenisNos: o.nitro === 'basah' ? 'basah' : 'kering', dayaNos: cc*(o.nitro === 'basah' ? .1 : .07),
    cda: (M.cda || .4) * (ceper ? .95 : 1) * (rebah ? REBAH.angin : 1 + .0075*Math.min(4, o.buka ?? o.enteng ?? 0)) * WT.angin * (BL.aero ? .93 : 1) * (fuel ? FUEL.angin : 1), gulir: B.gulir + kasar*(rebah ? 20 : 8)};
  // mesin lebih besar daripada kemampuan rangka: motor meliuk, ban sulit menggigit, tenaga terbuang. Rangka ringan juga menguatkan
  p.kuat = Math.round(WT.kuat*(1 + .05*L('rangka'))*(rebah ? REBAH.kuat : 1)*(fuel ? FUEL.kuat : 1)); p.liuk = o.kaku ? 0 : Math.max(0, ccKelas(id, cc)/p.kuat - 1);
  if (p.liuk) { const l = Math.min(1, p.liuk); p.mu *= 1 - .1*l; p.eff *= 1 - .09*l; p.cda *= 1 + .3*l; }
  if (M.cvt && BL.cepat) p.eff *= 1.02; if (puli) p.eff *= 1.09; if (boks) p.eff *= 1.02;
  if (M.cvt) {
    p.cvt = M.cvt.map((x,i) => x*st.akhir*(puli && i ? .84 : 1)*(fuel ? FUEL.gir : 1)); const per = st.per || 0; // per: 0..3 = standar, 1.000, 1.500, 2.000 rpm
    p.naikRpm = Math.min(red*1.06, M.red*.80*Math.sqrt(M.rol/st.roller*(1 + .13*per)));    // rpm saat rumah roller mulai membuka
    p.lajuNaik = Math.max(.7, 1.75 + .06*(st.roller-M.rol) - .1*per); p.lajuTurun = 1.6 + .9*per; // seberapa cepat puli bergerak
    p.gigit = 3100 + 480*(st.sentri||0);                                                    // rpm kampas mulai menempel ke mangkok
    p.eff *= 1 - .007*per; p.tahanBelt = M.T*2.05*(1 + .3*per)*(puli ? 1.9 : 1)*(fuel ? 6 : 1); p.roller = st.roller;
  } else { const G = boks && M.g.length < 6 ? enamGigi(M.g) : M.g; p.g = G.map((x,i) => x * st.akhir * (fuel ? FUEL.gir : 1) * (1 + st.rapat * i/(G.length-1))); }
  let hp = 0; for (let r = 2000; r < p.red; r += 100) { const q = torsi(p,r)*r/7121; if (q > hp) { hp = q; p.rpmHp = r; } }
  p.hp = hp; p.eff *= 1 - .09*(1 - (o.kampas ?? 1));                     // kampas gosong selip terus
  p.stabil = .5 + kk.mount*.012 + L('rangka')*.035 + (rebah ? .06 - kasar*.14 : 0) + (fuel ? .7 : 0) - Math.max(0, kk.keras-6)*.03 - (ceper ? -.06 : 0) - Math.max(0, kk.tinggi)*.012; p.kasar = kasar; p.basah = wet; p.aus = o.aus ?? 1; p.bengkok = o.bengkok || 0;
  // pindah beban ke belakang: jarak sumbu roda memanjang dan ceper = berkurang, buntut ditinggikan = bertambah
  p.hl = .52 * 1.25/(1.25 + kk.mount/100) * (1 + kk.tinggi*.014) * (ceper ? .95 : 1) * (rebah ? REBAH.tumpu : 1);
  p.aw = 9.2*.52/p.hl * (fuel ? FUEL.tumpu : 1);                                                   // batas percepatan sebelum roda depan terangkat
  p.ayun = (8 + kk.keras*3.4) * (1 - .014*kk.mount);                     // mounting panjang meratakan lengan ayun: buntut lebih jongkok
  p.mu *= 1 - Math.max(0, kk.keras-4)*(.003 + .006*kasar)*(o.redam ? .5 : 1);  // shock keras melompat di aspal kasar
  if (rebah) p.mu *= 1 - .07*kasar;                                       // buntut rebah nyaris kaku: ban melompat di jalan bergelombang
  if (ceper) { p.mentok = kasar*(1.25 - kk.keras*.09 - kk.tinggi*.06); p.mu *= 1 - .045*Math.max(0, p.mentok); p.gulir += 26*Math.max(0, p.mentok); }
  return p;
}
// cari gir (dan isi CVT untuk matic) terbaik untuk satu jarak
function setelOto(buat, jarak, matic) {
  let baik = null; const coba = st => { const e = perkiraan(buat(st), jarak, 1/150).t; if (!baik || e < baik.e - .0005) baik = {e, st}; };
  if (!matic) { for (let a = .55; a <= 1.26; a += .07) for (const q of [-.2,-.05,.1,.25]) coba({akhir:+a.toFixed(2), rapat:q}); return baik.st; }
  for (const per of [0,1,2,3]) for (let a = .62; a <= 1.26; a += .16) for (let k = .45; k <= 1.16; k += .1) coba({akhir:+a.toFixed(2), rapat:0, roller:Math.round(matic*k*2)/2, per, sentri:2});
  const c = baik.st; for (const a of [-.08,0,.08]) for (const q of [-.5,0,.5]) for (const sentri of [0,1,2,3,4,5]) coba({...c, akhir:+jepit(c.akhir+a,.55,1.25).toFixed(2), roller:c.roller+q, sentri});
  return baik.st;
}
function torsi(p, rpm, lebih = 0) {
  const x = rpm/p.red; let k = Math.max(.3, 1 - ((x-p.pk)/p.lebar)**2);
  if (x > .92) k *= Math.max(.6, 1 - ((x-.92)/.08)**2*.2);                    // rugi gesek mendekati batas putaran
  if (rpm > p.klep) k *= Math.max(.5, 1 - (rpm-p.klep)/2200);                // klep mengambang
  const K = p.knock + lebih; if (K > 0) k *= Math.max(.6, 1 - K*(x < .75 ? .06 : .04)); // ngelitik paling terasa di putaran bawah-tengah
  if (p.turbo) k *= 1 + p.turbo*jepit((x-.38)/.27, 0, 1);                    // turbo baru mengisi mulai putaran tengah
  return p.T*k;
}
const baru = p => ({x:0, v:0, rpm:1500, gigi:0, kop:0, jeda:0, spin:0, w:0, wv:0, a:0, nos:p.nos, potong:0, jatuh:0, nyala:false, rc:p.cvt ? p.cvt[0] : 0, gesek:0, kerja:0, ngelitik:0, lewatKlep:0});
const rasio = (p, s) => p.cvt ? s.rc : p.g[s.gigi];
function naik(p, s) { if (p.g && s.gigi < p.g.length-1 && s.jeda <= 0) { s.gigi++; s.jeda = p.oper; return true; } }
function turun(p, s) { if (p.g && s.gigi > 0 && s.jeda <= 0) { s.gigi--; s.jeda = p.oper; return true; } }
// c: gas 0..1, kopling (ditahan), nos, santai, badan -1..1 (kontrol miring HP)
function langkah(p, s, c, dt) {
  const w0 = s.v/p.r*9.549, cb = c.badan || 0, hl = p.hl*(1 - .09*cb), aw = p.aw*(1 + .12*cb); // cb: badan condong ke depan (+) atau ke belakang (-)
  if (p.cvt) { // puli CVT: roller mendorong ke rasio berat, per CVT menahan. Geraknya butuh waktu, jadi rpm bisa kebablasan (overshoot)
    const [hi, lo] = p.cvt, maju = (hi-s.rc)/(hi-lo), T = Math.min(p.red*.995, p.naikRpm*(1 + .05*(maju-.4))), ingin = w0 < 1 ? hi : jepit(T/w0, lo, hi);
    s.rc = ingin < s.rc ? Math.max(ingin, s.rc*(1 - p.lajuNaik*dt)) : Math.min(ingin, s.rc*(1 + p.lajuTurun*dt));
  }
  const R = rasio(p, s), wr = w0*R*(1 + (p.cvt ? .2 : 1)*s.spin), I = .012;
  let gas = s.jatuh > 0 || s.jebol ? 0 : c.gas; s.jatuh = Math.max(0, s.jatuh-dt);
  // mode dibantu: pengendara melepas gas sedikit saat ban selip, lebih kasar daripada pembalap otomatis
  if (c.bantu) gas *= jepit(1.12 - s.spin*3.2, .5, 1);
  if (s.rpm > p.red) s.potong = .05;
  s.potong = Math.max(0, s.potong-dt);
  const awal = p.jenisNos === 'basah' ? .38 : .6;
  s.nyala = !!(c.nos && s.nos > 0 && gas > .5 && s.v > 2 && s.rpm > p.red*awal);
  if (s.nyala) s.nos = Math.max(0, s.nos-dt);
  const lebih = s.nyala ? (p.jenisNos === 'basah' ? .5 : 1.2) : 0;
  // nitro menambah daya yang tetap, jadi tambahan torsinya mengecil saat putaran naik
  const tambah = s.nyala ? Math.min(p.T*.75, p.dayaNos*7121/s.rpm)*Math.min(1, (s.rpm/p.red-awal)*8) : 0;
  let te = s.potong > 0 ? -p.T*.1 : (torsi(p, s.rpm, lebih) + tambah)*gas - (1-gas)*p.T*.14, tc = 0;
  if (gas > .5) { s.ngelitik += (p.knock+lebih > 0 ? p.knock+lebih : 0)*dt; if (s.rpm > p.klep) s.lewatKlep += dt; s.kerja += Math.max(0, te)*s.rpm/9549*dt; }
  if (p.cvt && te > p.tahanBelt) te = p.tahanBelt + (te-p.tahanBelt)*.35;      // belt selip kalau per CVT terlalu empuk
  s.jeda = Math.max(0, s.jeda-dt);
  s.kop = c.kopling ? 0 : Math.min(1, s.kop + dt*7);
  if (c.kopling || s.jeda > 0) {
    s.rpm += (s.jeda > 0 ? (wr - s.rpm)*9 : gas > .1 ? 6000 : -4200)*dt;
  } else if (Math.abs(s.rpm-wr) > 160 || s.kop < .5 || (p.cvt && s.rpm < p.gigit)) {
    const arah = Math.sign(s.rpm-wr) || 1; tc = p.cap*s.kop*arah;
    if (p.cvt) tc *= jepit(((s.rpm/p.gigit)**2 - 1)*1.5, 0, 1);                 // kampas sentrifugal: makin tinggi rpm makin menggigit
    else if (arah > 0) tc *= jepit((s.rpm-2200)/(p.red*.6-2200), .12, 1);       // kopling diselipkan saat putaran rendah
    s.gesek += Math.abs(tc*(s.rpm-wr))/9549*dt;
    const n = s.rpm + (te-tc)/I*9.549*dt;
    s.rpm = (n-wr)*arah < 0 ? wr : n;
  } else { s.rpm = wr; tc = te; }
  s.rpm = Math.max(1400, Math.min(p.red*1.04, s.rpm));
  let F = tc*R*p.eff/p.r;
  // ban: begitu selip, gesekan turun ke nilai kinetik. Di aspal basah turunnya jauh dan lama pulih
  const lim = p.mu*p.m*Math.min(9.81, 4.9 + hl*Math.max(0, s.a)), batas = s.spin > .04 ? lim*(p.kin - s.spin*p.licin) : lim;
  if (F > batas) { s.spin = Math.min(.35, s.spin + ((F/batas-1)*4 + .4)*p.peka*dt); F = lim*(p.kin - s.spin*p.licin); }
  else s.spin = Math.max(0, s.spin - p.pulih*dt);
  const hambat = .5*1.2*p.cda*s.v*s.v + (s.v > .1 ? p.gulir : 0);
  if (c.santai) F = Math.min(F, p.m*aw + hambat);
  const a = (F-hambat)/p.m; s.a += (a-s.a)*Math.min(1, dt*p.ayun);
  if (!c.santai) {
    s.wv += ((s.a-aw)*1.3 - (s.w > 0 ? cb*1.1 : 0) - (s.a < aw && s.w > 0 ? 1.6 : 0))*dt; s.w += s.wv*dt;
    if (s.w <= 0) { s.w = 0; s.wv = 0; }
    if (s.w > .85) { s.w = .5; s.wv = -1.2; s.jatuh = .7; s.v *= .85; }
  } else s.w = Math.max(0, Math.min(.12, s.w + (s.a > aw-.8 ? .4 : -.5)*dt));
  s.v = Math.max(0, s.v + a*dt); s.x += s.v*dt;
}
// ---------- oleng: s.oleng 0 = lurus, 1 = jatuh. Tidak mengubah tenaga, jadi waktu tempuh lari yang bersih tetap sama ----------
// c: {gas, badan, bantu}. acak: pembangkit angka 0..1
function olengLangkah(p, s, c, dt, acak = Math.random) {
  const v = s.v, cp = (v/40)**2, sumber = p.liuk*1.1*cp + Math.max(0, s.spin-.16)*2.2*Math.min(1, v/9) + (p.kasar*.3 + (1-p.aus)*.32 + p.bengkok*.75 + (p.basah ? .1 : 0))*cp;
  const redam = p.stabil + (c.gas < .4 ? 1.9 : 0) + (c.bantu ? .1 : 0) + Math.max(0, c.badan || 0)*.25, o = s.oleng || 0;
  let d = o*(sumber*1.25 - redam); if (acak() < dt*1.6) d += sumber*(.12 + acak()*.4)/dt*(c.gas < .4 ? .3 : 1); // lubang kecil dan angin samping
  if (s.w > .5 && !s.tinggi) { s.tinggi = 1; } else if (s.tinggi && s.w <= .02) { s.tinggi = 0; d += (.22 + .3*Math.min(1, v/20))/dt; } // roda depan mendarat dari standing tinggi
  if (s.jatuh > .69) { d += .4/dt; }
  s.oleng = Math.max(0, o + d*dt); if (v > 1 && s.oleng > .3) s.v -= (s.oleng-.3)*1.1*dt; return s.oleng;
}
// peluang jatuh kalau gas dibuka penuh tanpa pernah diangkat
function peluangJatuh(p, jarak, n = 40) { let j = 0, maks = 0; for (let i = 0; i < n; i++) { const s = mulaiOto(p); let t = 0, m = 0; while (s.x < jarak && t < 60) { otomatis(p, s, 1/120); m = Math.max(m, olengLangkah(p, s, {gas:1}, 1/120)); t += 1/120; if (m >= 1) { j++; break; } } maks += Math.min(1, m); } return {jatuh:j/n, goyang:maks/n}; }
// peluang putus dalam satu balapan menurut sisa umur 0..1
const peluangPutus = x => x >= .4 ? 0 : ((.4-x)/.4)**1.4*.55;
// Pengendara otomatis: dipakai lawan dan perkiraan waktu di bengkel
function otomatis(p, s, dt) {
  if (p.g && s.kop >= 1 && s.gigi < p.g.length-1) {
    const k = p.g[s.gigi+1]/p.g[s.gigi];
    if (s.rpm > p.red*.975 || (s.spin < .05 && s.rpm > p.red*.8 && torsi(p, s.rpm*k)*k > torsi(p, s.rpm))) naik(p, s);
  }
  langkah(p, s, {gas: Math.max(.45, 1 - s.spin*7), santai:true, nos: s.v > (p.jenisNos === 'basah' ? 15 : 9) && s.spin < .03}, dt);
}
function mulaiOto(p) { const s = baru(p); s.rpm = p.cvt ? Math.min(p.red*.64, p.gigit*1.1) : p.red*.64; return s; }
function perkiraan(p, jarak, dt = 1/400) {
  const s = mulaiOto(p); let t = 0;
  while (s.x < jarak && t < 90) { otomatis(p, s, dt); t += dt; }
  return {t, v: s.v*3.6};
}
const lvRata = n => Object.fromEntries(Object.keys(PART).map(k => [k, k === 'nitro' ? 0 : n]));
// ---------- lawan per kelas ----------
const NAMA = ['Ucup','Mbak Tini','Jarwo','Pak RT','Dimas','Kohar','Sinta','Bang Roni','Eko','Wati','Gilang','Kang Asep','Nando','Laras','Bli Made','Yuda','Reza','Maya','Tigor','Si Senyap'];
const SULIT = {santai:{nama:'Santai', r:.2, h:.7}, normal:{nama:'Normal', r:0, h:1}, ganas:{nama:'Ganas', r:-.12, h:1.5}};
const simpanLawan = {};
// potongan hitungan yang berat disimpan satu per satu, supaya game bisa mencicilnya di sela gambar layar
const simpanPotong = {}, potong = (k, f) => k in simpanPotong ? simpanPotong[k] : (simpanPotong[k] = f());
// ---------- kelas Drag Pro: lawan memakai part drag yang sama dengan pemain ----------
// di trek bergelombang dan basah, rangka pabrik tanpa turbo lebih cepat, jadi lawan pun begitu
const racikPro = (id, trek, isi, fuel) => { const L = LINTASAN[trek], drag = !L.basah && L.kasar < .8, M = MOTOR[id], b = {kruk:1, titan:1, cepat:1, slick:1, aero:1, isap:1};
  if (!M.cvt) b.boks = 1; else if (drag) { b.puli = 1; b.turbo = 1; } if (drag || fuel) b.rebah = 1; if (fuel) { b.fuel = 1; if (M.cvt) b.puli = b.turbo = 1; }
  const o = {mesin:rakit(349*(isi || 1), 1), balap:b, ban:L.basah ? 'hujan' : 'standar', enteng:drag ? 0 : 5, buka:drag ? 0 : 5}, lv = {...lvRata(5), nitro:5}, f = st => spek(id, lv, st, L, o); return f(setelOto(f, L.jarak, M.rol)); };
const simpanAcu = {};
// waktu motor drag mentok 349 cc di satu trek: patokan untuk semua lawan Drag Pro. Diambil yang lebih lambat dari matic dan 2-tak, supaya dua-duanya bisa menang
const acuSatu = (trek, fuel, id) => potong('acu'+trek+!!fuel+id, () => perkiraan(racikPro(id, trek, 1, fuel), LINTASAN[trek].jarak).t);
const acuPro = (trek, fuel) => simpanAcu[trek+!!fuel] || (simpanAcu[trek+!!fuel] = Math.max(...['gahar_160','sangar_250_2t'].map(id => acuSatu(trek, fuel, id))));
// disetel sampai waktu tempuhnya sama dengan sasaran: lewat tenaga di trek panjang, lewat cengkeraman ban di trek pendek dan basah
function samakan(p, jarak, t) { if (p.basah || jarak < 150) { // selip membuat waktunya naik turun, jadi dicari dengan menjajal
    const q = p.basah ? {...p, T:p.T*.72, cap:p.cap*.72, dayaNos:p.dayaNos*.5} : p; let baik = null; for (let m = .8; m < 1.4; m += .0125) { const z = {...q, mu:p.mu*m}, e = perkiraan(z, jarak).t; if (!baik || Math.abs(e-t) < Math.abs(baik.t-t)) baik = {p:z, t:e}; } baik.p.hp = p.hp*q.T/p.T; return baik; }
  let e = perkiraan(p, jarak).t; for (let i = 0; i < 7 && Math.abs(e/t-1) > .0015; i++) { const k = jepit((e/t)**2.6, .7, 1.4); p = {...p, T:p.T*k, cap:p.cap*k, dayaNos:p.dayaNos*k, tahanBelt:p.tahanBelt && p.tahanBelt*k}; e = perkiraan(p, jarak).t; } let hp = 0; for (let r = 2000; r < p.red; r += 100) hp = Math.max(hp, torsi(p,r)*r/7121); p.hp = hp; return {p, t:e}; }
const PRO = {id:[['klasik','jago','lumpur','lincah','asap'],['gembul','lanang','gesit_125','jago','bongsor'],['bongsor','kilat','tajam_160','ngebul','lanang'],['tajam_160','raja_250','bongsor','gahar_160','kilat'],['sangar_250_2t','gahar_160','raja_250','tajam_160','sangar_250_2t']], isi:[.72,.8,.88,.95,1], lambat:[1.1,1.068,1.042,1.02,1.004], telat:[.34,.28,.23,.19,.15]};
function lawanPro(trek, fuel) {
  const L = LINTASAN[trek], nt = Object.keys(LINTASAN).indexOf(trek), A = acuPro(trek, fuel);
  return PRO.id.map((q,i) => { const id = q[nt], {p, t} = potong('pro'+trek+!!fuel+i, () => samakan(racikPro(id, trek, PRO.isi[i]/(MOTOR[id].dua ? 1.12 : 1), fuel), L.jarak, A*PRO.lambat[i]));
    return {nama:NAMA[(nt*4 + (fuel ? 6 : 11) + i*3) % NAMA.length], id, lv:5, me:{b:p.b, s:p.s}, p, ban:L.basah ? 'hujan' : 'standar', telat:PRO.telat[i], t, rebah:p.rebah, turbo:!!p.turbo, fuel:!!fuel, hadiah:Math.round(KELAS[fuel ? 'fuel' : 'pro'].hadiah*(.6+i*.32)*(.75+L.jarak/800)/50)*50}; });
}
function bahanLawan(trek, kelas, i) {
  const L = LINTASAN[trek], K = KELAS[kelas], nt = Object.keys(LINTASAN).indexOf(trek), nk = Object.keys(KELAS).indexOf(kelas);
  const boleh = Object.keys(MOTOR).filter(m => ccKelas(m, isiCc(MOTOR[m].b, MOTOR[m].s)) <= K.cc);
  const n = (nk ? [2,3,4,5,5] : [0,2,3,4,5])[i], isi = [.93,.97,1,1,1], rho = [1.02,.93,1.11,.96,1.08];
  const fpb = (a,b) => b ? fpb(b,a%b) : a, lompat = [5,7,3,1].find(x => fpb(x, boleh.length) === 1), batas = K.rakit || K.cc;
  const id = nk+i ? boleh[(nt*3 + nk*2 + i*lompat) % boleh.length] : 'cempreng', me = nk+i ? rakit(batas*isi[i]/(MOTOR[id].dua?1.3:1), rho[(i+nt)%5]) : {b:MOTOR[id].b, s:MOTOR[id].s};
  const o = {mesin:me, ban:L.basah && n > 2 ? 'hujan' : 'standar'}, buat = st => spek(id, lvRata(n), st, L, o);
  return {id, me, o, buat, n, st:potong('st'+trek+kelas+i, () => setelOto(buat, L.jarak, MOTOR[id].rol))};
}
function acuLawan(trek, kelas, ban) { return potong('acu5'+trek+kelas, () => { const L = LINTASAN[trek], K = KELAS[kelas], nk = Object.keys(KELAS).indexOf(kelas), patokan = nk < 3 ? 'jago' : nk === 3 ? 'lanang' : 'kilat', f = q => spek(patokan, lvRata(5), q, L, {mesin:rakit(K.rakit || K.cc, 1), ban}); return perkiraan(f(setelOto(f, L.jarak)), L.jarak).t; }); }
function lawanKelas(trek, kelas) {
  if (kelas === 'pro' || kelas === 'fuel') return simpanLawan[trek+kelas] || (simpanLawan[trek+kelas] = lawanPro(trek, kelas === 'fuel'));
  const kunci = trek+kelas; if (simpanLawan[kunci]) return simpanLawan[kunci];
  const L = LINTASAN[trek], K = KELAS[kelas], nt = Object.keys(LINTASAN).indexOf(trek), nk = Object.keys(KELAS).indexOf(kelas), telat = [.72,.64,.58,.55,.53];
  const D = [0,1,2,3,4].map(i => {
    const {id, me, o, buat, n, st} = bahanLawan(trek, kelas, i), p = buat(st), t = perkiraan(p, L.jarak).t;
    // dua lawan teratas diukur terhadap motor 4-tak yang pantas di kelas ini, supaya selalu bisa dikalahkan
    let tl = telat[i]; if (n === 5) tl = Math.max(tl, acuLawan(trek, kelas, o.ban) - t + tl);
    return {nama:NAMA[(nt*4 + nk*5 + i) % NAMA.length], id, lv:n, me, p, ban:o.ban, telat:tl, t};
  });
  // urutkan menurut waktu total: lawan berikutnya dan hadiah lebih besar selalu berarti lebih kencang
  D.sort((a,b) => (b.t+b.telat) - (a.t+a.telat));
  D.forEach((d,i) => { if (i) { const a = D[i-1], sela = a.t+a.telat - (d.t+d.telat); if (sela < .06) d.telat = Math.max(.3, d.telat - (.06-sela)); } d.hadiah = Math.round(K.hadiah*(.6+i*.32)*(.75+L.jarak/800)/50)*50; });
  return simpanLawan[kunci] = D;
}
// daftar langkah kecil untuk menyiapkan lawan satu trek dan kelas. Sesudah semuanya jalan, lawanKelas langsung selesai
const sudahLawan = (trek, kelas) => !!simpanLawan[trek+kelas];
function cicilLawan(trek, kelas) { if (sudahLawan(trek, kelas)) return []; const f = kelas === 'fuel';
  if (f || kelas === 'pro') { const nt = Object.keys(LINTASAN).indexOf(trek), L = LINTASAN[trek]; return [...['gahar_160','sangar_250_2t'].map(id => () => acuSatu(trek, f, id)), ...PRO.id.map((q,i) => () => potong('pro'+trek+f+i, () => samakan(racikPro(q[nt], trek, PRO.isi[i]/(MOTOR[q[nt]].dua ? 1.12 : 1), f), L.jarak, acuPro(trek, f)*PRO.lambat[i]))), () => lawanKelas(trek, kelas)]; }
  return [...[0,1,2,3,4].map(i => () => bahanLawan(trek, kelas, i)), () => acuLawan(trek, kelas, LINTASAN[trek].basah ? 'hujan' : 'standar'), () => lawanKelas(trek, kelas)]; }
// ---------- musim: lima babak, satu bos di tiap lintasan ----------
const BOS = ['Mang Gaspol','Ratu Kopling','Juragan Hujan','Kapten Pasir','Raja Malam'];
const kelasMusim = n => Object.keys(KELAS)[Math.min(5, n-1)]; // mulai musim 6: Drag Pro
const biayaMusim = n => 500*Math.min(n, 12), hadiahMusim = n => 15000 + 15000*Math.min(n, 12);
const simpanBos = {};
function bosMusim(n, babak) {
  const kunci = n+'-'+babak; if (simpanBos[kunci]) return simpanBos[kunci];
  const trek = Object.keys(LINTASAN)[babak], kelas = kelasMusim(n), L = LINTASAN[trek], K = KELAS[kelas], lv = Math.min(5, 2+n), nk = Object.keys(KELAS).indexOf(kelas), cc = K.rakit || K.cc;
  if (kelas === 'pro') { const id = ['gahar_160','sangar_250_2t','tajam_160','raja_250','sangar_250_2t'][(babak + n) % 5], {p, t} = samakan(racikPro(id, trek), L.jarak, acuPro(trek)*(1.012 - .003*Math.min(5, n-6)));
    return simpanBos[kunci] = {nama:BOS[babak], id, lv:5, me:{b:p.b, s:p.s}, p, ban:L.basah ? 'hujan' : 'standar', telat:Math.max(.12, .2 - .01*(n-6)), t, trek, kelas, rebah:p.rebah, turbo:!!p.turbo, hadiah:Math.round(K.hadiah*(1.6+babak*.25)/50)*50}; }
  const pilihan = [['lincah','cempreng','gesit_125','sepuh','klasik'],['jago','gembul','lumpur','asap','bongsor'],['tajam_160','jago','lumpur','gahar_160','lanang'],['kilat','gahar_160','lanang','ngebul','raja_250'],['raja_250','kilat','sangar_250_2t','lanang','raja_250']][nk], id = pilihan[(babak + n) % 5];
  const ban = L.basah ? 'hujan' : 'standar', bal = Object.fromEntries(BALAP_BOS.slice(0, Math.max(0, n-4)).map(k => [k,1]));
  const rapi = (m, o) => { const f = st => spek(m, lvRata(lv), st, L, {ban, ...o}); return f(setelOto(f, L.jarak, MOTOR[m].rol)); };
  const me = rakit(cc*.995/(MOTOR[id].dua?1.3:1), 1.04), p = rapi(id, {mesin:me, balap:bal}), t = perkiraan(p, L.jarak).t;
  const a = perkiraan(rapi(nk < 3 ? 'jago' : nk === 3 ? 'lanang' : 'kilat', {mesin:rakit(cc, 1)}), L.jarak).t, telat = Math.max(.22, a - t + .5 - .025*Math.min(n, 8) - babak*.01);
  return simpanBos[kunci] = {nama:BOS[babak], id, lv, me, p, ban, telat, t, trek, kelas, hadiah:Math.round(K.hadiah*(1.6+babak*.25)/50)*50};
}
if (typeof module !== 'undefined') module.exports = {cicilLawan,sudahLawan,_u:{mulaiOto,langkah,otomatis,olengLangkah},ALIAS,WATAK,peluangJatuh,peluangPutus,olengLangkah,BALAP,BALAP_BOS,balapUntuk,namaBalap,enamGigi,acuPro,REBAH,hargaBalap,bosMusim,hadiahMusim,biayaMusim,BAN,MOTOR,PART,KAKI,LINTASAN,KELAS,spek,perkiraan,lvRata,hargaPart,rakit,setelOto,lawanKelas,isiCc,ccKelas};
