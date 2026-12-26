{
const $=i=>document.getElementById(i), esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const rb=n=>Math.round(n).toLocaleString('id-ID'), dt2=n=>n.toFixed(2).replace('.',',');
const KUNCI='raja-trek-malam-1';
const WARNA=['#d81e2c','#ff7a1a','#ffd21f','#35a853','#12b5b0','#1f5fd0','#7a3fc4','#ff6fa8','#f4f1e8','#1e2024'];
const VELG={pabrik:['Bawaan pabrik',0],jari:['Jari-jari',0],palang:['Palang lima',1200],cabang:['Cabang tiga',2000],palang3:['Palang tiga',1500],palang6:['Palang enam',1800],bintang:['Bintang sepuluh',2600],cakram:['Cakram penuh',3500]};
const SHOCKB={pabrik:['Bawaan pabrik',0],tabung:['Tabung gas',4500],ganda:['Kiri dan kanan',2500],gandatabung:['Kiri dan kanan, tabung gas',6500]}, GARPU={pabrik:['Bawaan pabrik',0],karet:['Karet pelindung',800],usd:['Terbalik (upside down)',7500]};
const pilihanShock=j=>MATIC.includes(j)&&!['bongsor','tajam_160'].includes(j)?Object.keys(SHOCKB):['pabrik','tabung'];
// kg yang hilang dari bodi yang dicopot, dan selisih berat sistem rem terhadap bawaan pabrik
const bukaKg=r=>{const c=copot(r);return Object.keys(COPOT).reduce((a,k)=>a+(c[k]&&adaBagian(r.jenis,k)?COPOT[k][1]:0),0)}, remKg=r=>REM[rem(r).jenis][1]-REM[remPabrik(r.jenis)][1];
function adaBagian(j,k){ const M=typeof Rangka3D!=='undefined'&&Rangka3D.MODEL[j]; if(k==='kaca')return ['bongsor','tajam_160','ngebul','kilat','raja_250','sangar_250_2t'].includes(j); if(k==='behel')return !M||!!M.behel; if(k==='batok')return !M||M.bagian.some(b=>b.ke==='kemudi'); if(k==='depan')return j!=='asap'; return true }
const tampil=(j,cat,aksen,livery='garis',jari)=>({jenis:j,cat,aksen,velg:jari?'jari':'pabrik',warnaVelg:jari?'#f4f1e8':'#1e2024',jok:'#1e2024',livery,bodi:'lengkap',setang:'tinggi',neon:'mati',ban:'standar',ceper:'tidak',plat:'B 201 M',helm:'#ffd21f',baju:'#d81e2c'});
const DASAR={cempreng:tampil('cempreng','#d81e2c','#f4f1e8'),gembul:tampil('gembul','#f4f1e8','#d81e2c'),sepuh:tampil('sepuh','#35a853','#f4f1e8','polos',1),lincah:tampil('lincah','#ff7a1a','#1e2024'),klasik:{...tampil('klasik','#f6d9c4','#d81e2c','polos'),jok:'#8a4b2c',warnaVelg:'#f4f1e8'},ngebul:tampil('ngebul','#7a3fc4','#f4f1e8'),jago:tampil('jago','#1f5fd0','#f4f1e8'),lumpur:tampil('lumpur','#35a853','#f4f1e8','polos',1),bongsor:tampil('bongsor','#1e2024','#d81e2c','polos'),asap:tampil('asap','#1f5fd0','#f4f1e8','garis',1),lanang:tampil('lanang','#d81e2c','#1e2024','polos'),kilat:tampil('kilat','#1f5fd0','#f4f1e8'),gesit_125:tampil('gesit_125','#12b5b0','#f4f1e8','polos'),tajam_160:tampil('tajam_160','#ffd21f','#1e2024','polos'),gahar_160:tampil('gahar_160','#1f5fd0','#ff7a1a','polos'),raja_250:tampil('raja_250','#d81e2c','#f4f1e8','polos'),sangar_250_2t:tampil('sangar_250_2t','#f4f1e8','#7a3fc4','garis')};
const GAYA={
  standar:['Standar pabrik',null],
  harian:['Harian rapi',{velg:'pabrik',warnaVelg:'#ffd21f',ban:'standar',ceper:'ya',bodi:'lengkap',setang:'tinggi'}],
  thailook:['Thailook',{velg:'jari',warnaVelg:'#ff6fa8',ban:'cacing',ceper:'ya',bodi:'lengkap',setang:'jepit',livery:'polos',jok:'#f4f1e8'}],
  herex:['Herex',{velg:'jari',warnaVelg:'#ffd21f',ban:'cacing',ceper:'tidak',bodi:'lengkap',setang:'jepit',livery:'garis'}],
  drag:['Drag 201',{velg:'jari',warnaVelg:'#d81e2c',ban:'cacing',ceper:'ya',bodi:'lepas',setang:'jepit',livery:'kilat'}]};
const RISIKO={mati:['Mati','Motor tidak pernah oleng atau rusak di trek.'],ringan:['Ringan','Motor bisa oleng dan brebet, tapi tidak jatuh atau mogok.'],nyata:['Realistis','Motor bisa jatuh, mogok, dan V-belt atau rantai bisa putus. Lawan juga bisa.']};
const baruSimpan=()=>({v:4,risiko:'nyata',rekorLama:{},musim:{n:1,babak:0,sabuk:0},riwayat:[],racikan:[],harian:null,sandbox:false,lain:null,koin:3000,motor:'cempreng',punya:{cempreng:unit('cempreng')},kelas:'k130',sulit:'normal',grafis:'ultra',rk:1,kamera:'kejar',miring:{on:false,mode:'wheelie',mati:4},trek:'kampung',menang:{},rekor:{},hantu:{},santai:true,suara:true,item:{}});
const mesinAwal=j=>({mesin:{b:MOTOR[j].b,s:MOTOR[j].s},beli:{b:[],s:[]}});
function unit(j){return {lv:{},...mesinAwal(j),setel:{akhir:1,rapat:0},rupa:{...DASAR[j]}}}
let S=baruSimpan(), tab='balap';
let pindah=false, pindah4=false;
const pasang=o=>{ if(!(o&&o.punya&&o.punya[o.motor]))return; const lama=!o.v; S=Object.assign(baruSimpan(),o);
  // simpanan versi lama: tingkat bore up menjadi ukuran piston, rekor lama tidak sebanding lagi
  for(const [j,u] of Object.entries(S.punya)) if(!u.mesin){Object.assign(u,mesinAwal(j));const n=u.lv.bore||0;delete u.lv.bore;if(n){const p=PISTON.filter(x=>x>MOTOR[j].b).slice(0,n);u.beli.b=p;u.mesin.b=p[p.length-1]}}
  if(lama){S.menang={};S.rekor={};S.hantu={};const me=S.punya[S.motor].mesin;S.kelas=kelasDari(S.motor,isiCc(me.b,me.s));pindah=true}
  if((o.v||0)<3){S.rekor={};S.hantu={};pindah=true}
  if((o.v||0)<4){naikV4(S);if(S.lain&&(S.lain.v||0)<4)S.lain=naikV4({...baruSimpan(),...S.lain});if((o.v||0)===3)pindah4=true} };
// versi 4: watak rangka mengubah waktu tempuh, jadi rekor lama disimpan terpisah dan tidak diadu lagi
function naikV4(o){ o.rekorLama={...o.rekor};o.rekor={};o.hantu={};o.v=4;return o }
let adaLokal=false;
try{const o=JSON.parse(localStorage.getItem(KUNCI));if(o){pasang(o);adaLokal=true}}catch(e){}
if(!S.rk){S.rk=1;if(S.grafis==='tinggi')S.grafis='ultra'} // sekali saja: yang memakai 3D tinggi naik ke Rata kanan
let ubahAwal=S.ubah||0; // waktu simpanan saat dimuat, sebelum disentuh apa pun
const simpan=()=>{S.ubah=Date.now();const j=JSON.stringify(S);try{localStorage.setItem(KUNCI,j)}catch(e){} if(window.Wadah)Wadah.simpan(KUNCI,j); kirimNanti()};
const JAM_DINGIN=40000; // mesin mendingin separuh kira-kira tiap 28 detik
const suhuKini=u=>u.panas?85+(u.panas.t-85)*Math.exp(-(Date.now()-u.panas.at)/JAM_DINGIN):85;
const opsi=(u,nyata)=>({mesin:u.mesin,kaki:u.kaki,enteng:enteng(u),buka:bukaKg(u.rupa),redam:/tabung/.test(u.rupa.shockB||''),ban:u.rupa.ban,ceper:u.rupa.ceper,cr:u.cr||0,nitro:u.nitro,...((u.lv.knalpot||0)>1?{leher:u.leher,silenser:u.silenser}:{}),balap:u.balap,...(nyata?{aus:u.aus??1,bengkok:u.bengkok||0,suhu:suhuKini(u),kampas:u.kampas??1}:{})});
const U=()=>S.punya[S.motor], enteng=u=>+(bukaKg(u.rupa)-remKg(u.rupa)).toFixed(2);
// Gir otomatis (bawaan menyala): selalu dicari ulang untuk mesin, part, dan jarak yang dipakai
const simpanGir=new Map();
function girOto(j,u,lv,L,jarak){const k=[j,JSON.stringify(lv),JSON.stringify(opsi(u)),L.nama||L,jarak].join('|');if(!simpanGir.has(k)){if(simpanGir.size>400)simpanGir.clear();simpanGir.set(k,setelOto(st=>tanpaNos(spek(j,lv,st,L,opsi(u))),jarak,MOTOR[j].rol))}return simpanGir.get(k)}
const gir=(j,u,lv,L,jarak)=>u.oto===false?u.setel:girOto(j,u,lv,L,jarak);
const spekKu=(L=1,lv,jarak=201,nyata)=>spek(S.motor,lv||U().lv,gir(S.motor,U(),lv||U().lv,L,jarak),L,opsi(U(),nyata));
const ccKu=()=>isiCc(U().mesin.b,U().mesin.s), mmm=n=>String(n).replace('.',','), ukuranMesin=(b,s)=>`${mmm(b)} x ${mmm(s)} mm`;
const setara=(id,cc)=>MOTOR[id].dua?` 2-tak, setara ${rb(ccKelas(id,cc))} cc`:'';
const tanpaNos=p=>(p.nos=0,p);
const rupaKu=()=>({...U().rupa,silenser:U().silenser,kaki:{...KAKI,...U().kaki},knalpot:U().lv.knalpot||0});

const teksCadangan=()=>JSON.stringify({game:'raja-trek-malam',versi:4,dibuat:new Date().toISOString(),data:S});
// data dari luar disaring: hanya angka, pilihan, dan warna yang dikenal
function bersihkan(o,dalam){ if(o&&typeof o==='object'&&o.punya&&typeof o.punya==='object')o={...o,motor:ALIAS[o.motor]||o.motor,punya:Object.fromEntries(Object.entries(o.punya).map(([k,u])=>[ALIAS[k]||k,u]))}; if(!o||typeof o!=='object'||!o.punya||!MOTOR[o.motor]||!o.punya[o.motor])return null; const A=(v,d,a=-1e9,b=1e9)=>typeof v==='number'&&isFinite(v)?Math.min(b,Math.max(a,v)):d, d=baruSimpan(); d.punya={};
  for(const j of Object.keys(MOTOR)){const u=o.punya[j];if(!u)continue;const n=unit(j),M=MOTOR[j]; for(const k of Object.keys(PART))if(u.lv&&u.lv[k])n.lv[k]=Math.round(A(u.lv[k],0,0,MAKS)); if(u.mesin)n.mesin={b:A(u.mesin.b,M.b,M.b,PISTON.at(-1)),s:A(u.mesin.s,M.s,M.s,LANGKAH.at(-1))}; for(const k of['b','s'])n.beli[k]=(u.beli&&Array.isArray(u.beli[k])?u.beli[k]:[]).filter(x=>(k==='b'?PISTON:LANGKAH).includes(x));
    if(u.setel)for(const k of['akhir','rapat','roller','per','sentri'])if(k in u.setel)n.setel[k]=A(u.setel[k],k==='akhir'?1:0,-1,22); if(u.oto===false)n.oto=false; if(u.kaki)n.kaki={mount:A(u.kaki.mount,0,0,15),tinggi:A(u.kaki.tinggi,0,-5,6),keras:A(u.kaki.keras,5,1,10)}; if(u.cr)n.cr=A(u.cr,0,0,15); if(LEHER[u.leher])n.leher=u.leher;if(SILENSER[u.silenser])n.silenser=u.silenser;if(NITRO[u.nitro])n.nitro=u.nitro; n.kampas=A(u.kampas,1,0,1);n.aus=A(u.aus,1,0,1);for(const w of['balap','balapMilik'])if(u[w])for(const k in BALAP)if(u[w][k])(n[w]=n[w]||{})[k]=1;if(u.milik)for(const k in PART)if(u.milik[k])(n.milik=n.milik||{})[k]=Math.round(A(u.milik[k],0,0,MAKS));n.rusak=!!u.rusak;n.tali=A(u.tali,1,0,1);n.busi=A(u.busi,1,0,1);n.bengkok=A(u.bengkok,0,0,1);
    for(const [k,v] of Object.entries(u.rupa||{}))if(typeof v==='string'&&/^[#\w .-]{1,14}$/.test(v))n.rupa[k]=v; n.rupa.jenis=j; d.punya[j]=n}
  d.motor=o.motor;d.koin=Math.round(A(o.koin,3000,0,1e12));d.piala=A(o.piala,0,0);if(o.musim)d.musim={n:Math.round(A(o.musim.n,1,1,999)),babak:Math.round(A(o.musim.babak,0,0,4)),sabuk:Math.round(A(o.musim.sabuk,0,0,999))};if(!dalam&&Array.isArray(o.racikan))d.racikan=o.racikan.slice(0,10).map(x=>{const j=x&&(ALIAS[x.j]||x.j),n=j&&bersihkan({v:4,motor:j,punya:{[j]:x.u}},true);return n&&{n:String(x.n||'').slice(0,20),j,u:n.punya[j]}}).filter(Boolean);if(Array.isArray(o.riwayat))d.riwayat=o.riwayat.filter(x=>Array.isArray(x)&&LINTASAN[x[1]]&&MOTOR[x[2]]).slice(0,30).map(x=>[A(x[0],0,0,1e15),x[1],x[2],A(x[3],0),String(x[4]||'').slice(0,24),A(x[5],0),A(x[6],0,-1,1),A(x[7],0)]);d.sandbox=!!o.sandbox;if(LINTASAN[o.trek])d.trek=o.trek;if(KELAS[o.kelas])d.kelas=o.kelas;if(SULIT[o.sulit])d.sulit=o.sulit;if(RISIKO[o.risiko])d.risiko=o.risiko;d.santai=o.santai!==false;if(o.miring)d.miring={on:!!o.miring.on,mode:o.miring.mode==='kamera'?'kamera':'wheelie',mati:A(o.miring.mati,4,3,5)};d.suara=o.suara!==false;
  for(const t of Object.keys(LINTASAN)){for(const k of Object.keys(KELAS)){const m=o.menang&&o.menang[t+'-'+k];if(m)d.menang[t+'-'+k]=Math.round(A(m,0,0,5))} const RL=(o.v||0)<4?o.rekor:o.rekorLama;if(RL&&RL[t])d.rekorLama[t]=A(RL[t],99,1,99); if((o.v||0)<4)continue; if(o.rekor&&o.rekor[t])d.rekor[t]=A(o.rekor[t],99,1,99); if(o.hantu&&Array.isArray(o.hantu[t]))d.hantu[t]=o.hantu[t].map(x=>A(x,0,0,900)).slice(0,900)}
  for(const k of [...Object.keys(VELG),...Object.keys(SHOCKB).map(x=>'sb_'+x),...Object.keys(GARPU).map(x=>'gd_'+x)])if(o.item&&o.item[k])d.item[k]=1; if(!dalam&&o.lain)d.lain=bersihkan(o.lain,true); return d }

// ---------- simpanan di akun ----------
// Aturan: tidak menulis ke akun sebelum isinya terbaca, supaya simpanan kosong tidak menimpa yang lama.
let awan=null, awanSiap=false, awanJeda=0, awanSibuk=false, awanLagi=false, status='peramban', pilihan=null;
async function kirim(){ clearTimeout(awanJeda);awanJeda=0; if(!awanSiap)return; if(awanSibuk){awanLagi=true;return} awanSibuk=true;
  try{await awan.set({isi:JSON.stringify(S),ubah:S.ubah||0});status='akun'}catch(e){status='gagal'} awanSibuk=false; if(awanLagi){awanLagi=false;kirimNanti()} }
function kirimNanti(){ if(awanSiap&&!awanJeda)awanJeda=setTimeout(kirim,1500) }
const batas=(p,ms)=>Promise.race([p,new Promise((_,x)=>setTimeout(()=>x(new Error('lama')),ms))]);
const ringkas=o=>`${Object.keys(o.punya).length} motor, ${rb(o.koin)} koin, terakhir memakai ${MOTOR[o.motor].nama} ${rb(o.punya[o.motor].mesin?isiCc(o.punya[o.motor].mesin.b,o.punya[o.motor].mesin.s):isiCc(MOTOR[o.motor].b,MOTOR[o.motor].s))} cc`;
const tenang=f=>{ if(R||!$('dunia').hidden||!$('dlg').hidden)setTimeout(()=>tenang(f),700);else f() };
function pakaiAkun(o){ try{localStorage.setItem(KUNCI+'-cadangan',JSON.stringify(S))}catch(e){} pasang(o);awanSiap=true;status='akun';try{localStorage.setItem(KUNCI,JSON.stringify(S))}catch(e){} gambar(); sambut() }
async function hubungkan(){
  const ubahMuat=ubahAwal, punyaLokal=adaLokal;
  try{
    if(!window.claude?.use)return; const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]); if(!db||!user)return;
    const id=await batas(user.id(),15000); if(!id)return;
    awan=db.doc('data/users/'+id+'/simpanan');
    const sn=await batas(awan.get(),15000); if(sn.metadata?.fromCache)throw new Error('belum pasti');
    const o=sn.exists?JSON.parse(sn.data().isi):null;
    if(!o||!o.punya||!o.punya[o.motor]){awanSiap=true;S.ubah=S.ubah||Date.now();kirim();return}
    if(!punyaLokal||(ubahMuat&&(o.ubah||0)>ubahMuat)){tenang(()=>pakaiAkun(o));return}
    if(ubahMuat){awanSiap=true;status='akun';if((S.ubah||0)>(o.ubah||0))kirimNanti();return}
    // simpanan di sini berasal dari sebelum ada penyimpanan akun: biarkan pemain memilih
    tenang(()=>{pilihan=o;dialog(`<h2>Ada dua simpanan</h2><p>Pilih yang mau dilanjutkan.</p><p><b>Di akun:</b> ${ringkas(o)}.</p><p><b>Di perangkat ini:</b> ${ringkas(S)}.</p><div class="pil"><button data-a="pilihSimpan" data-v="akun">Pakai yang di akun</button><button data-a="pilihSimpan" data-v="sini">Pakai yang di sini</button></div>`)});
  }catch(e){status='gagal';setTimeout(()=>{if(!awanSiap&&!pilihan)hubungkan()},30000)}
}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&awanJeda)kirim()});

// ---------- bengkel ----------
function kanvas(el){const r=el.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1),w=Math.round(r.width*d),h=Math.round(r.height*d);if(el.width!==w||el.height!==h){el.width=w;el.height=h}const c=el.getContext('2d');c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,r.width,r.height);return [c,r.width,r.height]}
const pakai3D=()=>S.grafis!=='2d'&&typeof THREE!=='undefined'&&Tiga.siap;
function lukis(){ if($('garasi').offsetHeight<10||!$('balap').hidden||!$('dunia').hidden)return; {const a=$('pentas').getBoundingClientRect(),b=$('sisi').getBoundingClientRect();pan2D=Tiga.panel=b.top<a.bottom-40&&b.left>a.left+100?a.right-b.left:0} const tg=pakai3D()&&Tiga.bengkel($('ruang'),rupaKu());
  $('garasi').style.visibility=tg?'hidden':'visible'; { const l=tg?Motor3D.label(S.motor):''; if(l)$('jn').dataset.l=l; } if(tg)$('petunjuk').textContent='Geser untuk memutar'; $('petunjuk').hidden=!tg&&(S.grafis==='2d'||gagal3D); if(tg)return; const [c,w,h]=kanvas($('garasi')); bengkel(c,w-pan2D,h,rupaKu()); }
let gagal3D=false, pan2D=0;
const TAB={balap:'Balap',musim:'Musim',mesin:'Mesin',setel:'Setelan',rupa:'Tampilan',motor:'Motor'};
const IKON={balap:'M5 21V4M5 5c4-2.5 7 2.5 14 0v9c-7 2.5-10-2.5-14 0',musim:'M7 4h10v5a5 5 0 0 1-10 0zM7 6H4c0 3 1 5 3.6 5M17 6h3c0 3-1 5-3.6 5M12 14v4M8 20h8',mesin:'M8 4h8l1 4H7zM7 8h10v4H7zM12 12v3M9 18a3 3 0 1 0 6 0a3 3 0 1 0-6 0',setel:'M5 4v16M12 4v16M19 4v16M3 9h4M10 15h4M17 7h4',rupa:'M4 20c4 0 5-1.5 5-4l9.5-11.5 1.5 1.5L9 16M6 15.5l3.500.8',motor:'M2.500 16a3.500 3.500 0 1 0 7 0a3.500 3.500 0 1 0-7 0M14.500 16a3.500 3.500 0 1 0 7 0a3.500 3.500 0 1 0-7 0M6 16l3-5h6l3 5M15 11l-1.500-4H17'};
const batangStat=(n,v,t)=>`<div class="st">${n}<i style="--w:${Math.round(Math.min(1,Math.max(.04,v))*100)}%"></i><b class="angka">${t}</b></div>`;
function kepala(){
  const M=MOTOR[S.motor],p=spekKu(),e=perkiraan(p,201);
  $('koin').textContent=rb(S.koin);$('koin').title=rb(S.koin)+' koin'; $('modeS').hidden=!S.sandbox; $('nm').textContent=M.nama; $('jn').textContent=`${M.jenis.split(',')[0]} · ${rb(ccKu())} cc`;
  $('et').textContent=dt2(e.t)+' dtk'; $('hp').textContent=`201 m · ${p.hp.toFixed(1).replace('.',',')} dk · ${rb(p.m-58)} kg`;
  { const f=perkiraan(p,800),k=p.m-58; $('nilai').textContent='Rating '+rb(Math.round(9000/e.t)); $('stat').innerHTML=batangStat('Kecepatan',f.v/260,rb(f.v)+' km/jam')+batangStat('Akselerasi',(15-e.t)/9.500,dt2(e.t)+' dtk')+batangStat('Tenaga',p.hp/90,p.hp.toFixed(1).replace('.',',')+' dk')+batangStat('Ringan',(190-k)/125,rb(k)+' kg'); }
  $('tab').innerHTML=Object.entries(TAB).map(([k,v])=>`<button role="tab" aria-selected="${k===(tab==='uji'?'mesin':tab==='racik'?'balap':tab)}" data-a="tab" data-v="${k}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${IKON[k]}"/></svg>${v}</button>`).join('');
}
const pil=(a,v,t,on,x='')=>`<button data-a="${a}" data-v="${v}" aria-pressed="${on}" ${x}>${t}</button>`;
const terap=(k,n,o,v,q)=>`<fieldset><legend>${n}</legend><div class="pil">${Object.entries(o).map(([i,x])=>pil('unit',k+':'+i,(MOTOR[S.motor].dua&&x.dua)||x.nama,(v||Object.keys(o)[0])===i)).join('')}</div>${q||''}</fieldset>`;
function racikan(){ const u=U(),M=MOTOR[S.motor],p=spekKu(),n=suhuKini(u),k=u.kampas??1,bs=biayaServis();
  return `<label class="g"><span><b>Kompresi (paking head)</b> <span id="k-cr"></span></span><input type="range" id="cr" min="${(M.cr-1).toFixed(1)}" max="${M.dua?10.5:14.5}" step=".1" value="${p.cr.toFixed(1)}"><small id="t-cr"></small></label>${u.cr?'<button data-a="crOto">Pakai kompresi aman otomatis</button>':''}`+
  ((u.lv.knalpot||0)>1?terap('leher',M.dua?'Perut knalpot':'Leher knalpot',LEHER,u.leher,`<p>${M.dua?'Perut gendut':'Leher bertingkat'}: tenaga bawah dan tengah lebih padat.</p>`)+terap('silenser','Silenser',SILENSER,u.silenser,'<p>Bebas hambatan: tenaga pindah ke putaran atas dan suaranya lebih galak.</p>'):'<p>Pilihan leher dan silenser terbuka mulai knalpot tingkat 2.</p>')+
  (u.lv.nitro?terap('nitro','Jenis nitro',NITRO,u.nitro,`<p>${NITRO[u.nitro||'kering'].ket}</p>`):'')+
  `<div class="brs"><div><h3>Kondisi</h3><p>Suhu mesin ${rb(n)} °C${n>105?', tenaga turun '+((n-100)*.14).toFixed(1).replace('.',',')+'%. Tunggu sebentar supaya dingin':''}.</p><p>${M.cvt?'Kampas ganda':'Kampas kopling'} ${rb(k*100)}%${k<.5?', mulai gosong dan selip':''}. Ban ${rb((u.aus??1)*100)}%${(u.aus??1)<.5?', mulai licin':''}. ${namaTali()} ${rb((u.tali??1)*100)}%${(u.tali??1)<.4?`, <b style="color:#ffb3a8">risiko putus ${rb(peluangPutus(u.tali)*100)}% tiap balapan</b>`:''}. Busi ${rb((u.busi??1)*100)}%${(u.busi??1)<.4?', bisa brebet':''}.${u.bengkok?` <b style="color:#ffb3a8">Rangka bengkok ${rb(u.bengkok*100)}% karena jatuh, motor gampang oleng.</b>`:''}${u.rusak?' <b style="color:#ffb3a8">Piston bolong, motor tidak bisa balap.</b>':''}</p></div>${k<.97||(u.aus??1)<.95||u.rusak||(u.tali??1)<.95||(u.busi??1)<.95||u.bengkok?`<button class="kun" data-a="servis" ${S.koin<bs?'disabled':''}>Servis · ${rb(bs)}</button>`:''}</div>` }
const namaTali=(id=S.motor)=>MOTOR[id].cvt?'V-belt':'Rantai';
const biayaServis=()=>{const u=U(),h=hargaPart('kopling',0,S.motor);return Math.round(((1-(u.kampas??1))*h*.8+(1-(u.aus??1))*hargaPart('ban',1,S.motor)*1.6+(1-(u.tali??1))*hargaPart('rantai',1,S.motor)*1.2+(1-(u.busi??1))*300+(u.bengkok||0)*hargaPart('rangka',1,S.motor)*2+(u.rusak?h*2.5:0))/10)*10};
function tulisCr(){ const e=$('k-cr');if(!e)return;const p=spekKu(),K=p.cr-p.crAman;e.textContent=p.cr.toFixed(1).replace('.',',')+' : 1'+(U().cr?'':' (otomatis)');$('t-cr').textContent=K>1.5?`Bahaya: ${K.toFixed(1).replace('.',',')} di atas batas aman. Ngelitik parah dan piston bisa bolong.`:K>0?'Lewat batas aman: mulai ngelitik dan mesin cepat panas.':`Aman sampai ${p.crAman.toFixed(1).replace('.',',')} : 1. Makin tinggi makin bertenaga.` }
let bagian_='cat';
// ---------- lawan racikan sendiri: motor di garasi (k:) atau racikan yang disimpan (s:) ----------
let racikLawan=null, banding=null;
const calon=id=>{ const [t,x]=(id||'').split(':'); if(t==='s'){const r=S.racikan[+x];return r&&{id,j:r.j,u:r.u,nama:r.n}} const u=S.punya[x]; return u&&{id,j:x,u,nama:x===S.motor?'Kembaran '+MOTOR[x].nama:MOTOR[x].nama} };
const spekC=(c,L,jarak)=>spek(c.j,c.u.lv,gir(c.j,c.u,c.u.lv,L,jarak),L,opsi(c.u));
const rupaC=c=>({...c.u.rupa,silenser:c.u.silenser,kaki:{...KAKI,...c.u.kaki},knalpot:c.u.lv.knalpot||0});
const telatC=()=>({santai:.5,normal:.32,ganas:.2})[S.sulit];
const bulat2=n=>Math.round(n*100)/100;
const selisih=d=>Math.abs(d)<.005?'seimbang':`<b class="${d<0?'m':'x'}">${dt2(Math.abs(d))} dtk lebih ${d<0?'cepat':'lambat'}</b>`;
// ---------- target harian, riwayat, musim ----------
const TARGET={menang:['Menang 3 balapan',3,5000],start:['Start sempurna 2 kali',2,4000],matic:['Menang 2 kali memakai matic',2,5000],gigi:['Menang 2 kali memakai motor bergigi',2,5000],duel:['Menang duel spek sama',1,6000],rekor:['Pecahkan satu rekor lintasan',1,5000],jauh:['Tempuh 2.000 meter balapan',2000,4000],
  ...Object.fromEntries(Object.entries(LINTASAN).map(([k,l])=>['di_'+k,['Menang di '+l.nama,1,5000]]))};
const hariIni=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
function harian(){ const h=hariIni(); if(S.harian&&S.harian.tgl===h&&Array.isArray(S.harian.isi)&&S.harian.isi.every(x=>TARGET[x.k]))return S.harian; let b=[...h].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7); const ada=c=>Object.keys(S.punya).some(k=>!!MOTOR[k].cvt===c);
  const p=Object.keys(TARGET).filter(k=>k==='matic'?ada(true):k==='gigi'?ada(false):true),isi=[]; while(isi.length<3){b=(b*1103515245+12345)>>>0;const k=p.splice((b>>>8)%p.length,1)[0];if(k.startsWith('di_')&&isi.some(x=>x.k.startsWith('di_')))continue;isi.push({k,n:0})} return S.harian={tgl:h,isi} }
function catatTarget(r,baruR){ const H=harian(),dapat=[],M=r.menang&&r.d&&!r.d.hantu&&r.no!==-5,nilai={menang:M,start:r.startOk,matic:M&&r.p.cvt,gigi:M&&!r.p.cvt,duel:M&&r.no===-3,rekor:baruR,jauh:r.L.jarak}; for(const x of H.isi){const [t,n,h]=TARGET[x.k];if(x.n>=n)continue;const v=x.k.startsWith('di_')?M&&x.k==='di_'+S.trek:nilai[x.k];x.n=Math.min(n,x.n+Number(v||0));if(x.n>=n){S.koin+=h;dapat.push([t,h])}} return dapat }
let dynoLalu={};
const kurva=p=>{const a=[];for(let r=2000;r<=p.red;r+=200)a.push([r,torsi(p,r)*r/7121]);return a};
function dyno(){ const p=spekKu(),q=dynoLalu[S.motor]||tanpaNos(spek(S.motor,{},null,1)),a=kurva(p),b=kurva(q),lalu=!!dynoLalu[S.motor],mx=Math.max(p.red,q.red),my=Math.ceil(Math.max(p.hp,q.hp)*1.12/5)*5,X=r=>34+(r-2000)/(mx-2000)*296,Y=v=>128-v/my*112,g=k=>k.map((z,i)=>(i?'L':'M')+X(z[0]).toFixed(1)+' '+Y(Math.max(0,z[1])).toFixed(1)).join(''),n1=x=>x.toFixed(1).replace('.',','),sel=p.hp-q.hp;
  return `<div class="dyno"><h3>Dyno</h3><svg viewBox="0 0 340 150" role="img" aria-label="Grafik tenaga terhadap putaran mesin">${[0,.5,1].map(f=>`<path d="M34 ${Y(my*f)}H330" stroke="#3b4150"/><text x="29" y="${Y(my*f)+4}" text-anchor="end" fill="#b7d8d3" font-size="11">${mmm(my*f)}</text>`).join('')}${[4,8,12].filter(k=>k*1000<=mx).map(k=>`<text x="${X(k*1000)}" y="145" text-anchor="middle" fill="#b7d8d3" font-size="11">${k}.000</text>`).join('')}<path d="${g(b)}" fill="none" stroke="#aab1c2" stroke-width="2" stroke-dasharray="5 4"/><path d="${g(a)}" fill="none" stroke="#ffd21f" stroke-width="3"/><circle cx="${X(p.rpmHp)}" cy="${Y(p.hp)}" r="4" fill="#ffd21f"/></svg><p>Garis kuning: sekarang, ${n1(p.hp)} dk di ${rb(p.rpmHp)} rpm. Putus-putus: ${lalu?'sebelum ubahan terakhir':'standar pabrik'}, ${n1(q.hp)} dk${Math.abs(sel)>=.05?` (<b style="color:${sel>0?'#8ff0b0':'#ffb3a8'}">${sel>0?'+':'−'}${n1(Math.abs(sel))} dk</b>)`:''}.</p></div>` }
const infoRangka=(id,p)=>`Rangka kuat sampai ${rb(p.kuat)} cc${MOTOR[id].dua?' (setara 4-tak)':''}. ${p.liuk>0?`<strong style="color:#ffa193">Mesin ${rb(p.liuk*100)}% di atas batas: motor meliuk, traksi dan top speed turun.</strong>`:'Mesin masih dalam batas.'}`;
const naikGratis=(u,k)=>(u.lv[k]||0)<((u.milik||{})[k]||0), hargaNaik=(u,k,j=S.motor)=>naikGratis(u,k)?0:hargaPart(k,u.lv[k]||0,j), punyaBalap=(u,k)=>!!((u.balap&&u.balap[k])||(u.balapMilik&&u.balapMilik[k]));
// ---------- uji jalan otomatis dan saran mekanik ----------
const kunciUji=()=>{const u=U();return JSON.stringify([S.motor,S.trek,u.lv,opsi(u),u.oto===false?u.setel:0])};
const spekU=(u,L,x={})=>tanpaNos(spek(S.motor,u.lv,gir(S.motor,u,u.lv,L,L.jarak),L,{...opsi(u),...x}));
// bagian yang bisa bikin celaka di balapan berikutnya
const masalah=()=>{const u=U(),a=[];if(u.rusak)a.push('piston bolong');if((u.tali??1)<.4)a.push(`${namaTali()} ${rb(u.tali*100)}%, risiko putus ${rb(peluangPutus(u.tali)*100)}%`);if((u.busi??1)<.4)a.push(`busi ${rb(u.busi*100)}%, bisa brebet`);if((u.aus??1)<.4)a.push(`ban ${rb(u.aus*100)}%, licin dan gampang oleng`);if((u.kampas??1)<.3)a.push('kampas hampir habis');if(u.bengkok)a.push(`rangka bengkok ${rb(u.bengkok*100)}%`);if(suhuKini(u)>125)a.push(`mesin panas ${rb(suhuKini(u))} °C`);return a};
const kondisiKartu=()=>{const a=S.risiko==='mati'?[]:masalah(),b=biayaServis();return a.length?`<div class="brs"><div><h3>Cek dulu motormu</h3><p>${a.join('. ')}.</p></div>${b>0?`<button class="kun" data-a="servis" ${S.koin<b?'disabled':''}>Servis · ${rb(b)}</button>`:''}</div>`:''};
let hasilUji=null, hasilSaran=null, cariNo=0;
function ujiJalan(){ const L=LINTASAN[S.trek],u=U(),p=spekU(u,L),s=mulaiOto(p),dt=1/300,log=[],oper=[],q={selip:0,g:0}; let t=0,cat=0,nanti=null,g0=0,rp=0,rn=0,x0=0;
  while(s.x<L.jarak&&t<90){ const rl=s.rpm; x0=s.x; otomatis(p,s,dt); t+=dt; if(s.gigi!==g0){nanti={ke:s.gigi+1,dari:rl,x:s.x};g0=s.gigi} if(nanti&&s.jeda<=0){oper.push({...nanti,jadi:s.rpm});nanti=null} if(s.spin>.04)q.selip+=dt; q.g=Math.max(q.g,s.a); if(!q.ft60&&s.x>=18.29)q.ft60=t; if(!q.k60&&s.v>=16.667)q.k60=t; if(!q.k100&&s.v>=27.778)q.k100=t; if(q.ft60){rp+=s.rpm;rn++} if(s.x>=cat){log.push([s.x,s.v*3.6,s.rpm]);cat+=L.jarak/120} }
  log.push([s.x,s.v*3.6,s.rpm]);
  const e=(m,x)=>{const z={...(x?spekU(u,L,x):p)};if(m)m(z);return t-perkiraan(z,L.jarak,1/300).t}, M=MOTOR[S.motor], pn=k=>(u.lv[k]||0)>=MAKS, bl=u.balap||{}, saran=(...x)=>{const a=x.filter(Boolean);return a.length?'Coba '+(a.length>1?a.slice(0,-1).join(', ')+', atau '+a.at(-1):a[0])+'.':'Part untuk ini sudah penuh.'}, F=[
    ['Cengkeraman ban','kalau cengkeraman 20% lebih kuat',e(z=>z.mu*=1.2),saran((u.rupa.ban==='cacing'&&!L.basah)&&'ganti Ban cacing ke Ban harian',(L.basah&&u.rupa.ban!=='hujan')&&'Ban hujan',!pn('ban')&&'naikkan '+namaPart('ban',S.motor),!L.basah&&!bl.slick&&'Kompon slick','Carikan setelan tercepat di tab Setelan')],
    ['Roda depan terangkat','kalau roda depan 20% lebih susah terangkat',e(z=>z.aw*=1.2),'Coba mounting mesin lebih panjang, shock belakang diturunkan, atau suspensi ceper.'],
    ['Tenaga mesin','kalau tenaga naik 10%',e(z=>{z.T*=1.1;z.cap*=1.1;if(z.tahanBelt)z.tahanBelt*=1.1}),saran(['noken','karbu','knalpot','cdi'].some(k=>!pn(k))&&'naikkan '+['noken','karbu','knalpot','cdi'].filter(k=>!pn(k)).slice(0,2).map(k=>namaPart(k,S.motor)).join(' dan '),!bl.kruk&&'Kruk as balap','ukuran piston lain')],
    ['Bobot','kalau 10 kg lebih ringan',e(z=>z.m-=10),saran(!pn('rangka')&&'naikkan Rangka ringan',!bl.titan&&'Baut dan poros titanium',bukaKg(u.rupa)<.01&&'copot sebagian bodi')],
    ['Hambatan angin','kalau hambatan angin turun 20%',e(z=>z.cda*=.8),saran(!bl.aero&&'Paket angin',bukaKg(u.rupa)>.01&&'pasang lagi bodi yang dicopot',u.rupa.ceper!=='ya'&&'suspensi ceper')],
    ...(M.cvt?[]:[['Waktu oper gigi','kalau oper gigi tanpa jeda',e(z=>z.oper=.001),saran(!pn('kopling')&&'naikkan Kopling',!bl.cepat&&'Quickshifter')]]),
    ...(p.liuk>0?[['Rangka kebesaran mesin','kalau rangka kuat menahan mesin ini',e(null,{kaku:1}),`Mesinmu ${rb(p.liuk*100)}% di atas batas ${rb(p.kuat)} cc. ${pn('rangka')?'Kecilkan mesin.':'Naikkan Rangka ringan atau kecilkan mesin.'}`]]:[]),
    ...(p.knock>0?[['Ngelitik','kalau kompresi aman',e(z=>z.knock=0),'Turunkan kompresi di tab Mesin.']]:[]),
    ...(p.klep<p.red?[['Klep mengambang','kalau per klep kuat',e(z=>z.klep=1e9),'Naikkan noken as dan per klep.']]:[]),
    ...(u.oto===false?[['Gir setelan sendiri','kalau memakai gir otomatis',t-perkiraan(spekU({...u,oto:true},L),L.jarak,1/300).t,'Nyalakan Gir otomatis di tab Setelan.']]:[])].sort((a,b)=>b[2]-a[2]);
  q.risiko=S.risiko==='mati'?null:peluangJatuh(p,L.jarak,24);
  hasilUji={kunci:kunciUji(),t,v:s.v*3.6,q,log,oper,F,p,L,cvt:!!M.cvt,rp:rp/Math.max(1,rn)}; }
// semua ubahan tunggal yang mungkin dari racikan sekarang. pasang(u) mengubah racikan, dipakai untuk menghitung maupun memasang
function daftarSaran(){ const j=S.motor,u=U(),M=MOTOR[j],C=[],me=u.mesin,kl=KELAS[kelasDari(j,ccKu())],isi=(b,s)=>ccKelas(j,isiCc(b,s)),punya=(jn,x)=>x===M[jn]||u.beli[jn].includes(x),hrg=(b,s)=>['b','s'].reduce((a,jn)=>{const x=jn==='b'?b:s;return a+(punya(jn,x)?0:hargaMesin(j,jn,x))},0);
  for(const k in PART){ if(k==='nitro'||(u.lv[k]||0)>=MAKS)continue; const lv=u.lv[k]||0; C.push({n:`${namaPart(k,j)} ke tingkat ${lv+1}`,h:hargaNaik(u,k),f:v=>{v.lv[k]=lv+1}}) }
  for(const k in BALAP)if(!(u.balap&&u.balap[k]))C.push({n:M.cvt&&BALAP[k].cvt||BALAP[k].nama,h:punyaBalap(u,k)?0:hargaBalap(k,j),f:v=>{v.balap={...v.balap,[k]:1}}});
  { const Bs=[M.b,...PISTON.filter(x=>x>M.b+.5)],Ls=[M.s,...LANGKAH.filter(x=>x>M.s+.5)],cc0=ccKelas(j,ccKu()),kuat=spekKu().kuat,pas=[]; for(const b of Bs)for(const s of Ls){const c=isi(b,s);if(c<=kl.cc&&!(b===me.b&&s===me.s)&&s/b<1.45&&s/b>.7)pas.push([b,s,c])}
    const ambil=new Set(); for(const T of [cc0,cc0*.85,cc0*1.12,cc0*1.3,cc0*1.6,kuat,kl.cc<1e6?kl.cc:400]){pas.sort((a,b)=>Math.abs(a[2]-T)-Math.abs(b[2]-T));for(const q of pas.slice(0,4))ambil.add(q)}
    for(const [b,s] of ambil)C.push({mesin:1,n:`Piston ${mmm(b)} dan langkah ${mmm(s)} mm (${rb(isiCc(b,s))} cc)`,h:hrg(b,s),f:v=>{v.mesin={b,s};for(const [jn,x] of [['b',b],['s',s]])if(!punya(jn,x))v.beli[jn]=[...v.beli[jn],x]}}) }
  for(const k in BAN)if(k!==(u.rupa.ban||'standar'))C.push({n:BAN[k].nama,h:0,f:v=>{v.rupa.ban=k}});
  C.push({n:u.rupa.ceper==='ya'?'Suspensi normal':'Suspensi ceper',h:0,f:v=>{v.rupa.ceper=u.rupa.ceper==='ya'?'tidak':'ya'}});
  const buka=k=>v=>{const c=copot(v.rupa);for(const q in COPOT)v.rupa['x_'+q]=(k==='semua'?1:k==='pasang'?0:c[q])?'ya':'tidak';v.rupa.bodi='lengkap'}; if(bukaKg(u.rupa)<.01)C.push({n:'Copot semua bodi',h:0,f:buka('semua')}); else C.push({n:'Pasang semua bodi',h:0,f:buka('pasang')});
  if(remKg(u.rupa)>-.5&&rem(u.rupa).jenis!==pilihanRem(j)[0])C.push({n:`Rem ${REM[pilihanRem(j)[0]][0]}`,h:0,f:v=>{v.rupa.rem=pilihanRem(j)[0]}});
  if(u.cr)C.push({n:'Kompresi otomatis',h:0,f:v=>{v.cr=0}}); { const p=spekKu(),x=Math.floor(p.crAman*10)/10; if(x>p.cr+.05)C.push({n:`Kompresi ${mmm(x)} : 1, batas aman`,h:0,f:v=>{v.cr=x}}) }
  if((u.lv.knalpot||0)>1){ for(const [k,D] of [['leher',LEHER],['silenser',SILENSER]])for(const x in D)if(x!==(u[k]||'standar'))C.push({n:`${k==='leher'?(M.dua?D[x].dua:x==='step'?D[x].nama:'Leher knalpot standar'):'Silenser '+((M.dua&&D[x].dua)||D[x].nama).toLowerCase().replace('silenser ','')}`,h:0,f:v=>{v[k]=x}}) }
  if(u.oto===false)C.push({n:'Gir otomatis',h:0,f:v=>{v.oto=true}});
  C.push({n:'Setelan kaki-kaki tercepat',h:0,kaki:1}); return C }
const salinU=u=>JSON.parse(JSON.stringify(u));
function cariKaki(u,L){ const st=gir(S.motor,u,u.lv,L,L.jarak);let b=null;for(let mount=0;mount<=15;mount+=3)for(let tinggi=-5;tinggi<=6;tinggi+=1)for(const keras of[2,4,5,7,10]){const kk={mount,tinggi,keras},e=perkiraan(tanpaNos(spek(S.motor,u.lv,st,L,{...opsi(u),kaki:kk})),L.jarak,1/150).t;if(!b||e<b.e-.002)b={e,kk}}return b.kk }
async function cariSaran(){ const no=++cariNo,L=LINTASAN[S.trek],u=salinU(U()),C=daftarSaran(),e0=perkiraan(spekU(u,L),L.jarak).t,kunci=kunciUji(); hasilSaran={jalan:0,n:C.length}; gambar(); let t0=performance.now(); const H=[];
  for(let i=0;i<C.length;i++){ const c=C[i],v=salinU(u); if(c.kaki){const kk=cariKaki(v,L);c.f=w=>{w.kaki={...kk}}} c.f(v); c.d=e0-perkiraan(spekU(v,L),L.jarak).t; if(c.d>=.005)H.push(c); if(performance.now()-t0>30){hasilSaran.jalan=i+1;const m=$('majuS');if(m)m.style.width=(i+1)/C.length*100+'%';await new Promise(r=>setTimeout(r,0));if(no!==cariNo||tab!=='uji'){if(no===cariNo)hasilSaran=null;return}t0=performance.now()} }
  // ukuran mesin: cukup tiga yang terbaik supaya daftarnya tidak penuh
  H.sort((a,b)=>b.d-a.d); let m=0; hasilSaran={kunci,L,e0,H:H.filter(c=>!c.mesin||m++<3).slice(0,10)}; gambar() }
const HAL={
uji(){ const L=LINTASAN[S.trek],k=kunciUji(),H=hasilUji&&hasilUji.kunci===k?hasilUji:null,Q=hasilSaran,d=n=>dt2(n)+' dtk',kl=kelasDari(S.motor,ccKu());
    let isi=''; if(H){ const vm=Math.max(...H.log.map(a=>a[1]))*1.1,X=x=>34+x/H.L.jarak*296,Y=(v,m)=>128-v/m*112,jl=(i,m)=>H.log.map((a,n)=>(n?'L':'M')+X(a[0]).toFixed(1)+' '+Y(a[i],m).toFixed(1)).join(''),B=(n,v)=>`<div class="rw"><span>${n}</span><b class="angka">${v}</b></div>`;
      isi=`<div class="dyno"><h3>${H.L.nama}: ${d(H.t)}</h3><svg viewBox="0 0 340 150" role="img" aria-label="Kecepatan dan putaran mesin sepanjang trek">${[0,.5,1].map(f=>`<path d="M34 ${Y(vm*f,vm)}H330" stroke="#3b4150"/><text x="29" y="${Y(vm*f,vm)+4}" text-anchor="end" fill="#b7d8d3" font-size="11">${rb(vm*f)}</text>`).join('')}${[0,.5,1].map(f=>`<text x="${X(H.L.jarak*f)}" y="145" text-anchor="${f===1?'end':f?'middle':'start'}" fill="#b7d8d3" font-size="11">${rb(H.L.jarak*f)} m</text>`).join('')}<path d="${jl(2,H.p.red*1.1)}" fill="none" stroke="#aab1c2" stroke-width="1.6" stroke-dasharray="4 3"/><path d="${jl(1,vm)}" fill="none" stroke="#ffd21f" stroke-width="3"/></svg><p>Garis kuning: kecepatan dalam km/jam. Putus-putus: putaran mesin.</p></div>
      <div class="kot">${B('60 kaki (18,3 m)',d(H.q.ft60))}${B('0–60 km/jam',H.q.k60?d(H.q.k60):'tidak tercapai')}${B('0–100 km/jam',H.q.k100?d(H.q.k100):'tidak tercapai')}${B('Kecepatan di garis finis',rb(H.v)+' km/jam')}${B('Ban selip',d(H.q.selip))}${H.q.risiko?B('Risiko jatuh kalau gas penuh terus',rb(H.q.risiko.jatuh*100)+'%')+B('Oleng rata-rata terparah',rb(H.q.risiko.goyang*100)+'%'):''}${H.cvt?B('Rata-rata putaran setelah 60 kaki',rb(H.rp)+' rpm')+B('Putaran tenaga puncak',rb(H.p.rpmHp)+' rpm'):H.oper.map(o=>B(`Masuk gigi ${o.ke} di ${rb(o.x)} m`,`${rb(o.dari)} → ${rb(o.jadi)} rpm`)).join('')+(H.oper.length+1<H.p.g.length?B('Gigi yang tidak terpakai',H.p.g.length-1-H.oper.length):'')}</div>
      <h3>Yang paling menahan motormu</h3><div class="kot">${H.F.filter(f=>f[2]>=.005).slice(0,5).map((f,i)=>`<div class="rw"><b>${i+1}. ${f[0]}</b><b class="angka m">−${d(f[2])}</b><small style="grid-column:1/-1">Selisih ${f[1]}. ${f[3]}</small></div>`).join('')||'<p>Tidak ada yang menonjol.</p>'}</div>` }
    let sr=''; if(Q&&Q.n)sr=`<div class="kot" style="padding:12px 14px"><b role="status">Mencoba ${Q.n} ubahan…</b><div class="maju"><i id="majuS" style="width:${Q.jalan/Q.n*100}%"></i></div></div>`;
    else if(Q&&Q.kunci===k)sr=Q.H.length?Q.H.map((c,i)=>`<div class="brs"><div><h3>${c.n}</h3><p><b class="m" style="color:#8ff0b0">−${d(c.d)}</b> · ${c.h?rb(c.h)+' koin':'gratis'}</p></div><button class="kun" data-a="pasangSaran" data-v="${i}" ${c.h>S.koin?'disabled':''}>Pasang</button></div>`).join(''):`<p>Tidak ada ubahan tunggal yang lebih cepat di ${L.nama}. Untuk lintasan ini racikanmu sudah mentok.</p>`; else if(Q)sr='<p>Racikan atau lintasannya sudah berubah. Cari lagi untuk saran yang baru.</p>';
    return `<div class="pil"><button data-a="tab" data-v="mesin">Kembali ke Mesin</button></div><p><b>${MOTOR[S.motor].nama}</b> ${rb(ccKu())} cc, dijalankan pengendara otomatis tanpa nitro dalam kondisi segar.</p><fieldset><legend>Lintasan</legend><div class="pil">${Object.entries(LINTASAN).map(([k,l])=>pil('trek',k,`${l.nama} · ${l.jarak} m`,k===S.trek)).join('')}</div></fieldset>
    <div class="pil"><button class="uta" data-a="ujiJalan">${H?'Uji lagi':'Jalankan uji'}</button></div>${isi||(hasilUji?'<p>Racikan atau lintasannya sudah berubah. Jalankan uji lagi.</p>':'')}
    <h3>Saran mekanik</h3><p>Game mencoba ubahan satu per satu di ${L.nama}, lalu mengurutkan yang paling banyak memangkas waktu. ${kl==='bebas'?'Ukuran mesin bebas.':`Mesin dijaga tetap di kelas ${KELAS[kl].nama}.`}</p><div class="pil"><button class="kun" data-a="cariSaran" ${Q&&Q.n?'disabled':''}>Cari saran</button></div>${sr}` },
racik(){ const L=LINTASAN[S.trek],p0=spekKu(L,null,L.jarak),e0=perkiraan(p0,L.jarak).t,ini=c=>{const p=spekC(c,L,L.jarak),e=perkiraan(p,L.jarak).t;
      return `<div class="brs"><div><h3>${esc(c.nama)}</h3><p>${MOTOR[c.j].nama} · ${rb(p.cc)} cc · ${p.hp.toFixed(1).replace('.',',')} dk · ${rb(p.m-58)} kg</p><p>Potensi ${dt2(e)} dtk. Motormu ${c.id==='k:'+S.motor?'sama persis':selisih(bulat2(e0)-bulat2(e))}.</p></div><button class="uta" data-a="lawanRacik" data-v="${c.id}">Lawan</button><div class="pil" style="grid-column:1/-1"><button data-a="banding" data-v="${c.id}" aria-expanded="${banding===c.id}">${banding===c.id?'Tutup perbandingan':'Bandingkan di semua lintasan'}</button>${c.id[0]==='s'?`<button data-a="tanyaPasang" data-v="${c.id.slice(2)}" ${S.punya[c.j]?'':'disabled'}>Pasang ke motor</button><button data-a="hapusRacik" data-v="${c.id.slice(2)}">Hapus</button>`:''}</div>${banding===c.id?`<div style="grid-column:1/-1">${Object.values(LINTASAN).map(l=>{const a=perkiraan(spekKu(l,null,l.jarak),l.jarak),b=perkiraan(spekC(c,l,l.jarak),l.jarak);return `<div class="rw"><b>${l.nama}, ${l.jarak} m</b><b class="angka">${dt2(a.t)} lawan ${dt2(b.t)}</b><small>Ujung trek: ${rb(a.v)} lawan ${rb(b.v)} km/jam</small>${`<small style="text-align:right">${selisih(bulat2(a.t)-bulat2(b.t))}</small>`}</div>`}).join('')}<p>Angka kiri motormu, angka kanan ${esc(c.nama)}.</p></div>`:''}</div>`};
    return `<div class="pil"><button data-a="tab" data-v="balap">Kembali ke Balap</button></div><p>Kamu memakai <b>${MOTOR[S.motor].nama}</b> ${rb(ccKu())} cc, potensi ${dt2(e0)} dtk. Lawan dikendarai otomatis, dan nitro boleh dipakai kedua motor.</p>
    <fieldset><legend>Lintasan</legend><div class="pil">${Object.entries(LINTASAN).map(([k,l])=>pil('trek',k,`${l.nama} · ${l.jarak} m`,k===S.trek)).join('')}</div></fieldset>
    <fieldset><legend>Kelihaian lawan</legend><div class="pil">${Object.entries(SULIT).map(([k,q])=>pil('sulit',k,q.nama,k===S.sulit)).join('')}</div></fieldset><p>Reaksi start lawan ${dt2(telatC())} dtk.</p>
    <h3>Simpan racikan sekarang</h3><p>Simpan dulu, ubah mesin atau setelannya, lalu lawan versi yang tadi. Tersimpan ${S.racikan.length} dari 10.</p>
    <div class="brs"><input type="text" id="namaRacik" maxlength="20" placeholder="${esc(MOTOR[S.motor].nama+' '+rb(ccKu())+' cc')}" aria-label="Nama racikan"><button class="kun" data-a="simpanRacik" ${S.racikan.length>=10?'disabled':''}>Simpan</button></div>
    ${S.racikan.length?'<h3>Racikan tersimpan</h3>'+S.racikan.map((_,i)=>ini(calon('s:'+i))).join(''):''}
    <h3>Motor di garasi</h3>${Object.keys(S.punya).sort((a,b)=>(b===S.motor)-(a===S.motor)).map(k=>ini(calon('k:'+k))).join('')}` },
musim(){ const m=S.musim,b=bosMusim(m.n,m.babak),K=KELAS[b.kelas],L=LINTASAN[b.trek],cc=ccKelas(S.motor,ccKu()),bisa=cc<=K.cc,by=Math.min(S.koin,biayaMusim(m.n)),est=perkiraan(b.kelas==='bebas'?spekKu(L,null,L.jarak):tanpaNos(spekKu(L,null,L.jarak)),L.jarak).t,H=harian(),D=SULIT[S.sulit];
    const tgl=x=>new Date(x).toLocaleDateString('id-ID',{day:'numeric',month:'short'});
    return `<div class="kot"><h2 style="padding-top:8px">Musim ${m.n}</h2><p>Kelas ${K.nama}. Kalahkan lima bos, satu di tiap lintasan. Hadiah juara: <b>${rb(hadiahMusim(m.n))} koin</b> dan satu sabuk.${m.sabuk?` Sabukmu: ${m.sabuk}.`:''}</p><div class="bbk" role="img" aria-label="Babak ${m.babak+1} dari 5">${[0,1,2,3,4].map(i=>`<i class="${i<m.babak?'on':i===m.babak?'kini':''}"></i>`).join('')}</div>
    <div class="brs" style="padding:12px 0"><div><h3>${b.nama}</h3><p>${L.nama}, ${L.jarak} m · ${MOTOR[b.id].nama} · ${rb(b.p.cc)} cc${setara(b.id,b.p.cc)}</p><p>Total bos sekitar ${dt2(b.t+Math.max(.1,b.telat+D.r))} dtk. Potensi motormu ${dt2(est)} dtk, belum termasuk reaksi start.</p><p>Menang: <strong>${rb(b.hadiah*D.h)} koin</strong> · pendaftaran ${rb(by)}</p>${bisa?'':`<p><b style="color:#ffb3a8">Mesinmu ${rb(cc)} cc, lewat batas kelas ${K.nama}.</b> Ganti motor, atau kecilkan mesin di tab Mesin.</p>`}</div><button class="uta" data-a="musim" ${bisa?'':'disabled'}>Tantang</button></div></div>
    <h3>Target hari ini</h3><div class="kot">${H.isi.map(x=>{const [t,n,h]=TARGET[x.k],ok=x.n>=n;return `<div class="rw"><div><b>${t}</b><div class="maju"><i style="width:${x.n/n*100}%"></i></div></div><b class="${ok?'m':''}">${ok?'Selesai':rb(h)+' koin'}</b></div>`}).join('')}</div>
    <h3>Riwayat balapan</h3>${S.riwayat.length?`<div class="kot">${S.riwayat.map(x=>`<div class="rw"><b>${LINTASAN[x[1]].nama}</b><b class="angka">${x[5]?dt2(x[5])+' dtk':'tidak finis'}</b><small>${tgl(x[0])} · ${MOTOR[x[2]].nama} ${rb(x[3])} cc${x[4]?' · lawan '+esc(x[4]):' · sendiri'}</small><b class="${x[6]>0?'m':x[6]<0?'x':''}">${x[6]>0?'Menang':x[6]<0?(x[5]?'Kalah':x[7]===1?'Jatuh':'Mogok'):'Finis'}</b></div>`).join('')}</div>`:'<p>Belum ada. Setiap balapan yang selesai akan tercatat di sini, sampai 30 terakhir.</p>'}` },
balap(){ const bisa3=pakai3D(), L=LINTASAN[S.trek],K=KELAS[S.kelas],kk=S.trek+'-'+S.kelas,m=S.menang[kk]||0,rk=S.rekor[S.trek],cc=ccKelas(S.motor,ccKu()),bisa=cc<=K.cc,est=perkiraan(tanpaNos(spekKu(L,null,L.jarak)),L.jarak).t,D=SULIT[S.sulit];
    const LK=lawanKelas(S.trek,S.kelas),nx=LK[Math.min(m,LK.length-1)];
    return `<div class="gas" style="background-image:url(gambar/trek-${S.trek}.jpg)"><div><h2>${L.nama}</h2><p>${L.jarak} m · kelas ${K.nama} · ${m>=LK.length?'semua lawan sudah kalah':`lawan ${m+1} dari ${LK.length}: <b>${nx.nama}</b>`}</p><p>Hadiah <b>${rb(nx.hadiah*D.h)} koin</b> · potensimu ${dt2(est)} dtk, dia ${dt2(nx.t)} dtk</p></div>${bisa?`<button class="uta" data-a="lawan" data-v="${Math.min(m,LK.length-1)}">Balapan</button>`:`<p><b style="color:#ffb3a8">Mesinmu ${rb(cc)} cc, terlalu besar untuk kelas ini.</b></p>`}</div>
    <div class="trk">${Object.entries(LINTASAN).map(([k,l])=>`<button data-a="trek" data-v="${k}" aria-pressed="${k===S.trek}"><img src="gambar/trek-${k}.jpg" alt="" width="360" height="150"><span>${l.nama}<small>${l.jarak} m · menang ${Object.keys(KELAS).reduce((a,q)=>a+(S.menang[k+'-'+q]||0),0)}/25</small></span></button>`).join('')}</div>
    <div class="brs"><div><h3>Jalan-jalan</h3><p>${bisa3?`Naik motormu dari rumah bengkel ke garis start ${L.nama}, malam hari.`:'Butuh grafis 3D. Pilih di Atur, atau tunggu grafiknya selesai dimuat.'}</p></div><button class="kun" data-a="eksplor" ${bisa3?'':'disabled'}>Eksplor</button></div>
    <p>${L.ket} Potensi motormu <b>${dt2(est)} detik</b> di sini.${rk?` Rekormu ${dt2(rk)} detik.`:''}${S.rekorLama[S.trek]?` Rekor versi lama ${dt2(S.rekorLama[S.trek])} detik.`:''}</p>
    <fieldset><legend>Kelas</legend><div class="pil">${Object.entries(KELAS).map(([k,q])=>pil('kelas',k,q.nama,k===S.kelas)).join('')}</div></fieldset>
    <p>${bisa?`Mesinmu ${rb(ccKu())} cc${MOTOR[S.motor].dua?`, dihitung ${rb(cc)} cc karena 2-tak`:''}. Boleh ikut kelas ini.`:`<b style="color:#ffb3a8">Mesinmu ${MOTOR[S.motor].dua?'dihitung ':''}${rb(cc)} cc, lewat batas kelas ${K.nama}.</b> Pilih kelas lebih besar atau kecilkan mesin di tab Mesin.`} ${S.kelas==='bebas'?'Tanpa batas cc, dan nitro boleh dipakai.':'Nitro tidak boleh dipakai.'}</p>
    ${kondisiKartu()}<fieldset><legend>Tingkat lawan</legend><div class="pil">${Object.entries(SULIT).map(([k,q])=>pil('sulit',k,q.nama+(q.h===1?'':` · koin ${Math.round(q.h*100)}%`),k===S.sulit)).join('')}</div></fieldset>
    ${lawanKelas(S.trek,S.kelas).map((l,i)=>{const b=i>m;return `<div class="brs"><div><h3>${l.nama}</h3><p>${MOTOR[l.id].nama} · ${ukuranMesin(l.me.b,l.me.s)} · ${rb(l.p.cc)} cc${setara(l.id,l.p.cc)} · korekan ${l.lv}/5</p><p>Potensi motornya ${dt2(l.t)} dtk, motormu ${dt2(est)} dtk</p><p>Total lawan sekitar ${dt2(l.t+Math.max(.1,l.telat+D.r))} dtk · <strong>${rb(l.hadiah*D.h)} koin</strong></p></div><button class="uta" data-a="lawan" data-v="${i}" ${b||!bisa?'disabled':''}>${b?'Terkunci':i<m?'Ulang':'Tantang'}</button></div>`}).join('')}
    <div class="brs"><div><h3>Duel spek sama</h3><p>Motor lain, cc dan tingkat korekan sama denganmu, tapi racikan piston dan langkahnya beda. Hadiah <strong>${rb(hadiahDuel())} koin</strong></p></div><button class="kun" data-a="lawan" data-v="-3">Duel</button></div>
    <fieldset><legend>Taruhan duel</legend><div class="pil">${[0,5000,20000,50000].map(x=>pil('taruh',x,x?rb(x):'Tanpa',taruh===x,x>S.koin?'disabled':'')).join('')}</div></fieldset>${taruh?`<p>Koin game dipotong saat duel dimulai. Menang: taruhan kembali, untung ${rb(untung(taruh))}. Kalah, start curian, atau keluar: taruhan hilang.</p>`:''}
    <div class="brs"><div><h3>Lawan racikan sendiri</h3><p>Adu motormu dengan motor lain di garasi, atau dengan racikan lama yang kamu simpan.</p></div><button class="kun" data-a="tab" data-v="racik">Pilih</button></div>
    <div class="brs"><div><h3>Turnamen malam</h3><p>3 babak gugur melawan motor yang seimbang denganmu. Juara: <strong>${rb(hadiahT(0)+hadiahT(1)+hadiahT(2))} koin</strong>${S.piala?` · ${S.piala} piala`:''}</p></div><button class="kun" data-a="turnamen">Ikut</button></div>
    <div class="brs"><div><h3>${S.hantu[S.trek]?'Lawan bayangan sendiri':'Lari sendiri'}</h3><p>${S.hantu[S.trek]?'Balapan melawan rekor terbaikmu di lintasan ini.':'Catat waktu pertama, lalu lawan bayangannya.'}</p></div><button data-a="lawan" data-v="-1">Mulai</button></div>
    <fieldset><legend>Risiko di trek</legend><div class="pil">${Object.entries(RISIKO).map(([k,q])=>pil('risiko',k,q[0],k===S.risiko)).join('')}</div></fieldset><p>${RISIKO[S.risiko][1]}</p>
    <fieldset><legend>Cara mengendalikan</legend><div class="pil">${pil('santai','1','Dibantu: roda depan dan selip dijaga',S.santai)}${pil('santai','','Manual penuh',!S.santai)}<button data-a="bukaMiring">Miring HP: ${Miring.nyala?'nyala':'mati'}</button></div></fieldset>` },
  mesin(){ const e0=perkiraan(spekKu(),201).t;
    const M=MOTOR[S.motor],me=U().mesin,q=me.s/me.b,p=spekKu(),kl=kelasDari(S.motor,ccKu());
    const baris=(jn,n,daftar)=>`<fieldset><legend>${n}</legend><div class="pil">${[M[jn],...daftar.filter(x=>x>M[jn]+.5)].map(x=>{const pny=x===M[jn]||U().beli[jn].includes(x),h=hargaMesin(S.motor,jn,x),bs=isiCc(jn==='b'?x:me.b,jn==='s'?x:me.s)<0;return pil('ukuran',jn+':'+x,mmm(x)+(pny?'':' · '+rb(h)),me[jn]===x,bs||(!pny&&S.koin<h)?'disabled':'')}).join('')}</div></fieldset>`;
    return `<div class="cc"><b class="j angka">${rb(ccKu())} cc</b><span>${ukuranMesin(me.b,me.s)}<br>Kelas ${KELAS[kl].nama}<br>Standar pabrik ${rb(isiCc(M.b,M.s))} cc (${ukuranMesin(M.b,M.s)})</span><p>${q>1.04?'Langkah panjang: torsi besar, putaran lebih rendah.':q<.96?'Piston lebar: putaran tinggi, tenaga keluar di atas.':'Seimbang antara torsi dan putaran.'} Torsi ${p.T.toFixed(1).replace('.',',')} Nm, ${p.hp.toFixed(1).replace('.',',')} dk, batas ${rb(Math.round(p.red/100)*100)} rpm, ${(p.hp/(p.m-58)).toFixed(2).replace('.',',')} dk per kg. ${infoRangka(S.motor,p)}</p></div>`+dyno()+`<div class="brs"><div><h3>Uji jalan dan saran</h3><p>Lihat kelemahan racikanmu dan ubahan yang paling memangkas waktu.</p></div><button class="kun" data-a="tab" data-v="uji">Uji</button></div><div class="brs"><div><h3>Simpan racikan</h3><p>Jadikan lawan, atau pasang lagi kapan saja.</p></div><button data-a="tab" data-v="racik">Buka</button></div>`+racikan()+baris('b','Diameter piston (mm)',PISTON)+baris('s','Langkah (mm)',LANGKAH)+`<p>Ukuran yang sudah dibeli bebas diganti kapan saja. Batasnya hanya ukuran piston dan langkah terbesar.</p><p>Angka hijau adalah perkiraan waktu 201 m yang terpangkas kalau tingkat berikutnya dipasang.</p>`+Object.entries(PART).map(([k,P])=>{const lv=U().lv[k]||0,h=hargaNaik(U(),k),pn=lv>=MAKS,d=pn?0:e0-perkiraan(spekKu(1,{...U().lv,[k]:lv+1}),201).t;
    return `<div class="brs"><div><h3>${namaPart(k,S.motor)}</h3><p>${ketPart(k,S.motor)}${pn?'':` · <b style="color:#8ff0b0">${d>=.005?'−'+dt2(d)+' dtk':'±0 dtk'}</b>`}</p><div class="lv">${[1,2,3,4,5].map(i=>`<i class="${i<=lv?'on':''}"></i>`).join('')}</div></div><button class="${pn?'':'kun'}" data-a="beli" data-v="${k}" ${pn||S.koin<h?'disabled':''}>${pn?'Penuh':h?rb(h):'Pasang'}</button></div>`}).join('')+`<h3>Part balap</h3><p>Sekali beli untuk ${M.nama} ini, lalu bebas dilepas dan dipasang lagi.</p>`+Object.entries(BALAP).map(([k,B])=>{const pny=U().balap&&U().balap[k],h=punyaBalap(U(),k)?0:hargaBalap(k,S.motor),d=pny?0:e0-perkiraan(spek(S.motor,U().lv,gir(S.motor,U(),U().lv,1,201),1,{...opsi(U()),balap:{...U().balap,[k]:1}}),201).t;return `<div class="brs"><div><h3>${M.cvt&&B.cvt||B.nama}</h3><p>${M.cvt&&B.ketCvt||B.ket}${pny?'':` · <b style="color:#8ff0b0">${d>=.005?'−'+dt2(d)+' dtk':'±0 dtk'} di 201 m</b>`}</p></div><button class="${pny?'':'kun'}" data-a="balap" data-v="${k}" ${S.koin<h?'disabled':''}>${pny?'Lepas':h?rb(h):'Pasang'}</button></div>`}).join('') },
  setel(){ const kk={...KAKI,...U().kaki}, cv=!!MOTOR[S.motor].cvt, L=LINTASAN[S.trek],s=gir(S.motor,U(),U().lv,L,L.jarak),o=U().oto!==false; return `<div class="brs"><div><h3>${cv?'Gir dan CVT otomatis':'Gir otomatis'}</h3><p id="kto">${o?`Menyala. Gir selalu dicarikan yang tercepat, sekarang untuk ${L.nama}, ${L.jarak} m.`:'Mati. Kamu menyetel sendiri, jadi cek lagi setiap ganti cc, part, atau lintasan.'}</p></div><button class="kun" data-a="oto" id="bto">${o?'Matikan':'Nyalakan'}</button></div><p>Geser untuk menyetel sendiri. Mesin besar dan lintasan panjang biasanya butuh gir akhir lebih ke kiri.</p>
    <label class="g"><span><b>Gir akhir</b> <span id="v1"></span></span><input type="range" id="akhir" min=".55" max="1.25" step=".01" value="${s.akhir}"><small>Kiri: top speed. Kanan: tarikan awal.</small></label>
    ${MOTOR[S.motor].cvt?`<h3>CVT</h3><p id="t-cvt"></p>
    <label class="g"><span><b>Berat roller</b> <span id="v-roller"></span></span><input type="range" id="roller" min="4" max="22" step=".5" value="${s.roller}"><small>Ringan: rpm lebih tinggi, akselerasi galak. Berat: rpm rendah, puli cepat membuka.</small></label>
    <label class="g"><span><b>Per CVT</b> <span id="v-per"></span></span><input type="range" id="per" min="0" max="3" step="1" value="${s.per||0}"><small>Keras: rpm naik, balik ke rasio ringan lebih cepat, dan belt tidak selip. Ruginya gesekan bertambah.</small></label>
    <label class="g"><span><b>Per sentri</b> <span id="v-sentri"></span></span><input type="range" id="sentri" min="0" max="5" step="1" value="${s.sentri||0}"><small>Keras: kampas menempel di rpm lebih tinggi, start lebih nendang tapi gampang selip dan kampas cepat panas.</small></label>`:`<label class="g"><span><b>Jarak antargigi</b> <span id="v2"></span></span><input type="range" id="rapat" min="-.2" max=".3" step=".01" value="${s.rapat}"><small>Kiri: renggang. Kanan: rapat.</small></label>`}
    <h3>Kaki-kaki dan mounting</h3>
    <label class="g"><span><b>Panjang mounting mesin</b> <span id="k-mount"></span></span><input type="range" id="kaki-mount" min="0" max="15" step="1" value="${kk.mount}"><small>${cv?'Mesin dan roda belakang mundur.':'Mesin, lengan ayun, dan roda belakang mundur.'} Panjang: roda depan susah terangkat. Pendek: ban belakang lebih menggigit di aspal licin.</small></label>
    <label class="g"><span><b>Tinggi shock belakang</b> <span id="k-tinggi"></span></span><input type="range" id="kaki-tinggi" min="-5" max="6" step="1" value="${kk.tinggi}"><small>Naik: beban pindah ke belakang, traksi bertambah tapi gampang standing. Turun: lebih stabil.</small></label>
    <label class="g"><span><b>Kekerasan shock belakang</b> <span id="k-keras"></span></span><input type="range" id="kaki-keras" min="1" max="10" step="1" value="${kk.keras}"><small>Keras: tarikan awal cepat masuk, tapi ban lebih mudah selip. Empuk: menggigit, responsnya lebih lambat.</small></label>
    <div class="pil"><button class="kun" data-a="kakiOto">Carikan setelan tercepat</button><button data-a="kakiAwal">Kembali ke bawaan</button></div>
    <h3>Perkiraan waktu</h3><div class="brs" id="ukur"></div>` },
  rupa(){ const r=U().rupa,j=S.motor,cv=!!MOTOR[j].cvt, RB={warnaShock:warnaShock(r),warnaGarpu:'bawaan',warnaVelgD:warnaVelgD(r),warnaVelgB:warnaVelgB(r)}, nilai=k=>r[k]??RB[k]??DASAR[j][k]??'bawaan', W=(k,n,x=[])=>`<fieldset><legend>${n}</legend><div class="pil">${x.map(v=>pil('rupa',k+':'+v,v[0].toUpperCase()+v.slice(1),nilai(k)===v)).join('')}${WARNA.map(w=>`<button class="wr" style="background:${w}" data-a="rupa" data-v="${k}:${w}" aria-pressed="${nilai(k)===w}" aria-label="${n} ${w}"></button>`).join('')}</div></fieldset>`;
    const P=(k,n,o,awal)=>`<fieldset><legend>${n}</legend><div class="pil">${Object.entries(o).map(([v,t])=>pil('rupa',k+':'+v,t,(r[k]??DASAR[j][k]??awal)===v)).join('')}</div></fieldset>`;
    const beliP=(aksi,n,o,kini,kunci='',awalan='')=>`<fieldset><legend>${n}</legend><div class="pil">${Object.entries(o).map(([v,[t,h]])=>{const p=!h||S.item[awalan+v];return pil(aksi,kunci+v,t+(p?'':' · '+rb(h)),kini===v,!p&&S.koin<h?'disabled':'')}).join('')}</div></fieldset>`, bw=['bawaan'], R=rem(r), c=copot(r), kg=bukaKg(r), komp=n=>String(+n.toFixed(1)).replace('.',',');
    const ISI={
      cat:()=>`<fieldset><legend>Paket gaya</legend><div class="pil">${Object.entries(GAYA).map(([k,[t]])=>`<button data-a="gaya" data-v="${k}">${t}</button>`).join('')}</div></fieldset>`+W('cat','Cat bodi')+W('aksen','Warna aksen')+P('livery','Livery',LIVERY)+W('jok','Jok')+W('warnaRangka','Rangka',bw)+W('neon','Lampu kolong',['mati']),
      roda:()=>`<p>Depan dan belakang dipilih sendiri-sendiri. Velg yang sudah dibeli bisa dipakai di kedua roda dan di semua motor. Bentuk velg hanya tampilan.</p>`+beliP('velg','Velg depan',VELG,velgD(r),'D:')+beliP('velg','Velg belakang',VELG,velgB(r),'B:')+W('warnaVelgD','Warna velg depan')+W('warnaVelgB','Warna velg belakang')+([velgD(r),velgB(r)].includes('jari')?W('warnaJari','Jari-jari',['krom']):'')+W('warnaLis','Lis bibir velg',bw)+W('warnaTromol','Tromol',bw)+P('ban','Ban',{standar:'Ban harian',cacing:'Ban cacing',hujan:'Ban hujan'})+`<p>${BAN[r.ban||'standar'].ket}</p>`,
      rem:()=>`<fieldset><legend>Sistem rem</legend><div class="pil">${pilihanRem(j).map(k=>pil('rupa','rem:'+k,REM[k][0]+(k===remPabrik(j)?', bawaan':''),R.jenis===k)).join('')}</div></fieldset><p>${cv?(R.abs?'ABS: cakram depan dan belakang, dengan cincin sensor di kedua roda.':'CBS: cakram di depan, tromol di belakang. Satu tuas mengerem kedua roda.')+' ABS lebih berat 1,6 kg daripada CBS.':(R.abs?'ABS: cakram depan dan belakang dengan cincin sensor.':R.cakramB?'Cakram di roda belakang.':'Tromol di roda belakang, paling ringan.')+' Cakram menambah 0,8 kg, ABS 1,6 kg dibanding tromol.'}</p>`+P('piringan','Bentuk piringan',{bulat:'Bulat',gelombang:'Bergelombang'},'bulat')+W('warnaKaliper','Kaliper',bw),
      shock:()=>beliP('barang','Shock belakang',Object.fromEntries(pilihanShock(j).map(k=>[k,SHOCKB[k]])),r.shockB||'pabrik','shockB:','sb_')+`<p>Tabung gas mengurangi lompatan ban saat shock disetel keras.${['bongsor','tajam_160'].includes(j)?' Motor ini bawaannya sudah punya shock kiri dan kanan.':''}</p>`+W('warnaShock','Per shock belakang',['krom'])+(/tabung/.test(r.shockB||'')?W('warnaTabung','Tabung gas',bw):'')+beliP('barang','Garpu depan',GARPU,r.garpuD||'pabrik','garpuD:','gd_')+W('warnaGarpu','Tabung garpu depan',bw)+P('ceper','Tinggi motor',{tidak:'Normal',ya:'Ceper'})+'<p>Ceper: titik berat turun, susah standing, hambatan angin berkurang. Di Gang Kampung dan Sirkuit Tua bisa mentok. Panjang mounting, tinggi, dan kekerasan shock ada di tab Setelan.</p>',
      bodi:()=>`<p>Ketuk bagian yang mau dicopot atau dipasang lagi. Sekarang berkurang ${komp(kg)} kg. Bodi terbuka sedikit menambah hambatan angin.</p>`+Object.entries(COPOT).filter(([k])=>adaBagian(j,k)).map(([k,[n,b]])=>`<div class="brs"><div><h3>${!cv&&k==='depan'?(['kilat','raja_250','sangar_250_2t','ngebul'].includes(j)?'Fairing depan':'Penutup depan'):!cv&&k==='dek'?'Penutup samping':n}</h3><p>${c[k]?'Dicopot':'Terpasang'} · ${komp(b)} kg</p></div><button class="${c[k]?'kun':''}" data-a="copot" data-v="${k}">${c[k]?'Pasang':'Copot'}</button></div>`).join('')+`<div class="pil"><button data-a="copot" data-v="semua">Copot semua</button><button data-a="copot" data-v="pasang">Pasang semua</button></div><fieldset><legend>Pelat nomor</legend><input type="text" id="plat" maxlength="10" value="${esc(r.plat)}" aria-label="Pelat nomor"></fieldset>`,
      kemudi:()=>P('setang','Setang',{tinggi:'Standar',jepit:'Jepit'})+`<fieldset><legend>Spion</legend><div class="pil">${Object.entries({standar:'Standar',bulat:'Bulat di ujung setang',lepas:'Dilepas'}).map(([v,t])=>pil('rupa','spion:'+v,t,spion(r)===v)).join('')}</div></fieldset>`+W('warnaGrip','Grip',bw)+W('warnaTuas','Tuas rem dan kopling',bw),
      mesin:()=>`<p>Warna saja. Tenaga knalpot dan mesin diatur di tab Mesin.</p>`+P('warnaKnalpot','Knalpot',{bawaan:'Ikut tingkat knalpot',hitam:'Hitam',krom:'Krom',titan:'Titanium biru',emas:'Emas',tembaga:'Tembaga'},'bawaan')+W('warnaMesin',cv?'Bak CVT dan mesin':'Blok mesin',bw),
      orang:()=>W('helm','Helm')+W('baju','Baju') };
    return `<div class="pil" role="group" aria-label="Bagian motor">${Object.entries({cat:'Cat',roda:'Velg dan ban',rem:'Rem',shock:'Shock',bodi:'Copot bodi',kemudi:'Setang',mesin:'Mesin',orang:'Pengendara'}).map(([k,t])=>pil('bagian',k,t,bagian_===k)).join('')}</div>`+ISI[bagian_]() },
  motor(){ return `<p>${Object.keys(MOTOR).length} motor: 1 gratis dari awal, ${Object.keys(MOTOR).length-1} dibeli.</p>`+Object.entries(MOTOR).map(([k,M])=>{const u=S.punya[k]||unit(k),p=spek(k,u.lv,gir(k,u,u.lv,1,201),1,opsi(u)),e=perkiraan(p,201);return `<div class="brs"><div><h3>${M.nama}</h3><p>${M.jenis}${M.fi?', injeksi':', karburator'}${Motor3D.label(k)?`. Siluet: ${Motor3D.label(k)}`:''}</p><p>Standar pabrik ${rb(isiCc(M.b,M.s))} cc (${ukuranMesin(M.b,M.s)})${Math.abs(p.cc-isiCc(M.b,M.s))>1?`. Punyamu ${rb(p.cc)} cc (${ukuranMesin(p.b,p.s)})`:''}</p><p>${p.hp.toFixed(1).replace('.',',')} dk · 201 m ${dt2(e.t)} dtk · rangka kuat sampai ${rb(p.kuat)} cc</p></div>${k===S.motor?'<button disabled>Dipakai</button>':S.punya[k]?`<button data-a="pakai" data-v="${k}">Pakai</button>`:`<button class="kun" data-a="motor" data-v="${k}" ${S.koin<M.harga?'disabled':''}>${rb(M.harga)}</button>`}<canvas data-m="${k}" style="grid-column:1/-1;width:100%;height:150px"></canvas></div>`}).join('') }
};
function ukur(){ tulisCr(); if(!$('ukur'))return; const kk={...KAKI,...U().kaki}; $('k-mount').textContent=kk.mount?'+'+kk.mount+' cm':'bawaan pabrik'; $('k-tinggi').textContent=(kk.tinggi>0?'+':'')+kk.tinggi+' cm'; $('k-keras').textContent=kk.keras+' dari 10'; const L=LINTASAN[S.trek],s=gir(S.motor,U(),U().lv,L,L.jarak); if(!$('ukur'))return; $('v1').textContent=Math.round(s.akhir*100)+'%'; if($('v2'))$('v2').textContent=Math.round(s.rapat*100)+'%';
  if($('v-roller')){ const p=spekKu(L,null,L.jarak),q=p.naikRpm/p.rpmHp; $('v-roller').textContent=String(s.roller).replace('.',',')+' gram'; $('v-per').textContent=['standar','1.000 rpm','1.500 rpm','2.000 rpm'][s.per||0]; $('v-sentri').textContent='menempel di '+rb(p.gigit)+' rpm';
    for(const k of['akhir','roller','per','sentri'])if($(k)&&document.activeElement!==$(k))$(k).value=s[k];
    $('t-cvt').textContent=`Mesin ditahan di sekitar ${rb(Math.round(Math.min(p.naikRpm,p.red)/100)*100)} rpm, tenaga puncaknya di ${rb(p.rpmHp)} rpm. `+(q<.93?'Terlalu rendah: loyo di tengah (flat spot). Coba roller lebih ringan atau per CVT lebih keras.':q>1.08?'Terlalu tinggi: meraung mentok, tenaga terbuang (overshoot). Coba roller lebih berat.':'Pas di pita tenaga.')+(p.T>p.tahanBelt?(s.per||0)>2?' Torsi mesin sudah melewati kemampuan V-belt, jadi sebagian tenaga hilang.':' V-belt selip karena torsi terlalu besar, butuh per CVT lebih keras.':''); }
  const eT=perkiraan(tanpaNos(spekKu(L,null,L.jarak)),L.jarak);
  $('ukur').innerHTML=`<strong>${L.nama}, ${L.jarak} m</strong><strong class="angka">${dt2(eT.t)} dtk</strong>`+[100,201,402,800].map(j=>{const e=perkiraan(spekKu(1,null,j),j);return `<span>${j} m</span><b class="angka">${dt2(e.t)} dtk · ${rb(e.v)} km/jam</b>`}).join(''); }
function gambar(atasLagi){ kepala(); $('isi').innerHTML=HAL[tab](); { const k=$('isi').querySelector('.trk'),b=k&&k.querySelector('[aria-pressed=true]'); if(b)k.scrollLeft=b.offsetLeft-k.offsetLeft-(k.clientWidth-b.offsetWidth)/2; } ukur(); lukis(); if(atasLagi){$('sisi').scrollTop=0;const a=document.querySelector('header').offsetHeight;if(scrollY>a)scrollTo(0,a)}
  const antre=[...document.querySelectorAll('[data-m]')], satu=()=>{ const el=antre.shift(); if(!el||!el.isConnected)return; const [c,w,h]=kanvas(el),k=el.dataset.m,u=S.punya[k],g=u?{...u.rupa,kaki:{...KAKI,...u.kaki},knalpot:u.lv.knalpot||0}:DASAR[k];
    if(!(pakai3D()&&Tiga.thumb(c,w,h,g))){c.translate(w/2-75,h-44);c.scale(1.2,1.2);motor(c,g,{})} else lukis(); if(pakai3D())requestAnimationFrame(satu);else satu() }; satu() }
// ---------- kontrol miring HP ----------
const PESAN_M={'aktif':'Sensor aktif. Pegang HP di posisi nyaman, lalu tekan Kalibrasi Nol.','ditolak':'Izin sensor ditolak. Di iPhone, tutup lalu buka lagi halaman ini dan pilih Izinkan.','tanpa-sensor':'Tidak ada data dari sensor. Perangkat ini mungkin tidak punya giroskop.','diblokir':'Sensor diblokir di sini. Buka game ini di Safari atau Chrome, bukan di dalam aplikasi Claude, atau pakai versi aplikasinya.','tidak-ada':'Peramban ini tidak mendukung sensor gerak.','mati':'Mati. Semua kendali memakai tombol.','izin':'Izinkan sensor gerak dulu. Halaman bisa memuat ulang, setelah itu tekan tombolnya sekali lagi.'};
let ketM='mati', izinM=null;
function dialogMiring(){ const m=S.miring,on=Miring.nyala; dialog(`<h2>Miring HP</h2><p role="status">${PESAN_M[on?'aktif':ketM]}</p><div class="pil"><button data-a="miring" data-sentuh class="uta">${on?'Matikan, pakai tombol saja':'Aktifkan Miring HP'}</button><button data-a="miringNol" ${on?'':'disabled'}>Kalibrasi Nol</button></div><p><b>Dipakai untuk</b></p><div class="pil">${pil('miringMode','wheelie','Jaga wheelie',m.mode!=='kamera')}${pil('miringMode','kamera','Kamera dan lajur',m.mode==='kamera')}</div><p>${m.mode==='kamera'?'Turunkan sisi kiri atau kanan HP untuk menggeser motor di lajurnya. Kamera ikut miring. Tidak memengaruhi waktu, dan hanya terlihat di grafik 3D.':'Dorong tepi atas HP menjauh untuk condong ke depan: roda depan lebih sulit terangkat. Tarik mendekat untuk condong ke belakang: ban belakang lebih menggigit.'}</p><span class="ukurM"><i></i></span><label><b>Zona mati</b> <span id="v-mati">${String(m.mati).replace('.',',')}°</span><input type="range" id="mati" min="3" max="5" step=".5" value="${m.mati}"></label><p>Gas, kopling, oper gigi, dan nitro tetap memakai tombol.</p><div class="pil"><button data-a="tutup">Selesai</button></div>`); if(on)pantauM() }
const nilaiM=()=>S.miring.mode==='kamera'?Miring.nilai.kanan:Miring.nilai.maju;
function gambarM(el){ const i=el&&el.querySelector('.ukurM i');if(i)i.style.left=50+nilaiM()*44+'%' }
let pantauLalu=0; function pantauM(t){ if($('dlg').hidden||!$('kotak').querySelector('.ukurM')||!Miring.nyala){pantauLalu=0;return} if(t)Miring.baca(pantauLalu?Math.min(.05,(t-pantauLalu)/1000):0);pantauLalu=t||0;gambarM($('kotak'));requestAnimationFrame(pantauM) }
// halaman artifact meminta izin lewat claude.ai lebih dulu; di luar itu bagian ini dilewati
(async()=>{try{const p=window.claude?.use&&await claude.use('permissions');if(p&&p.state)izinM={p,st:await p.state('motion')}}catch(e){}})();
function nyalakanMiring(diam){ const j=Miring.aktifkan(); Miring.zonaMati=S.miring.mati; return j.then(h=>{ketM=h;S.miring.on=h==='aktif'||(diam&&S.miring.on);simpan();if(!diam&&!$('dlg').hidden)dialogMiring()}) }
const KAMERA={kejar:'samping',samping:'stang',stang:'kejar'};
let taruh=0; const untung=n=>Math.round(n*.9*SULIT[S.sulit].h/100)*100;
const bersihU=u=>{const {panas,kampas,aus,rusak,tali,busi,bengkok,milik,balapMilik,...v}=u;return JSON.parse(JSON.stringify({...v,beli:{b:[],s:[]}}))};
const AKSI={
  eksplor(){bukaDunia()},
  modeD(v){ if(v==='drag'){if(!$('dunia').hidden)keDrag()}else if(R&&R.dunia)keEksplor()},
  aksiD(){const p=pemicuD;if(p==='bengkel')AKSI.bengkel();else if(p==='start')keDrag()},
  taruh(v){taruh=+v;gambar()},
  musim(){const m=S.musim,b=bosMusim(m.n,m.babak);if(ccKelas(S.motor,ccKu())>KELAS[b.kelas].cc){AKSI.pulang();return}S.trek=b.trek;S.kelas=b.kelas;$('dlg').hidden=true;mulai(-4)},
  balap(k){const u=U();if(u.balap&&u.balap[k]){u.balapMilik={...u.balapMilik,...u.balap};u.balap={...u.balap};delete u.balap[k]}else{const h=punyaBalap(u,k)?0:hargaBalap(k,S.motor);if(S.koin<h)return;S.koin-=h;u.balap={...u.balap,[k]:1}}klik();gambar()},
  ujiJalan(){ujiJalan();klik();gambar()}, cariSaran(){cariSaran()},
  pasangSaran(i){const c=hasilSaran&&hasilSaran.H&&hasilSaran.H[+i],u=U();if(!c||hasilSaran.kunci!==kunciUji()||c.h>S.koin)return;const e=hasilSaran.e0;S.koin-=c.h;c.f(u);S.kelas=kelasDari(S.motor,ccKu());klik();ujiJalan();cariSaran()},
  tanyaPasang(i){const r=S.racikan[+i],pn=S.racikan.length>=10;if(!r||!S.punya[r.j])return;dialog(`<h2>Pasang ${esc(r.n)}?</h2><p>Mesin, part, setelan, dan tampilan ${MOTOR[r.j].nama} diganti dengan racikan ini. Part yang sudah kamu beli tidak hilang dan bisa dipasang lagi gratis.</p>${pn?'<p>Tempat racikan sudah penuh, jadi racikan sekarang tidak bisa ikut disimpan.</p>':''}<div class="pil">${pn?'':`<button data-a="pasangRacik" data-v="${i}:simpan" class="uta">Simpan yang sekarang, lalu pasang</button>`}<button data-a="pasangRacik" data-v="${i}:" ${pn?'class="uta"':''}>Pasang saja</button><button data-a="tutup">Batal</button></div>`)},
  pasangRacik(x){const [i,sm]=x.split(':'),r=S.racikan[+i];if(!r||!S.punya[r.j])return;const u=S.punya[r.j],b=salinU(r.u);if(sm&&S.racikan.length<10)S.racikan.push({n:('Sebelum '+r.n).slice(0,20),j:r.j,u:bersihU(u)});
    const lama={...u.milik};for(const k in PART)lama[k]=Math.max(lama[k]||0,u.lv[k]||0,b.lv[k]||0);const milikB={...u.balapMilik,...u.balap,...b.balap};
    S.punya[r.j]={...b,milik:lama,balapMilik:milikB,beli:u.beli,panas:u.panas,kampas:u.kampas,aus:u.aus,rusak:u.rusak,tali:u.tali,busi:u.busi,bengkok:u.bengkok};S.motor=r.j;S.kelas=kelasDari(r.j,ccKu());banding=null;klik();$('dlg').hidden=true;gambar(1)},
  bukaMiring(){dialogMiring()}, miringMode(v){S.miring.mode=v;Miring.kalibrasi();dialogMiring()},
  miringNol(){Miring.kalibrasi();if(R&&!$('balap').hidden&&$('dlg').hidden)kilas('Posisi nol disimpan');else klik()},
  miring(){ if(Miring.nyala){Miring.matikan();ketM='mati';S.miring.on=false;dialogMiring();return}
    if(izinM&&izinM.st==='prompt'){izinM.p.request(['motion']).then(async()=>{izinM.st=await izinM.p.state('motion');ketM='izin';dialogMiring()}).catch(()=>{ketM='diblokir';dialogMiring()});return}
    nyalakanMiring() },
  unit(v){const i=v.indexOf(':');U()[v.slice(0,i)]=v.slice(i+1);gambar()}, crOto(){U().cr=0;gambar()},
  servis(){const b=biayaServis(),u=U();if(S.koin<b)return;S.koin-=b;u.kampas=1;u.aus=1;u.tali=1;u.busi=1;u.bengkok=0;u.rusak=false;klik();gambar()},
  mode(){const {lain,...ini}=S,o=lain||{...baruSimpan(),sandbox:!S.sandbox,koin:S.sandbox?3000:200000};S={...baruSimpan(),...o,sandbox:!ini.sandbox,lain:ini,suara:ini.suara,grafis:ini.grafis,kamera:ini.kamera,miring:ini.miring,santai:ini.santai};klik();tab='balap';AKSI.tutup()},
  jadiSandbox(){const {lain,...ini}=S;S={...baruSimpan(),suara:ini.suara,grafis:ini.grafis,kamera:ini.kamera,miring:ini.miring,santai:ini.santai,lain:{...ini,sandbox:true}};tab='balap';AKSI.tutup()},
  cadangan(){dialog(`<h2>Cadangan</h2><p>Berisi garasi, setelan, koin, dan rekor, untuk mode karier dan sandbox sekaligus.</p><div class="pil"><button data-a="unduh" data-sentuh class="uta" id="bUnduh">Simpan berkas JSON</button><button data-a="salin" data-sentuh id="bSalin">Salin teks</button></div><p><b>Muat cadangan</b></p><input type="file" id="berkas" accept=".json,application/json"><textarea id="muatTeks" rows="4" placeholder="Atau tempel teks cadangan di sini" aria-label="Teks cadangan"></textarea><p id="hasilMuat" role="status"></p><div class="pil"><button data-a="muat" class="uta">Muat dan ganti progres</button><button data-a="menu">Kembali</button></div>`)},
  async unduh(){const b=$('bUnduh');try{if(window.Wadah){await Wadah.berkas('raja-trek-malam-cadangan.json',teksCadangan());b.textContent='Tersimpan';return}const d=await claude.use('downloads');if(!d)throw 0;await d.save({filename:'raja-trek-malam-cadangan.json',data:teksCadangan()});b.textContent='Tersimpan'}catch(e){b.textContent='Tidak bisa, pakai Salin teks'}},
  async salin(){const b=$('bSalin');try{await navigator.clipboard.writeText(teksCadangan());b.textContent='Tersalin'}catch(e){$('muatTeks').value=teksCadangan();$('muatTeks').select();b.textContent='Salin dari kotak di bawah'}},
  async muat(){const f=$('berkas').files[0],h=$('hasilMuat');try{const o=JSON.parse(f?await f.text():$('muatTeks').value),d=bersihkan(o.data||o);if(!d)throw 0;const c=JSON.stringify(S);try{localStorage.setItem(KUNCI+'-cadangan',c)}catch(e){}S={...baruSimpan(),...d};simpan();dynoLalu={};tab='motor';AKSI.tutup()}catch(e){h.textContent='Berkas atau teksnya bukan cadangan game ini. Progresmu tidak diubah.'}},
  kakiOto(){const u=U();u.kaki=cariKaki(u,LINTASAN[S.trek]);klik();gambar()},
  kakiAwal(){U().kaki={...KAKI};klik();gambar()},
  kamera(){S.kamera=KAMERA[S.kamera]||'kejar';Tiga.kamera=S.kamera;if(R)kilas({kejar:'Kamera belakang',samping:'Kamera samping',stang:'Kamera pengendara'}[S.kamera])},
  grafis(v){S.grafis=v;if(v!=='2d'){muat3D();if(Tiga.siap)Tiga.mutu=v}atur();gambar()},
  pilihSimpan(v){$('dlg').hidden=true;const o=pilihan;pilihan=null;if(v==='akun')pakaiAkun(o);else awanSiap=true;gambar()},
  kelas(v){S.kelas=v;gambar()}, sulit(v){S.sulit=v;gambar()},
  ukuran(v){const [jn,x]=v.split(':'),n=+x,u=U();if(n!==MOTOR[S.motor][jn]&&!u.beli[jn].includes(n)){const h=hargaMesin(S.motor,jn,n);if(S.koin<h)return;S.koin-=h;u.beli[jn].push(n);klik()}u.mesin[jn]=n;S.kelas=kelasDari(S.motor,ccKu());gambar()},
  oto(){const L=LINTASAN[S.trek];const u=U();if(u.oto===false)u.oto=true;else{u.setel={...girOto(S.motor,u,u.lv,L,L.jarak)};u.oto=false}klik();gambar()},
  gaya(v){const p=GAYA[v][1],r=U().rupa;for(const k of Object.keys(r))if(k.startsWith('x_')||(p?['velgD','velgB','warnaVelgD','warnaVelgB','spion']:Object.keys(r)).includes(k)&&!['plat','helm','baju'].includes(k)&&p)delete r[k];U().rupa=p?{...r,...p}:{...DASAR[S.motor],plat:r.plat,helm:r.helm,baju:r.baju};klik();gambar()},
  turnamen(){TR=0;$('dlg').hidden=true;mulai(-2)}, babak(){$('dlg').hidden=true;mulai(-2)},
  tab(v){tab=v;gambar(1)}, risiko(v){S.risiko=v;gambar()}, trek(v){S.trek=v;gambar()}, santai(v){S.santai=!!v;gambar()}, lawan(v){mulai(+v)},
  beli(k){const lv=U().lv[k]||0,h=hargaNaik(U(),k);if(lv<MAKS&&S.koin>=h){S.koin-=h;U().lv[k]=lv+1;klik();gambar()}},
  rupa(v){const i=v.indexOf(':');U().rupa[v.slice(0,i)]=v.slice(i+1);gambar()},
  lawanRacik(v){if(!calon(v))return;racikLawan=v;mulai(-5)},
  banding(v){banding=banding===v?null:v;gambar()},
  simpanRacik(){if(S.racikan.length>=10)return;const n=$('namaRacik').value.trim().slice(0,20)||(MOTOR[S.motor].nama+' '+rb(ccKu())+' cc').slice(0,20);S.racikan.push({n,j:S.motor,u:bersihU(U())});banding=null;klik();gambar()},
  hapusRacik(i){S.racikan.splice(+i,1);banding=null;racikLawan=null;klik();gambar()},
  keRacik(){tutupDunia();$('dlg').hidden=true;$('balap').hidden=true;R=null;tab='racik';gambar(1)},
  bagian(v){bagian_=v;gambar()},
  velg(x){const [d,v]=x.split(':'),h=VELG[v][1];if(h&&!S.item[v]){if(S.koin<h)return;S.koin-=h;S.item[v]=1;klik()}U().rupa['velg'+d]=v;gambar()},
  barang(x){const [k,v]=x.split(':'),D=k==='shockB'?SHOCKB:GARPU,n=(k==='shockB'?'sb_':'gd_')+v,h=D[v][1];if(h&&!S.item[n]){if(S.koin<h)return;S.koin-=h;S.item[n]=1;klik()}U().rupa[k]=v;gambar()},
  copot(k){const r=U().rupa,c=copot(r);for(const q in COPOT){const v=k==='semua'?true:k==='pasang'?false:q===k?!c[q]:c[q];r['x_'+q]=v?'ya':'tidak'}r.bodi='lengkap';klik();gambar()},
  pakai(v){S.motor=v;S.kelas=kelasDari(v,ccKu());gambar()}, motor(v){if(S.koin>=MOTOR[v].harga&&!S.punya[v]){S.koin-=MOTOR[v].harga;S.punya[v]=unit(v);S.motor=v;S.kelas=kelasDari(v,ccKu());klik();gambar(1)}},
  tutup(){$('dlg').hidden=true;gambar()}, suara(){S.suara=!S.suara;atur()}, tambah(){S.koin+=50000;klik();atur();kepala()},
  hapus(){dialog(`<h2>Hapus ${S.sandbox?'sandbox':'karier'}?</h2><p>Koin, motor, dan rekor mode ${S.sandbox?'sandbox':'karier'} akan hilang, termasuk yang tersimpan di akunmu. Mode satunya tidak ikut terhapus.</p><div class="pil"><button data-a="hapusYa" class="uta">Ya, hapus</button><button data-a="menu">Batal</button></div>`)}, hapusYa(){S={...baruSimpan(),sandbox:S.sandbox,koin:S.sandbox?200000:3000,lain:S.lain};tab='balap';AKSI.tutup()}, menu(){atur()},
  servisUlang(){const b=biayaServis(),u=U();S.koin-=Math.min(S.koin,b);u.kampas=1;u.aus=1;u.tali=1;u.busi=1;u.bengkok=0;u.rusak=false;if(R.no===-2)AKSI.turnamen();else AKSI.ulang()},
  ulang(){if(R.no===-4){AKSI.musim();return}$('dlg').hidden=true;mulai(R.no)}, keMusim(){tutupDunia();$('dlg').hidden=true;$('balap').hidden=true;R=null;tab='musim';gambar(1)}, bengkel(){tutupDunia();$('dlg').hidden=true;$('balap').hidden=true;R=null;tab='mesin';gambar(1)}, pulang(){tutupDunia();$('dlg').hidden=true;$('balap').hidden=true;R=null;tab='balap';gambar()}
};
const UBAH_MESIN=['beli','ukuran','balap','unit','crOto','pasangSaran'];
const laku=b=>{if(b&&!b.disabled){const a=b.dataset.a,j=S.motor,q=UBAH_MESIN.includes(a)?spekKu():null,cat=dynoLalu[j];if(q)dynoLalu[j]=q;AKSI[a](b.dataset.v);if(q&&S.motor===j&&Math.abs(spekKu().hp-q.hp)<.01&&spekKu().red===q.red){dynoLalu[j]=cat;gambar()}simpan()}};
let ketuk=-1e4;
document.addEventListener('click',e=>{if(performance.now()-ketuk<350){e.preventDefault();return}laku(e.target.closest('[data-a]'))});
// Peramban tidak mengirim click bila jari lain masih menempel (misalnya di Gas), jadi dialog dan Keluar memakai pointer langsung
const turunDi=new Map();
document.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'){const b=e.target.closest('#kotak [data-a]:not([data-sentuh]),#keluar,#kam,#nol');if(b)turunDi.set(e.pointerId,b)}});
document.addEventListener('pointercancel',e=>turunDi.delete(e.pointerId));
document.addEventListener('pointerup',e=>{const b=turunDi.get(e.pointerId);turunDi.delete(e.pointerId);if(b&&b.isConnected&&b.contains(document.elementFromPoint(e.clientX,e.clientY))){ketuk=performance.now();laku(b)}});
let geserKaki=0;
$('kotak').addEventListener('input',e=>{if(e.target.id==='mati'){S.miring.mati=Miring.zonaMati=+e.target.value;$('v-mati').textContent=String(S.miring.mati).replace('.',',')+'°';simpan()}});
$('isi').addEventListener('input',e=>{const t=e.target;if(t.id==='plat'){U().rupa.plat=t.value.toUpperCase();lukis()}else if(t.id==='cr'){U().cr=+t.value;ukur();kepala()}else if(t.id==='muatTeks'||t.id==='berkas'){return}else if(t.id.startsWith('kaki-')){const u=U();u.kaki={...KAKI,...u.kaki,[t.id.slice(5)]:+t.value};cancelAnimationFrame(geserKaki);geserKaki=requestAnimationFrame(()=>{ukur();kepala();lukis()})}else if(t.type==='range'){const u=U(),L=LINTASAN[S.trek];if(u.oto!==false){u.setel={akhir:1,rapat:0,...girOto(S.motor,u,u.lv,L,L.jarak)};u.oto=false;$('kto').textContent='Mati. Kamu menyetel sendiri, jadi cek lagi setiap ganti cc, part, atau lintasan.';$('bto').textContent='Nyalakan'}u.setel[t.id]=+t.value;ukur();kepala()}simpan()});
function dialog(h){$('kotak').innerHTML=h;$('dlg').className='dlg'+(/^<h2>(Menang|Juara|Lolos|Finis)/.test(h)?' menang':/^<h2>(Kalah|Jatuh|Mogok|Start curian)/.test(h)?' kalah':'');$('dlg').hidden=false;const b=$('kotak').querySelector('button');if(b)b.focus()}
function atur(){dialog(`<h2>Atur</h2><p><b>Mode ${S.sandbox?'sandbox':'karier'}.</b> ${S.sandbox?`Tempat uji coba, koinnya bebas. Kariermu tersimpan terpisah. Sekarang ${rb(S.koin)} koin.`:`Koin didapat dari balapan, atau tambah sendiri di sini. Sekarang ${rb(S.koin)} koin.`}</p><div class="pil"><button data-a="mode" class="uta">Pindah ke ${S.sandbox?'karier':'sandbox'}</button><button data-a="tambah">Tambah 50.000 koin</button><button data-a="bukaMiring">Miring HP</button><button data-a="cadangan">Cadangan</button><button data-a="suara">Suara: ${S.suara?'nyala':'mati'}</button><button data-a="hapus">Hapus progres</button><button data-a="tutup">Tutup</button></div><p><b>Grafik</b>${gagal3D?' · 3D tidak bisa dipakai di peramban ini':''}</p><div class="pil">${[['ultra','Rata kanan'],['tinggi','Tinggi'],['hemat','Hemat'],['2d','2D']].map(([k,t])=>pil('grafis',k,t,S.grafis===k,gagal3D&&k!=='2d'?'disabled':'')).join('')}</div><p>${window.Wadah?'Progres tersimpan di perangkat ini. Buat cadangan JSON sebelum ganti HP atau menghapus aplikasi.':{akun:'Progres tersimpan di akun Claude-mu, jadi aman walau data peramban terhapus.',peramban:'Progres baru tersimpan di peramban ini. Sedang menyambung ke akunmu.',gagal:'Belum bisa menyimpan ke akun. Progres sementara ada di peramban ini dan akan dicoba lagi.'}[status]}</p>`)}
$('menu').onclick=atur;

// ---------- suara ----------
let A=null;
function rekaman(x,dua){ // satu putaran rekaman ledakan mesin: 4-tak berdentum, 2-tak merengek nyaring
  const f=dua?80:40,n=8,sr=x.sampleRate,P=Math.floor(sr/f),N=P*n,b=x.createBuffer(1,N,sr),d=b.getChannelData(0); let a=0;
  for(let i=0;i<n;i++){const kuat=.86+Math.random()*.28; for(let j=0;j<P*2.4;j++){const t=j/sr;let y; if(dua)y=Math.exp(-t*190)*Math.sin(TAU*410*t)+.42*Math.exp(-t*115)*Math.sin(TAU*930*t+.6)+.3*Math.exp(-t*330)*(Math.random()*2-1); else y=Math.exp(-t*70)*Math.sin(TAU*88*t)+.55*Math.exp(-t*95)*Math.sin(TAU*205*t+.4)+.42*Math.exp(-t*170)*(Math.random()*2-1); d[(i*P+j)%N]+=y*kuat} }
  for(const v of d)a=Math.max(a,Math.abs(v)); for(let i=0;i<N;i++)d[i]/=a; b.dasar=f; return b }
function suaraMesin(x,dua,p,keras){ const q=x.createBufferSource(),pk=x.createBiquadFilter(),lp=x.createBiquadFilter(),g=x.createGain(); q.buffer=(A.rek[dua?1:0]||(A.rek[dua?1:0]=rekaman(x,dua)));q.loop=true;pk.type='peaking';pk.Q.value=dua?2.2:1.1;lp.type='lowpass';g.gain.value=0;q.connect(pk).connect(lp).connect(g);const sr2=x.createStereoPanner?x.createStereoPanner():null,ujung=sr2?g.connect(sr2):g;ujung.connect(A.out);if(A.lain&&A.lain.gema)ujung.connect(A.lain.gema);
  if(p.silenser){const w=x.createWaveShaper(),c=new Float32Array(257);for(let i=0;i<257;i++){const v=i/128-1;c[i]=Math.tanh(v*2.6)*.8}w.curve=c;lp.disconnect();lp.connect(w).connect(g)} q.start();
  return {dua,keras,set(rpm,gas,vol,geser=0,dop=1){const t=x.currentTime,z=rpm/p.red,buka=p.silenser?1:0; if(sr2)sr2.pan.setTargetAtTime(geser,t,.08); q.playbackRate.setTargetAtTime(rpm/(dua?60:120)/q.buffer.dasar*dop,t,.02);
    pk.frequency.setTargetAtTime(dua?760+z*760:p.leher?520+z*500:300+z*260,t,.04); pk.gain.setTargetAtTime(dua?Math.max(2,15-Math.abs(z-.84)*46):p.leher?8:4,t,.05); lp.frequency.setTargetAtTime(buka?(dua?4100:3500)+z*1500+gas*1100:(dua?1250:620)+z*1050+gas*650,t,.04); g.gain.setTargetAtTime(vol*(.1+gas*.17)*(buka?1.2:1.05)*keras,t,.04)},stop(){try{g.gain.setTargetAtTime(0,x.currentTime,.05);q.stop(x.currentTime+.4)}catch(e){}}} }
function siapSuara(){ if(!S.suara)return; try{ if(!A){const x=new (window.AudioContext||window.webkitAudioContext)();A={x,rek:[],out:Derau.keluaran(x)}} if(A.x.state!=='running')A.x.resume()}catch(e){A=null} }
// iOS baru mengizinkan suara setelah sentuhan pertama, dan bisa menjedanya lagi sesudah telepon atau pindah aplikasi
try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
function bukaSuara(){ if(!S.suara||(A&&A.x.state==='running'))return; siapSuara(); if(!A)return; try{const q=A.x.createBufferSource();q.buffer=A.x.createBuffer(1,1,22050);q.connect(A.x.destination);q.start()}catch(e){} }
for(const x of['touchend','pointerup','click','keydown'])document.addEventListener(x,bukaSuara,{capture:true,passive:true});
function pasangSuara(){ if(!A||!S.suara)return; lepasSuara(); const u=U(),k=(u.lv.knalpot||0)>1; try{A.lain=Derau.pasang(A.x,A.out,{cvt:!!R.p.cvt,basah:!!R.L.basah,trek:S.trek}); A.saya=suaraMesin(A.x,!!MOTOR[S.motor].dua,{red:R.p.red,leher:k&&u.leher==='step',silenser:k&&u.silenser==='lepas'},1); if(R.d&&R.d.id)A.dia=suaraMesin(A.x,!!MOTOR[R.d.id].dua,{red:R.d.p.red,silenser:(R.d.g.knalpot||0)>1},.62)}catch(e){} }
function lepasSuara(){ if(A)for(const k of['saya','dia','lain'])if(A[k]){A[k].stop();A[k]=null} }
let gasLalu=0;
function mesinBunyi(rpm,gas,on,dt=.016){ if(!A)return; if(!on||!S.suara){lepasSuara();return} const r=R,s=r&&r.s,p=r&&r.p; if(A.saya)A.saya.set(rpm,gas,1);
  if(r&&A.lain){ const jl=r.fase==='lari'&&r.reaksi!==null||r.fase==='lewat'; A.lain.set({v:s.v,spin:s.spin,rpm,red:p.red,gas,kop:T.kop,jalan:jl,x:s.x,jarak:r.L.jarak,dt});
    // gas ditutup mendadak di putaran tinggi: knalpot bebas hambatan meletup kecil
    const u=U(); if(gasLalu-gas>.5){if(jl&&rpm>p.red*.6&&!p.cvt&&u.silenser==='lepas'&&(u.lv.knalpot||0)>1)letup(2);gasLalu=gas} gasLalu=Math.max(gas,gasLalu-dt*2) }
  if(A.dia&&r&&r.d&&r.d.s){ // lawan: makin jauh makin pelan dan teredam, bergeser ke sisinya, nadanya turun saat menjauh
    const d=r.d,j=d.x-s.x,q=Math.hypot(j,2.6),beda=(d.s.v-s.v)*Math.sign(j||1); A.dia.set(d.s.rpm,r.fase==='siap'?.12:r.fase==='lampu'?.5:1,Math.min(1.1,3.4/(q+.8)),Math.max(-.85,-.8*2.6/q),343/(343+beda)) } }
function letup(n=2){ if(!A||!S.suara)return; const x=A.x; for(let i=0;i<n;i++){const t=x.currentTime+.03+i*.055+Math.random()*.03,b=x.createBuffer(1,x.sampleRate*.07,x.sampleRate),d=b.getChannelData(0);for(let j=0;j<d.length;j++)d[j]=(Math.random()*2-1)*Math.exp(-j/x.sampleRate*85);const q=x.createBufferSource(),f=x.createBiquadFilter(),g=x.createGain();q.buffer=b;f.type='bandpass';f.frequency.value=700+Math.random()*700;f.Q.value=.7;g.gain.value=.55;q.connect(f).connect(g).connect(A.out);if(A.lain&&A.lain.gema)g.connect(A.lain.gema);q.start(t)} }
function bip(f,d=.12,v=.12){ if(!S.suara)return;siapSuara();if(!A)return;const o=A.x.createOscillator(),g=A.x.createGain(),t=A.x.currentTime;o.type='square';o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(A.out);o.start();o.stop(t+d) }
const klik=()=>{bip(520,.07);setTimeout(()=>bip(780,.1),70)};

// ---------- balapan ----------
let R=null, TR=0;
const LAWAN_T=[['Penyisihan',.95,.5,1000],['Semifinal',1,.46,2000],['Final',1.02,.42,5000]];
const NAMA_T=['Bayu','Tejo','Ningsih','Rangga','Codet','Mpok Lela','Iwan','Dewi','Togar','Kang Ujang','Raka','Yuni'];
const AUS=.004; // keausan kampas per kJ gesekan
const hadiahDuel=()=>Math.round(KELAS[kelasDari(S.motor,ccKu())].hadiah*1.1*SULIT[S.sulit].h/50)*50;
const hadiahT=i=>Math.round(LAWAN_T[i][3]*(.7+LINTASAN[S.trek].jarak/670)/100)*100;
const acakDari=a=>a[Math.floor(Math.random()*a.length)];
const T={gas:false,kop:false,nos:false};
function mulai(no){
  siapSuara(); Object.keys(T).forEach(k=>T[k]=false); document.querySelectorAll('#kendali .on').forEach(b=>b.classList.remove('on'));
  const L=LINTASAN[S.trek],bos=no===-4?bosMusim(S.musim.n,S.musim.babak):null,l=bos||(no>=0?lawanKelas(S.trek,S.kelas)[no]:null),p=spekKu(L,null,L.jarak,true),h=S.hantu[S.trek],D=SULIT[S.sulit];
  if(no!==-1&&no!==-5&&!(l&&S.kelas==='bebas'))tanpaNos(p);
  if(U().rusak){R=null;dialog(`<h2>Piston bolong</h2><p>Servis dulu di tab Mesin. ${S.koin<biayaServis()?'Koinmu kurang, jadi bengkel mengerjakannya gratis kali ini.':''}</p><div class="pil"><button data-a="bengkel" class="uta">Ke bengkel</button></div>`);if(S.koin<biayaServis()){U().rusak=false;simpan()}return}
  R={no,L,p,s:baru(p),log:[],oper:[],titik:{},catat:0,panasK:0,fase:'siap',tahan:0,t:0,et:0,rekam:[],maks:0,suhu0:suhuKini(U()),santai:S.santai,gas:0,reaksi:null,tm:0,t0:0};
  // kondisi hari itu: tenaga lawan naik turun sekitar 1,5 persen, jadi hasil spek yang sama tidak selalu sama
  const hari=q=>{const f=.985+Math.random()*.03;return {...q,T:q.T*f,cap:q.cap*f}}, telat=t=>Math.max(.1,t+D.r)*(.88+Math.random()*.24);
  const gaya=(id,n,lv)=>({...DASAR[id],...acakDari(Object.values(GAYA))[1],cat:acakDari(WARNA),aksen:acakDari(WARNA),helm:acakDari(WARNA),baju:acakDari(WARNA),plat:n.toUpperCase(),knalpot:lv});
  if(l){const q=hari(l.p);R.hadiah=l.hadiah*D.h;R.d={nama:l.nama,id:l.id,p:q,s:mulaiOto(q),reaksi:telat(l.telat),x:0,g:gaya(l.id,l.nama,l.lv),selesai:null}}
  else if(no===-2||no===-3){const [,f,rk]=no===-2?LAWAN_T[TR]:[0,1,.46],n=acakDari(NAMA_T),lv={...U().lv,nitro:0},dua=MOTOR[S.motor].dua,ccP=ccKelas(S.motor,ccKu());
    // pilih motor lain yang jenis langkahnya sama, cc kelas sama, racikan berlawanan, lalu setel girnya
    const lain=Object.keys(MOTOR).filter(k=>k!==S.motor&&!MOTOR[k].dua===!dua),id=acakDari(lain),me=rakit(ccP/(MOTOR[id].dua?1.3:1),U().mesin.s/U().mesin.b>1.02?.93:1.11),buat=st=>spek(id,lv,st,L,{mesin:me,ban:U().rupa.ban});
    let q=buat(setelOto(buat,L.jarak,MOTOR[id].rol)); const ku=perkiraan(tanpaNos(spekKu(L,null,L.jarak)),L.jarak).t;
    // bawaan pabrik yang belum dikorek bisa jauh beda: samakan sampai selisih kecil
    for(let i=0;i<5;i++){const e=perkiraan(q,L.jarak).t/ku;if(Math.abs(e-1)<.008)break;const k=Math.min(1.35,Math.max(.7,e**2.6));q={...q,T:q.T*k,cap:q.cap*k}}
    q=hari({...q,T:q.T*f,cap:q.cap*f}); if(no===-3)R.hadiah=hadiahDuel();
    R.d={nama:n,id,p:q,s:mulaiOto(q),reaksi:telat(rk),x:0,g:gaya(id,n,U().lv.knalpot||0),selesai:null}}
  else if(no===-5){const c=calon(racikLawan),q=spekC(c,L,L.jarak);R.d={nama:c.nama,id:c.j,p:q,s:mulaiOto(q),reaksi:telatC(),x:0,g:rupaC(c),selesai:null}}
  else if(h) R.d={nama:'Bayangan',hantu:h,s:baru(p),x:0,g:rupaKu(),selesai:null};
  if(bos){R.biaya=Math.min(S.koin,biayaMusim(S.musim.n));S.koin-=R.biaya} if(no===-3){if(taruh>S.koin)taruh=0;R.taruh=taruh;S.koin-=taruh} if(bos||R.taruh)simpan();
  R.risiko=S.risiko; if(S.risiko!=='mati'){const u=U(); if(S.risiko==='nyata'&&Math.random()<peluangPutus(u.tali??1))R.putusDi=L.jarak*(.08+Math.random()*.75);
    if(S.risiko==='nyata'&&R.d&&R.d.p&&R.d.id&&(no>=0||no===-3||no===-2)&&!R.taruh&&Math.random()<.05)R.d.gagal={x:L.jarak*(.25+Math.random()*.6),jenis:Math.random()<.45?'jatuh':'mogok'}}
  R.tiga=pakai3D()&&Tiga.siapkan(S.trek,L.jarak,rupaKu(),R.d?R.d.g:null,!!(R.d&&R.d.hantu),diDunia); R.dunia=diDunia&&R.tiga; $('tgB').hidden=!R.dunia; $('dunia').hidden=true; if(R.tiga)Tiga.kamera=S.kamera; $('trek').style.visibility=R.tiga?'hidden':'visible'; $('kam').hidden=!R.tiga;
  $('bn').disabled=!p.nos; $('bo').disabled=!!p.cvt; $('kendali').classList.toggle('matic',!!p.cvt); $('bk').firstChild.data=p.cvt?'Rem':'Kopling';
  {const q=(n,j,c)=>`<div><span>${esc(n)}</span><small>${MOTOR[j].nama} · ${rb(c)} cc</small></div>`; $('vs').innerHTML=R.d&&R.d.id?q('Kamu',S.motor,p.cc)+'<b>VS</b>'+q(R.d.nama,R.d.id,R.d.p.cc):''; $('vs').hidden=true; $('posisi').hidden=true} $('balap').hidden=false; pesan((p.cvt?'Tahan Rem dan Gas':'Tahan Kopling dan Gas')); lampu(0); pasangSuara(); Miring.kalibrasi(); $('pl').hidden=!R.d; lalu=0; if(!jalan){jalan=true;requestAnimationFrame(putar)}
}
const pesan=t=>{if($('pesan').textContent!==t)$('pesan').textContent=t};
function lampu(n,salah){[...$('lampu').children].forEach((e,i)=>e.className=salah?'m':i<3?(n>i&&n<4?'k':''):(n===4?'h':''))}
let jalan=false,lalu=0,lambat=.016,hit=0; const hening=matchMedia('(prefers-reduced-motion:reduce)').matches;
const zona=p=>p.cvt?[p.gigit*.86,p.gigit*1.18]:[p.red*.56,p.red*.74];
function oper(d=1){ const rl=R&&R.s.rpm; if(R&&R.fase==='lari'&&(d>0?naik:turun)(R.p,R.s)){ const r=rl/R.p.red; if(A&&A.lain)A.lain.hentak(d>0?1:.7); if(d>0){R.nanti={ke:R.s.gigi+1,dari:rl,t:R.et}; const u=U(); if(r>.86&&!R.p.dua&&(u.lv.knalpot||0)>1){letup(u.silenser==='lepas'?3:1);R.s.letup=.16} } if(d>0)kilas(r>.985?'Telat, kena limiter':r>.86?'Oper pas!':'Terlalu cepat'); } }
let kl=0; const kilas=t=>{pesan(t);kl=.8};
function tik(dt){
  const r=R,s=r.s,p=r.p,z=zona(p);
  r.gas+=((T.gas?1:0)-r.gas)*Math.min(1,dt*(T.gas?14:18));
  if(kl>0&&(kl-=dt)<=0)pesan('');
  if(r.fase==='siap'||r.fase==='lampu'){
    s.rpm=Math.max(1500,Math.min(p.red,s.rpm+(T.gas?5200:-3800)*dt)); if(s.rpm>=p.red)s.rpm-=500;
    if(p.cvt&&T.kop&&s.rpm>p.gigit*1.22){r.panasK+=dt*(s.rpm/p.gigit-1)*5;if(r.panasK>2.2&&!r.ingat){r.ingat=1;kilas('Kampas panas, turunkan gas!')}}
    if(r.fase==='siap'){ r.tSiap=(r.tSiap||0)+dt; r.tahan=T.kop&&T.gas?r.tahan+dt:Math.max(0,r.tahan-dt*.3); if(r.tahan>.35){r.fase='lampu';r.tm=0;r.n=0;r.hijau=2+Math.random()*.9;pesan('Jaga jarum di zona hijau')} }
    else { r.tm+=dt; const n=Math.min(3,Math.floor(r.tm/.5)); if(n!==r.n){r.n=n;lampu(n);bip(440)}
      if(!T.kop){r.fase='selesai';lampu(0,true);bip(150,.5);r.curi=true;akhir();return}
      if(r.tm>=r.hijau){r.fase='lari';r.t=0;lampu(4);bip(880,.35);pesan(p.cvt?'Lepas rem!':'Lepas kopling!')} }
    return;
  }
  if(r.fase==='lari'){
    r.t+=dt;
    if(r.reaksi===null&&!T.kop){r.reaksi=r.t;const q=s.rpm;r.startOk=q>=z[0]&&q<=z[1];kilas(q<z[0]?'Putaran kurang':q>z[1]?'Ban selip':'Start sempurna!')}
    if(r.reaksi===null){s.rpm=Math.max(1500,Math.min(p.red-200,s.rpm+(T.gas?5200:-3800)*dt))}
    else { r.et+=dt; const x0=s.x; langkah(p,s,s.tumbang||r.putus?{gas:0,kopling:true,santai:true}:{gas:r.gas,kopling:T.kop,nos:T.nos,santai:r.santai,bantu:r.santai,badan:r.badan||0},dt); telemetri(r,s,x0,dt); r.maks=Math.max(r.maks,s.v); if(r.rekam.length<=r.et/.1)r.rekam.push(+s.x.toFixed(2)); if(s.jatuh>.68)kilas('Roda depan ketinggian!'); if(s.v<.3&&r.et>1&&!kl)pesan('Tahan Gas') }
    kejadian(r,s,p,dt);
    const d=r.d; if(d){ if(d.hantu){const i=r.t/.1,a=Math.floor(i),h=d.hantu;d.s.v=((h[a+1]??0)-(h[a]??0))*10;d.x=a+1<h.length?h[a]+(h[a+1]-h[a])*(i-a):h[h.length-1]+40*(i-h.length+1)*.1;d.s.v=Math.max(0,d.s.v)}
      else if(r.t>d.reaksi){jalanDia(d,dt);d.x=d.s.x} if(d.selesai===null&&d.x>=r.L.jarak)d.selesai=r.t }
    if(s.x>=r.L.jarak&&!s.tumbang){r.fase='lewat';r.gagal=null;r.total=r.t;r.tm=0;r.menang=!d||d.selesai===null;pesan(!d?'Finis!':r.menang?'Menang!':'Kalah');kl=0;bip(r.menang?990:220,.5);if(A&&A.lain)A.lain.sorak(r.menang?1:.55)}
    return;
  }
  if(r.fase==='lewat'){ r.tm+=dt;r.t+=dt; langkah(p,s,{gas:.12,santai:true},dt); s.v*=1-dt*.5; if(p.g&&s.rpm>p.red*.95)naik(p,s); const d=r.d; if(d){if(d.hantu)d.x+=d.s.v*dt;else{jalanDia(d,dt);d.x=d.s.x}if(d.selesai===null&&d.x>=r.L.jarak)d.selesai=r.t} s.oleng=Math.max(0,(s.oleng||0)-dt*1.2); if(r.tm>1.6){r.fase='selesai';akhir()} }
}
// ---------- oleng, jatuh, dan kerusakan ----------
const tumbangkan=(s,arah)=>{s.tumbang=.0001;s.sisi=arah||(Math.random()<.5?-1:1);s.vJatuh=s.v;s.oleng=1};
function seret(s,dt){ s.tumbang+=dt; s.v=Math.max(0,s.v-(6.5+s.v*.12)*dt) } // motor rebah menyeret aspal
function jalanDia(d,dt){ const q=d.s,G=d.gagal; if(G&&!G.sudah&&q.x>=G.x){G.sudah=1;if(G.jenis==='jatuh'){tumbangkan(q,-1);bantingan(.5)}pesan(`${d.nama} ${G.jenis==='jatuh'?'jatuh':'mogok'}!`);kl=1.4}
  if(q.tumbang){langkah(d.p,q,{gas:0,kopling:true,santai:true},dt);seret(q,dt)} else if(G&&G.sudah){langkah(d.p,q,{gas:0,kopling:true,santai:true},dt);q.rpm=Math.max(900,q.rpm-2000*dt)} else otomatis(d.p,q,dt) }
function gagalFinis(r,jenis){ if(r.gagal)return; r.gagal=jenis; r.tGagal=0 }
function kejadian(r,s,p,dt){ if(r.risiko==='mati'||r.reaksi===null)return; const nyata=r.risiko==='nyata',u=U();
  if(r.gagal){ r.tGagal+=dt; if(s.tumbang)seret(s,dt); if((s.v<.4&&r.tGagal>1.5)||r.tGagal>9){r.fase='selesai';akhir()} return }
  // oleng: pengendara harus mengangkat gas sebentar
  const o=olengLangkah(p,s,{gas:r.gas,badan:r.badan||0,bantu:r.santai},dt); r.olengMaks=Math.max(r.olengMaks||0,o);
  if(o>.45&&!r.awas){r.awas=1;kilas('Oleng! Angkat gas sebentar');bip(300,.12,.1)} else if(o<.2&&r.awas){r.awas=0;if(r.gas<.9)kilas('Selamat, gas lagi!')}
  if(o>=1){ if(nyata){tumbangkan(s);bantingan(1);pesan('Jatuh!');kl=0;gagalFinis(r,'jatuh');r.sebab=r.sebabO||sebabOleng(p,s);return} s.oleng=.9 }
  // V-belt atau rantai putus
  if(r.putusDi&&s.x>=r.putusDi&&!r.putus){r.putus=1;letup(3);pesan(`${namaTali()} putus!`);kl=0;gagalFinis(r,'putus');return}
  // busi lemah dan mesin kepanasan membuat tenaga tersendat
  const suhu=r.suhu0+s.kerja*.055*(MOTOR[S.motor].air?.6:1), b=(u.busi??1)<.4?(.4-u.busi)*4:0, pn=suhu>128?Math.min(1.6,(suhu-128)*.05):0;
  if((b||pn)&&r.gas>.5&&Math.random()<(b+pn)*dt){s.potong=.1+Math.random()*.16;letup(1);if(!r.kabarB){r.kabarB=1;kilas(pn>b?'Mesin kepanasan, brebet!':'Busi lemah, brebet!')}}
  if(nyata&&suhu>146&&!s.jebol&&Math.random()<(suhu-146)*.012*dt){s.jebol=true;r.ngancing=1;u.rusak=true;letup(4);kilas('Mesin ngancing!');s.oleng=(s.oleng||0)+.55} }
const sebabOleng=(p,s)=>p.bengkok>.2?'Rangka masih bengkok bekas jatuh. Servis dulu.':p.liuk>.05?`Mesinmu ${rb(p.liuk*100)}% di atas batas rangka, jadi motor meliuk di kecepatan tinggi. Naikkan Rangka ringan atau kecilkan mesin.`:p.aus<.4?'Ban sudah aus dan licin. Servis dulu.':s.tinggi||s.w>.1?'Roda depan mendarat dari standing yang terlalu tinggi.':'Ban selip terlalu lama saat motor sudah kencang.';
function bantingan(k){ if(!A||!S.suara)return; const x=A.x,t=x.currentTime,n=Math.floor(x.sampleRate*1.5),b=x.createBuffer(1,n,x.sampleRate),d=b.getChannelData(0); for(let i=0;i<n;i++){const q=i/x.sampleRate;d[i]=(Math.random()*2-1)*(Math.exp(-q*9)+.32*Math.exp(-q*2.2)*(.6+.4*Math.sin(q*70)))} const s=x.createBufferSource(),f=x.createBiquadFilter(),v=x.createGain();s.buffer=b;f.type='bandpass';f.frequency.value=900;f.Q.value=.5;v.gain.value=.5*k;s.connect(f).connect(v).connect(A.out);s.start(t);try{if(navigator.vibrate&&k===1)navigator.vibrate([80,40,160])}catch(e){} }
function telemetri(r,s,x0,dt){ const q=r.titik; s.letup=Math.max(0,(s.letup||0)-dt);
  if(!q.ft60&&s.x>=18.29)q.ft60=r.et; if(!q.k60&&s.v>=16.667)q.k60=r.et; if(!q.k100&&s.v>=27.778)q.k100=r.et; const a=r.L.jarak-20; if(!q.jebak&&s.x>=a)q.jebak=r.et; q.g=Math.max(q.g||0,s.a); if(s.spin>.05)q.selip=(q.selip||0)+dt;
  if(r.et>=r.catat){r.catat+=.05;r.log.push([r.et,s.v*3.6,s.rpm])}
  if(r.nanti&&s.jeda<=0){r.oper.push({...r.nanti,jadi:s.rpm});r.nanti=null}
  const p=r.p,K=p.knock+(s.nyala?(p.jenisNos==='basah'?.5:1.2):0); if(s.ngelitik>.35&&!r.tahuK){r.tahuK=1;kilas('Ngelitik! Kompresi terlalu tinggi')} if(s.lewatKlep>.4&&!r.tahuF){r.tahuF=1;kilas('Klep mengambang!')}
  if(K>1.6&&!s.jebol&&Math.random()<(K-1.6)*.05*dt){s.jebol=true;U().rusak=true;letup(4);kilas('Piston bolong!')} if(s.jebol)s.v=Math.max(0,s.v-5*dt); if(s.jebol&&s.v<1.5&&!r.gagal){r.fase='selesai';r.mogok=true;akhir()} }
function panelTele(r){ const q=r.titik,b=(n,v)=>v?`<dt>${n}</dt><dd>${v}</dd>`:'',tr=q.jebak?20/(r.et-q.jebak)*3.6:0,L=r.log,W=300,H=110,tm=L.length?L[L.length-1][0]:1,vm=Math.max(...L.map(a=>a[1]),1)*1.08,jl=(i,m)=>L.map((a,n)=>(n?'L':'M')+(a[0]/tm*W).toFixed(1)+' '+(H-a[i]/m*H).toFixed(1)).join('');
  return `<details><summary>Telemetri</summary><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="Grafik kecepatan dan putaran mesin"><path d="${jl(2,r.p.red*1.08)}" fill="none" stroke="#aab1c2" stroke-width="1.6" vector-effect="non-scaling-stroke"/><path d="${jl(1,vm)}" fill="none" stroke="#ff5a3c" stroke-width="3" vector-effect="non-scaling-stroke"/></svg><p>Merah: kecepatan. Abu-abu: putaran mesin.</p><dl class="angka">${b('60 kaki (18,3 m)',q.ft60&&dt2(q.ft60)+' dtk')}${b('0–60 km/jam',q.k60&&dt2(q.k60)+' dtk')}<dt>0–100 km/jam</dt><dd>${q.k100?dt2(q.k100)+' dtk':'belum tercapai'}</dd>${b('Trap speed (20 m akhir)',tr&&rb(tr)+' km/jam')}${b('Akselerasi puncak',q.g&&dt2(q.g/9.81)+' g')}<dt>Ban selip</dt><dd>${dt2(q.selip||0)} dtk</dd>${r.p.cvt?b('Rata-rata rpm setelah 60 kaki',(()=>{const a=L.filter(x=>x[0]>(q.ft60||0));return a.length&&rb(a.reduce((m,x)=>m+x[2],0)/a.length)})())+b('Rpm tenaga puncak',rb(r.p.rpmHp)):r.oper.map(o=>`<dt>Oper ke ${o.ke}</dt><dd>${rb(o.dari)} → ${rb(o.jadi)} (−${rb(Math.max(0,o.dari-o.jadi))})</dd>`).join('')}<dt>Suhu mesin sekarang</dt><dd>${rb(suhuKini(U()))} °C</dd><dt>Sisa kampas</dt><dd>${rb((U().kampas??1)*100)}%</dd></dl></details>` }
// balapan yang dimulai dari mode Eksplor: tawarkan jalan-jalan lagi di semua jenis hasil
function akhir(){ const dr=R&&R.dunia; akhirInti(); if(dr&&!$('dlg').hidden){const p=$('kotak').querySelector('.pil:last-of-type')||$('kotak').querySelector('.pil');if(p)p.insertAdjacentHTML('beforeend','<button data-a="modeD" data-v="eksplor">Lanjut eksplor</button>')} }
function akhirInti(){
  const r=R,k=S.trek,d=r.d; T.gas=T.kop=T.nos=false; document.querySelectorAll('#kendali .on').forEach(b=>b.classList.remove('on')); mesinBunyi(1500,0,false); let h=0,baruR=false;
  { const u=U(),s=r.s,air=MOTOR[S.motor].air?.6:1; if(!r.curi){u.panas={t:Math.min(155,suhuKini(u)+s.kerja*.055*air+s.ngelitik*5),at:Date.now()};u.kampas=Math.max(0,(u.kampas??1)-Math.min(.12,s.gesek*AUS)-Math.min(.12,r.panasK*.008));u.aus=Math.max(0,(u.aus??1)-.015-Math.min(.06,(r.titik.selip||0)*.04)); if(r.risiko!=='mati'){const beban=Math.min(1.6,r.p.T/(MOTOR[S.motor].T*2.4)),j=Math.min(1,s.x/r.L.jarak)*(.6+r.L.jarak/800); u.tali=r.putus?0:Math.max(0,(u.tali??1)-(.012+.028*beban)*j*(r.p.cvt&&r.p.T>r.p.tahanBelt?1.5:1)); u.busi=Math.max(0,(u.busi??1)-.012*j-Math.min(.15,s.ngelitik*.03)); if(r.gagal==='jatuh')u.bengkok=Math.min(1,(u.bengkok||0)+.12+Math.min(.5,(s.vJatuh||0)/70)) }}simpan() }
  if(r.gagal){ const jt=r.gagal==='jatuh',b=biayaServis(),nama=r.d&&r.d.id?r.d.nama:''; S.riwayat=[[Date.now(),k,S.motor,Math.round(r.p.cc),nama,0,-1,jt?1:2],...S.riwayat].slice(0,30);simpan();
    dialog(`<h2>${jt?'Jatuh':'Mogok'}</h2><p>${jt?`Motor jatuh di kecepatan ${rb((r.s.vJatuh||0)*3.6)} km/jam, ${rb(r.s.x)} m dari start. Pembalapnya selamat.`:`${namaTali()} putus ${rb(r.putusDi)} m dari start.`}</p><p><b>Penyebab:</b> ${jt?r.sebab:`umur ${namaTali()} sudah tipis. Servis sebelum sisa umurnya di bawah 40%.`}</p>${jt?'<p>Lain kali, saat motor mulai goyang dan tombol Gas berkedip, angkat gas sebentar sampai lurus lagi.</p>':''}<dl class="angka">${jt?`<dt>Rangka bengkok</dt><dd>${rb((U().bengkok||0)*100)}%</dd>`:''}<dt>Biaya servis</dt><dd>${rb(b)} koin</dd>${r.taruh?`<dt>Taruhan</dt><dd>−${rb(r.taruh)} koin</dd>`:''}${r.biaya?`<dt>Pendaftaran</dt><dd>−${rb(r.biaya)} koin</dd>`:''}</dl>${panelTele(r)}<div class="pil">${b>0?`<button data-a="servisUlang" class="uta">${S.koin>=b?'Servis, lalu ulang':'Servis gratis, lalu ulang'}</button>`:''}<button data-a="${r.no===-2?'turnamen':'ulang'}">Ulang tanpa servis</button><button data-a="bengkel">Ke bengkel</button><button data-a="pulang">Selesai, ke home</button></div>`);return}
  if(r.mogok){dialog(`<h2>Mogok</h2><p>${r.ngancing?'Mesin ngancing karena kepanasan. Tunggu dingin sebelum balapan lagi, terutama setelah beberapa balapan beruntun. Kompresi':'Piston bolong karena detonasi. Kompresi'} ${r.p.cr.toFixed(1).replace('.',',')} : 1, batas amannya ${r.p.crAman.toFixed(1).replace('.',',')} : 1. Nitro dan mesin panas ikut menurunkan batas itu.</p>${panelTele(r)}<div class="pil"><button data-a="bengkel" class="uta">Ke bengkel</button><button data-a="pulang">Selesai, ke home</button></div>`);return}
  if(r.curi){dialog(`<h2>Start curian</h2><p>${r.p.cvt?'Rem':'Kopling'} terlepas sebelum lampu hijau. Tunggu lampu paling kanan menyala.${r.taruh?` Taruhan ${rb(r.taruh)} koin hangus.`:''}${r.biaya?` Pendaftaran ${rb(r.biaya)} koin tidak kembali.`:''}</p><div class="pil"><button data-a="ulang" class="uta">Coba lagi</button><button data-a="pulang">Selesai, ke home</button></div>`);return}
  if(r.no>=0){const kk=k+'-'+S.kelas,m=S.menang[kk]||0,H=r.hadiah;h=r.menang?(r.no<m?H*.6:H):H*.3;if(r.menang&&r.no>=m)S.menang[kk]=r.no+1}else if(r.no===-4)h=r.menang?r.hadiah:0;else if(r.no===-3)h=r.menang?r.hadiah:r.hadiah*.3;else if(r.no===-2)h=r.menang?hadiahT(TR):hadiahT(0)*.3;else h=r.L.jarak*(d&&r.menang?2:1);
  h=Math.round(h/10)*10;S.koin+=h; if(!S.rekor[k]||r.et<S.rekor[k]){baruR=true;S.rekor[k]=+r.et.toFixed(3);S.hantu[k]=r.rekam.concat(r.L.jarak)}
  let tambahan=''; if(r.taruh){if(r.menang)S.koin+=r.taruh+untung(r.taruh);tambahan+=`<dt>Taruhan</dt><dd>${r.menang?'+'+rb(untung(r.taruh)):'−'+rb(r.taruh)} koin</dd>`} if(r.biaya)tambahan+=`<dt>Pendaftaran</dt><dd>−${rb(r.biaya)} koin</dd>`;
  let sabuk=0; if(r.no===-4&&r.menang){const m=S.musim;if(++m.babak>4){sabuk=hadiahMusim(m.n);S.koin+=sabuk;m.babak=0;m.n++;m.sabuk++;tambahan+=`<dt>Juara Musim ${m.n-1}</dt><dd>+${rb(sabuk)} koin, 1 sabuk</dd>`}}
  for(const [t,n] of catatTarget(r,baruR))tambahan+=`<dt>Target: ${t}</dt><dd>+${rb(n)} koin</dd>`;
  if(r.no===-5){const a=bulat2(perkiraan(r.p,r.L.jarak).t)-bulat2(perkiraan(d.p,r.L.jarak).t);tambahan+=`<dt>Racikanmu di atas kertas</dt><dd>${Math.abs(a)<.005?'seimbang':dt2(Math.abs(a))+' dtk lebih '+(a<0?'cepat':'lambat')}</dd>`}
  const dulu=S.riwayat.find(x=>x[1]===k&&x[2]===S.motor&&x[5]>0),bdk=dulu?r.et-dulu[5]:0; if(dulu)tambahan+=`<dt>Dibanding larimu sebelumnya</dt><dd>${Math.abs(bdk)<.005?'sama':(bdk<0?'lebih cepat ':'lebih lambat ')+dt2(Math.abs(bdk))+' dtk'}</dd>`;
  S.riwayat=[[Date.now(),k,S.motor,Math.round(r.p.cc),d?d.nama:'',+r.et.toFixed(3),d?(r.menang?1:-1):0,h],...S.riwayat].slice(0,30);
  simpan();
  const tt=r.no===-2,juara=tt&&r.menang&&TR===2,lanjut=tt&&r.menang&&TR<2,bb=TR; if(juara){S.piala=(S.piala||0)+1;simpan()} if(lanjut)TR++;
  const beda=d&&d.selesai!==null?Math.abs(d.selesai-r.total):null;
  const pot=perkiraan(r.p,r.L.jarak).t,potL=d&&d.id?perkiraan(d.p,r.L.jarak).t:0; let saran='';
  if(d&&d.id&&!r.menang){
    const u=U(),lv=u.lv,gr=u.oto===false?pot-perkiraan(spek(S.motor,lv,girOto(S.motor,u,lv,r.L,r.L.jarak),r.L,opsi(u,true)),r.L.jarak).t:0;
    const lemah=Object.keys(PART).filter(x=>x!=='nitro').sort((a,b)=>(lv[a]||0)-(lv[b]||0))[0];
    saran=[[gr,`gir belum cocok, rugi ${dt2(gr)} dtk. Nyalakan Gir otomatis di tab Setelan.`],
      [pot-gr-potL,`motor lawan lebih kencang ${dt2(pot-gr-potL)} dtk. ${(lv[lemah]||0)<MAKS?`Part terlemahmu ${namaPart(lemah,S.motor)} (${lv[lemah]||0}/5). cc besar perlu part lain yang ikut naik.`:'Part kamu sudah penuh, coba racikan piston dan langkah lain.'}`],
      [r.et-pot-.2,r.p.cvt?`putaran start, rugi ${dt2(r.et-pot)} dtk dari potensi motormu. Lepas rem di zona hijau.`:`oper gigi dan putaran start, rugi ${dt2(r.et-pot)} dtk dari potensi motormu. Lepas kopling di zona hijau dan oper saat tombolnya menyala.`],
      [r.reaksi-.2,`reaksi start ${dt2(r.reaksi)} dtk. Lepas kopling begitu lampu hijau menyala.`]].sort((a,b)=>b[0]-a[0])[0];
    saran=saran[0]>.02?saran[1]:'tidak ada yang menonjol. Ini cuma selisih tipis, coba lagi.';
  }
  dialog(`<h2>${juara||sabuk?'Juara!':lanjut?'Lolos '+LAWAN_T[bb][0].toLowerCase():!d?'Finis!':r.menang?'Menang!':'Kalah tipis'.slice(0,beda!==null&&beda<.4?11:5)}</h2><dl class="angka"><dt>Reaksi</dt><dd>${dt2(r.reaksi)} dtk</dd><dt>Waktu tempuh${baruR?', rekor baru':''}</dt><dd>${dt2(r.et)} dtk</dd><dt>Potensi motormu</dt><dd>${dt2(pot)} dtk</dd>${d&&d.id?`<dt>Potensi motor ${esc(d.nama)}</dt><dd>${dt2(potL)} dtk</dd>`:''}<dt>Kecepatan tertinggi</dt><dd>${rb(r.maks*3.6)} km/jam</dd>${d&&d.id?`<dt>Mesinmu</dt><dd>${ukuranMesin(r.p.b,r.p.s)}, ${rb(r.p.cc)} cc</dd><dt>Mesin ${esc(d.nama)}</dt><dd>${ukuranMesin(d.p.b,d.p.s)}, ${rb(d.p.cc)} cc${setara(d.id,d.p.cc)}</dd>`:''}${beda!==null?`<dt>Selisih dengan ${esc(d.nama)}</dt><dd>${dt2(beda)} dtk</dd>`:''}<dt>Hadiah</dt><dd>+${rb(h)} koin</dd>${tambahan}</dl>${tt&&!r.menang?`<p>Langkahmu berhenti di ${LAWAN_T[bb][0].toLowerCase()}.</p>`:''}${saran?`<p><b>Yang paling merugikan:</b> ${saran}</p>`:''}${panelTele(r)}<div class="pil"><button data-a="${lanjut?'babak':tt?'turnamen':r.no===-4&&r.menang?'keMusim':'ulang'}" class="uta">${lanjut?'Ke '+LAWAN_T[TR][0].toLowerCase():tt?'Turnamen baru':r.no===-4&&r.menang?(sabuk?'Lihat musim baru':'Bos berikutnya'):r.taruh?'Duel lagi, taruhan '+rb(Math.min(taruh,taruh>S.koin?0:taruh)):'Balap lagi'}</button>${r.no===-5?'<button data-a="keRacik">Ganti lawan</button>':''}<button data-a="bengkel">Upgrade</button><button data-a="pulang">Selesai, ke home</button></div>`);
}
function tako(){
  const [c,w,h]=kanvas($('tako')),p=R.p,s=R.s,x=w/2,y=h*.6,r=Math.min(w/2-4,h*.57),a=v=>Math.PI*.86+v*Math.PI*1.28,z=zona(p),J='"Barlow Condensed",Impact,sans-serif';
  const op=p.g&&R.fase==='lari'&&R.reaksi!==null&&s.kop>=1&&Math.abs(s.rpm-s.v/p.r*9.549*p.g[s.gigi]*(1+s.spin))<250&&s.rpm>p.red*.86&&s.gigi<p.g.length-1;
  const ruas=(u0,u1,wr,t)=>{const N=30;for(let i=0;i<N;i++){const u=(i+.5)/N;if(u<u0||u>u1)continue;c.beginPath();c.arc(x,y,r-t/2-1,a(i/N+.006),a((i+1)/N-.006));c.strokeStyle=typeof wr==='function'?wr(u):wr;c.lineWidth=t;c.stroke()}};
  c.save();c.beginPath();c.arc(x,y,r,a(0)-.05,a(1)+.05);c.lineTo(x,y);c.fillStyle='rgba(6,7,10,.5)';c.fill();c.restore();
  const n=Math.min(1,s.rpm/p.red);ruas(0,1,u=>u>.93?'rgba(255,60,50,.55)':'rgba(255,255,255,.2)',9);ruas(0,n,u=>u>.93?'#ff3b30':u>.7?'#ff9a1f':'#f4f6fa',9);
  if(R.fase==='siap'||R.fase==='lampu'||R.reaksi===null){const ok=s.rpm>=z[0]&&s.rpm<=z[1];c.beginPath();c.arc(x,y,r-14,a(z[0]/p.red),a(z[1]/p.red));c.strokeStyle='#2fe06b';c.lineWidth=ok?8:5;c.stroke()}else if(p.cvt){c.beginPath();c.arc(x,y,r-14,a(p.rpmHp/p.red-.06),a(Math.min(1,p.rpmHp/p.red+.04)));c.strokeStyle='#ffd21f';c.lineWidth=4;c.stroke()}
  c.textAlign='center';c.textBaseline='alphabetic';c.fillStyle='#fff';c.shadowColor='#000';c.shadowBlur=6;c.font=`italic 800 ${r*.78}px ${J}`;c.fillText(rb(s.v*3.6),x-2,y+r*.2);c.font=`700 ${Math.max(13,r*.2)}px ${J}`;c.fillStyle='#d3d7e0';c.fillText('km/jam',x,y+r*.42);
  c.font=`italic 800 ${r*.36}px ${J}`;c.fillStyle=op?'#ffd21f':'#fff';c.fillText(p.cvt?'A':R.reaksi===null?'N':s.gigi+1,x,y-r*.46);c.shadowBlur=0;
  if(p.nos){const L=w*.7,x0=(w-L)/2,y0=h-7;for(let i=0;i<10;i++){c.fillStyle=(i+.5)/10<s.nos/p.nos?(s.nyala?'#c8ecff':'#2fa8ff'):'rgba(255,255,255,.18)';c.beginPath();const q=x0+i*L/10;c.moveTo(q+3,y0);c.lineTo(q+L/10,y0);c.lineTo(q+L/10-3,y0+6);c.lineTo(q,y0+6);c.fill()}}
  $('bg').style.boxShadow=(s.oleng||0)>.45&&!s.tumbang?`0 0 0 ${4+Math.round(Math.sin(performance.now()/60)*2)}px #ff7a1a`:'none';
  $('bo').style.boxShadow=op?'0 0 0 4px #fff':'none';
}
function putar(t){
  if(!R||$('balap').hidden){jalan=false;mesinBunyi(1500,0,false);return}
  requestAnimationFrame(putar);
  let dt=lalu?Math.min(.05,(t-lalu)/1000):0;lalu=t; Miring.baca(dt); const mm=Miring.nyala; R.badan=mm&&S.miring.mode!=='kamera'?Miring.nilai.maju:0; $('hudMiring').hidden=!mm; if(mm)gambarM($('hudMiring')); const n=Math.ceil(dt*240);for(let i=0;i<n&&R.fase!=='selesai';i++)tik(dt/n);
  const d=R.d, data={trek:S.trek,jarak:R.L.jarak,saya:{x:R.s.x,s:R.s,g:rupaKu()},dia:d||null,t:t/1000,dt,tenang:hening,badan:R.badan,geser:mm&&S.miring.mode==='kamera'?Miring.nilai.kanan:0,fase:R.fase,tSiap:R.tSiap,
    kendali:{gas:R.gas,kop:T.kop,menang:R.menang,cvt:!!R.p.cvt,red:R.p.red,satuKaki:!R.p.cvt,keras:(U().kaki||{}).keras},kendaliDia:d&&d.p?{gas:R.fase==='siap'?.1:.8,kop:R.fase!=='lari',menang:!R.menang,cvt:!!d.p.cvt,red:d.p.red,satuKaki:!d.p.cvt}:{gas:0,red:R.p.red,cvt:!!R.p.cvt}};
  if(!(R.tiga&&Tiga.balap($('layar'),data))){ $('trek').style.visibility='visible'; const [c,w,h]=kanvas($('trek')); balapan(c,w,h,data) }
  // turunkan ketajaman sedikit demi sedikit kalau perangkat kewalahan
  if(R.tiga&&dt>0&&R.fase!=='selesai'){lambat=lambat*.97+dt*.03;if(++hit>70&&lambat>Tiga.batas){hit=0;lambat=.016;Tiga.turunkan()}}
  tako();
  $('wkt').textContent=dt2(R.et);const pc=v=>Math.min(100,v/R.L.jarak*100)+'%';$('pm').style.left=pc(R.s.x);if(d)$('pl').style.left=pc(d.x);$('lampu').hidden=R.fase==='siap'||R.fase==='lari'&&R.s.x>6||R.fase==='lewat'||R.fase==='selesai'; $('vs').hidden=!(R.fase==='siap'&&d&&d.id); { const q=!d||R.fase==='siap'||R.fase==='lampu'; $('posisi').hidden=q; if(!q){const n=(R.fase==='lari'?R.s.x>=d.x:R.menang)?1:2;if($('posisi').dataset.n!=n){$('posisi').dataset.n=n;$('posisi').innerHTML=n+'<small>/2</small>'}} }
  mesinBunyi(R.s.rpm,R.gas,R.fase!=='selesai',dt);
}
// ---------- mode Eksplor ----------
let diDunia=false, sD=null, pD=null, pemicuD=null, jalanD=false, laluD=0, zonaLalu='';
const TD={gas:false,rem:false,kiri:false,kanan:false}, TB=T, lepasTD=()=>{for(const k in TD)TD[k]=false;document.querySelectorAll('#kendaliD .on').forEach(b=>b.classList.remove('on'))};
function bukaDunia(dari){ if(!pakai3D())return; siapSuara(); const L=LINTASAN[S.trek]; lepasTD(); sD=Dunia.baru(dari); pD=spekKu(L,null,L.jarak); diDunia=true; pemicuD=null; $('aksiD').hidden=true; zonaLalu='';
  if(!Tiga.siapkan(S.trek,L.jarak,rupaKu(),null,false,true)){diDunia=false;return}
  R=null; $('dlg').hidden=true; $('balap').hidden=true; $('dunia').hidden=false; $('tirai').classList.remove('on'); laluD=0; if(!jalanD){jalanD=true;requestAnimationFrame(putarD)} }
function tutupDunia(){ diDunia=false; if(!$('dunia').hidden){$('dunia').hidden=true;lepasSuara()} }
// layar ditutup sebentar supaya perpindahan ke garis start tidak terasa meloncat
function keDrag(){ if($('tirai').classList.contains('on'))return; lepasTD(); $('tirai').classList.add('on'); setTimeout(()=>{$('tirai').classList.remove('on'); if(!diDunia||$('dunia').hidden)return; lepasSuara(); diDunia=true; mulai(-1)},220) }
// dari tengah lari: lanjut di tempat yang sama. Sesudah hasil keluar: motor menghadap balik ke arah start
function keEksplor(){ const s=R&&R.s, x=s?s.x:0, usai=!$('dlg').hidden&&x>20; bukaDunia({x:Math.min(x,LINTASAN[S.trek].jarak+90),z:usai?-1.3:1.3,h:usai?Math.PI:0,v:s&&$('dlg').hidden?Math.min(6,s.v):0}) }
function putarD(t){
  if($('dunia').hidden){jalanD=false;return} requestAnimationFrame(putarD);
  const dt=laluD?Math.min(.05,(t-laluD)/1000):0, L=LINTASAN[S.trek], diam=!$('dlg').hidden; laluD=t; const c=diam?{gas:false,rem:false,setir:0}:{gas:TD.gas,rem:TD.rem,setir:(TD.kanan?1:0)-(TD.kiri?1:0)};
  for(let i=0,n=Math.ceil(dt*120);i<n;i++)Dunia.langkah(sD,c,dt/n,L.jarak+110); if(dt)Dunia.putaran(sD,pD,dt);
  const p=Dunia.pemicu(sD); if(p!==pemicuD){pemicuD=p;$('aksiD').hidden=!p;if(p)$('aksiD').textContent=p==='bengkel'?'Masuk bengkel':'Mulai drag'}
  const z=Dunia.zona(sD); if(z!==zonaLalu){zonaLalu=z;$('zonaD').textContent=z==='trek'?L.nama:Dunia.NAMA[z]} const v=Math.round(Math.abs(sD.v)*3.6)+' km/jam'; if($('lajuD').textContent!==v)$('lajuD').textContent=v;
  Tiga.dunia($('layarD'),{s:sD,dt,t:t/1000,aktif:p,cvt:!!pD.cvt,red:pD.red,tenang:hening});
  if(dt>0){lambat=lambat*.97+dt*.03;if(++hit>70&&lambat>Tiga.batas){hit=0;lambat=.016;Tiga.turunkan()}}
  if(A&&S.suara){ if(!A.saya){const u=U(),k=(u.lv.knalpot||0)>1;try{A.saya=suaraMesin(A.x,!!MOTOR[S.motor].dua,{red:pD.red,leher:k&&u.leher==='step',silenser:k&&u.silenser==='lepas'},.8)}catch(e){}} if(A.saya)A.saya.set(sD.rpm,sD.gas,.75) }
}
const tekan=(id,k,T=TB)=>{const b=$(id),on=v=>e=>{e.preventDefault();if(b.disabled)return;if(v&&e.pointerId!==undefined)try{b.setPointerCapture(e.pointerId)}catch(_){}b.classList.toggle('on',v);T[k]=v};b.addEventListener('pointerdown',on(true));for(const x of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(x,on(false))};
tekan('dg','gas',TD);tekan('dr','rem',TD);tekan('dk','kiri',TD);tekan('dn','kanan',TD);
$('dunia').addEventListener('contextmenu',e=>e.preventDefault());$('dunia').addEventListener('touchmove',e=>e.preventDefault(),{passive:false});
const TOMBOLD={ArrowUp:'gas',KeyW:'gas',ArrowDown:'rem',KeyS:'rem',ArrowLeft:'kiri',KeyA:'kiri',ArrowRight:'kanan',KeyD:'kanan'};
addEventListener('keydown',e=>{if($('dunia').hidden||!$('dlg').hidden)return;const k=TOMBOLD[e.code];if(k){e.preventDefault();TD[k]=true}else if(!e.repeat&&(e.code==='Enter'||e.code==='KeyF')&&pemicuD){e.preventDefault();AKSI.aksiD()}else if(e.code==='Escape')AKSI.pulang()});
addEventListener('keyup',e=>{const k=TOMBOLD[e.code];if(k)TD[k]=false});addEventListener('blur',lepasTD);document.addEventListener('visibilitychange',()=>{laluD=0;if(document.hidden){lepasTD();if(!$('dunia').hidden)lepasSuara()}});
tekan('bg','gas');tekan('bk','kop');tekan('bn','nos');$('bo').addEventListener('pointerdown',e=>{e.preventDefault();if(!$('bo').disabled)oper()});
$('balap').addEventListener('contextmenu',e=>e.preventDefault());$('balap').addEventListener('touchmove',e=>e.preventDefault(),{passive:false});
const TOMBOL={ArrowUp:'gas',KeyW:'gas',Space:'kop',KeyN:'nos'};
addEventListener('keydown',e=>{if($('balap').hidden||!$('dlg').hidden)return;const k=TOMBOL[e.code];if(k){e.preventDefault();if(k!=='nos'||R.p.nos)T[k]=true}else if(!e.repeat&&(e.code==='ArrowRight'||e.code==='KeyE'))oper();else if(!e.repeat&&(e.code==='ArrowLeft'||e.code==='KeyQ'))oper(-1);else if(e.code==='Escape')AKSI.pulang()});
addEventListener('keyup',e=>{const k=TOMBOL[e.code];if(k&&!$('balap').hidden){e.preventDefault();T[k]=false}});
addEventListener('blur',()=>{T.gas=T.nos=false});document.addEventListener('visibilitychange',()=>{if(document.hidden)mesinBunyi(1500,0,false);lalu=0});
// sensor yang sudah pernah dinyalakan disambung lagi pada sentuhan pertama (iOS mewajibkan sentuhan)
if(S.miring&&S.miring.on){ if(Miring.perluIzin()){const f=e=>{if(e.target.closest('[data-a="miring"]'))return;document.removeEventListener('click',f,true);if(S.miring.on&&!Miring.nyala)nyalakanMiring(true)};document.addEventListener('click',f,true)}else nyalakanMiring(true) }
// ---------- grafik 3D ----------
let mulai3D=false;
function muat3D(){ if(mulai3D)return;mulai3D=true; const gagal=()=>{gagal3D=true;$('petunjuk').hidden=true;lukis()}, e=document.createElement('script');
  e.src=window.Wadah?'lib/three.min.js':'https://cdn.jsdelivr.net/npm/three@0.152.2/build/three.min.js'; e.onerror=gagal; e.onload=()=>{try{Tiga.mulai();Tiga.mutu=S.grafis;Tiga.kamera=S.kamera;gambar()}catch(_){gagal()}}; document.head.append(e) }
Model3D.kabar=()=>{Tiga.modelSiap();if(!R)lukis()};
Tiga.putus=()=>{gagal3D=true;if(!$('dunia').hidden)AKSI.pulang();if(R)R.tiga=false;lukis()};
{ let px=null,py=0,ar=0; const el=$('ruang'); el.addEventListener('pointerdown',e=>{px=e.clientX;py=e.clientY;try{el.setPointerCapture(e.pointerId)}catch(_){}}); el.addEventListener('pointermove',e=>{if(px===null||!pakai3D())return;const dx=e.clientX-px,dy=e.pointerType==='mouse'?e.clientY-py:0;px=e.clientX;py=e.clientY;cancelAnimationFrame(ar);ar=requestAnimationFrame(()=>Tiga.putar(dx,dy))}); for(const x of['pointerup','pointercancel'])el.addEventListener(x,()=>px=null) }
const pantau=new ResizeObserver(()=>lukis());pantau.observe($('pentas'));
const h=window.claude?.hot; h?.snapshot?.(()=>S);
const sambut=()=>{if(pindah4&&!pindah){pindah4=false;simpan();dialog(`<h2>Yang baru</h2><p><b>Musim.</b> Lima bos di lima lintasan, target harian, dan riwayat balapan ada di tab Musim.</p><p><b>Watak rangka.</b> Tiap motor punya batas cc rangka. Mesin yang kebesaran membuat motor meliuk. Motor sport sekarang unggul di mesin besar dan trek panjang, motor kecil tetap unggul di kelas 130 cc.</p><p><b>Part balap, dyno, dan taruhan duel.</b> Ban juga aus dan perlu diservis.</p><p>Waktu tempuh berubah, jadi rekor dimulai lagi. Rekor lamamu tetap tercatat di tab Balap. Motor, koin, dan setelan tidak berubah.</p><div class="pil"><button data-a="tutup" class="uta">Mulai</button></div>`);return}
if(pindah){pindah4=false;pindah=false;simpan();dialog(`<h2>Mesin lebih nyata</h2><p>CVT, kompresi, suhu, kampas, ban, dan suspensi sekarang memengaruhi balapan. Rekor waktu dimulai ulang karena fisikanya berubah.</p><p>Progresmu sekarang: ${ringkas(S)}. Karena koin gratis pindah ke mode sandbox, pilih mau dijadikan apa.</p><div class="pil"><button data-a="jadiSandbox" class="uta">Jadikan sandbox, mulai karier baru</button><button data-a="tutup">Tetap jadikan karier</button></div><p>Tidak ada yang dihapus. Mode bisa diganti lewat Atur.</p>`)}};
gambar(); sambut(); let mulaiAwan=false;const sambung=()=>{if(!mulaiAwan){mulaiAwan=true;hubungkan()}};
if(h?.ready){h.ready(d=>{if(d&&d.punya&&(d.ubah||0)>=(S.ubah||0)){pasang(d);ubahAwal=d.ubah||0;adaLokal=true;gambar();sambut()}sambung()});setTimeout(sambung,4000)}else sambung(); document.fonts?.ready.then(()=>{gambar();if(S.grafis!=='2d')muat3D()});
}
