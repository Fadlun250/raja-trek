// Semua gambar motor, pengendara dan pemandangan (kanvas 2D). 100 satuan = 1 meter.
const TAU = Math.PI*2;
const acak = n => { const x = Math.sin(n*127.1+311.7)*43758.5453; return x - Math.floor(x); };
function poli(c, pts, isi) { c.beginPath(); pts.forEach((p,i) => p.length === 2 ? (i ? c.lineTo(p[0],p[1]) : c.moveTo(p[0],p[1])) : c.quadraticCurveTo(...p)); c.closePath(); if (isi) { c.fillStyle = isi; c.fill(); } }
function garis(c, pts, warna, tebal) { c.beginPath(); pts.forEach((p,i) => p.length === 2 ? (i ? c.lineTo(p[0],p[1]) : c.moveTo(p[0],p[1])) : c.quadraticCurveTo(...p)); c.strokeStyle = warna; c.lineWidth = tebal; c.lineCap = c.lineJoin = 'round'; c.stroke(); }
function bulat(c, x, y, r, isi) { c.beginPath(); c.arc(x,y,Math.max(0,r),0,TAU); c.fillStyle = isi; c.fill(); }
function gelap(hex, f) { const n = parseInt(hex.slice(1),16), g = v => Math.max(0,Math.min(255,Math.round(f < 0 ? v*(1+f) : v+(255-v)*f))); return `rgb(${g(n>>16)},${g(n>>8&255)},${g(n&255)})`; }

// Bengkel di halaman utama
function bengkel(c, W, H, g, t) {
  const lt=H*.74; let q=c.createLinearGradient(0,0,0,lt); q.addColorStop(0,'#0a5a5c'); q.addColorStop(1,'#128486'); c.fillStyle=q; c.fillRect(0,0,W,lt);
  c.strokeStyle='rgba(0,0,0,.13)'; c.lineWidth=2; for (let x=W/2%46;x<W;x+=46) { c.beginPath(); c.moveTo(x,0); c.lineTo(x,lt); c.stroke(); }
  const k=Math.min(W/330,H/290);
  c.save(); c.translate(W/2,lt); c.scale(k,k);
  // papan alat
  c.fillStyle='#e9d9b0'; c.fillRect(-150,-196,92,72); c.fillStyle='rgba(0,0,0,.18)'; c.fillRect(-150,-124,92,4);
  for (let i=0;i<5;i++) { garis(c,[[-138+i*17,-184],[-138+i*17,-152-i*3]],'#5c6168',4); bulat(c,-138+i*17,-186,4.6,'#5c6168'); bulat(c,-138+i*17,-187,2,'#e9d9b0'); }
  // spanduk
  c.fillStyle='#ffd21f'; c.fillRect(-40,-206,190,44); c.fillStyle='#d81e2c'; c.fillRect(-40,-168,190,6); c.fillStyle='#d81e2c'; c.font='22px "Changa One",sans-serif'; c.textAlign='center'; c.fillText('BENGKEL MALAM',55,-178,176);
  // rak ban
  for (let i=0;i<3;i++) { c.fillStyle='#1b1c1f'; c.beginPath(); c.ellipse(142,-12-i*17,27,9.5,0,0,TAU); c.fill(); c.strokeStyle='#3b3d42'; c.lineWidth=2; c.beginPath(); c.ellipse(142,-15-i*17,16,4.5,0,0,TAU); c.stroke(); }
  c.fillStyle='#d81e2c'; c.fillRect(-166,-70,46,70); c.fillStyle='#8f101b'; for (let i=0;i<4;i++) c.fillRect(-162,-64+i*16,38,12); c.fillStyle='#eee'; for (let i=0;i<4;i++) c.fillRect(-150,-60+i*16,14,2.5);
  c.restore();
  q=c.createLinearGradient(0,lt,0,H); q.addColorStop(0,'#6d6a63'); q.addColorStop(1,'#48463f'); c.fillStyle=q; c.fillRect(0,lt,W,H-lt); c.fillStyle='rgba(0,0,0,.3)'; c.fillRect(0,lt,W,4);
  q=c.createRadialGradient(W/2,H*.1,10,W/2,H*.5,Math.max(W,H)*.62); q.addColorStop(0,'rgba(255,236,170,.32)'); q.addColorStop(.6,'rgba(255,236,170,0)'); q.addColorStop(1,'rgba(0,20,22,.5)'); c.fillStyle=q; c.fillRect(0,0,W,H);
  const s=k*1.5, r=jariRoda(g.jenis); c.save(); c.translate(W/2-60*s,H*.88-r*s); c.scale(s,s);
  c.fillStyle='rgba(0,0,0,.4)'; c.beginPath(); c.ellipse(63,r+1,98,7,0,0,TAU); c.fill();
  motor(c,g,{lampu:true}); c.restore();
}

const SUASANA = {
  kampung:{langit:['#f2784b','#ffd58a'], jauh:'#b9574a', tanah:'#7c5a3a', aspal:'#4d4a4c', benda:'rumah', dekat:'pisang'},
  sirkuit:{langit:['#1a1433','#5b2a5c'], jauh:'#2c1c42', tanah:'#3a4a36', aspal:'#37363d', benda:'tribun', dekat:'sorot', bintang:1},
  basah:{langit:['#5d7480','#a9bcc0'], jauh:'#6c8a8a', tanah:'#2f4d3c', aspal:'#3d474c', benda:'pinus', dekat:'pinus2', hujan:1},
  pantai:{langit:['#f0486b','#ffc46b'], jauh:'#c8506e', tanah:'#e3b877', aspal:'#574b57', benda:'kelapa', dekat:'payung', laut:1},
  kota:{langit:['#0d1a3a','#7a2f6b'], jauh:'#1b2150', tanah:'#4a4756', aspal:'#33323b', benda:'gedung', dekat:'lampu', bintang:1}
};
function benda(c, j, n) {
  const a=acak(n), b=acak(n+50);
  if (j==='rumah') { const h=120+a*50; c.fillStyle=['#e9c9a0','#8fb8a8','#d99a86','#e8dfc8'][Math.floor(b*4)]; c.fillRect(0,-h,210,h); poli(c,[[-18,-h],[40,-h-62],[170,-h-62],[228,-h]],'#a23b2a'); c.fillStyle='#7c2a1f'; c.fillRect(-18,-h-3,246,7); c.fillStyle='#5b3a2a'; c.fillRect(26,-88,42,88); c.fillStyle='#fff0b0'; c.fillRect(104,-h+34,66,44); c.fillStyle='#5b3a2a'; c.fillRect(135,-h+34,4,44); }
  else if (j==='tribun') { for (let i=0;i<6;i++) { c.fillStyle=i%2?'#4a4660':'#565170'; c.fillRect(0+i*8,-26*(i+1),300-i*16,26); for (let k=0;k<13-i;k++) { const z=acak(n*31+i*17+k); if (z>.25) { const x=18+i*10+k*21; bulat(c,x,-26*(i+1)-12,6,'#c98f6b'); c.fillStyle=['#e5262a','#ffd21f','#19a0a2','#f2f2ee','#ff7ab0'][Math.floor(z*29)%5]; c.fillRect(x-7,-26*(i+1)-7,14,14); } } } c.fillStyle='#d81e2c'; c.fillRect(-10,-250,320,12); garis(c,[[4,0],[4,-245]],'#8d8aa5',5); garis(c,[[298,0],[298,-245]],'#8d8aa5',5); }
  else if (j==='pinus'||j==='pinus2') { const h=(j==='pinus'?260:170)+a*90, w=j==='pinus'?'#29493c':'#1c362c'; c.fillStyle='#4a382c'; c.fillRect(56,-30,10,30); for (let i=0;i<4;i++) poli(c,[[61,-h+i*h*.17],[61-26-i*13,-h+h*.36+i*h*.18],[61+26+i*13,-h+h*.36+i*h*.18]],w); }
  else if (j==='kelapa') { const h=230+a*90, x=60+a*40; garis(c,[[40,0],[36,-h*.5,x,-h]],'#6b4636',11); for (let i=0;i<7;i++) { const q=i*TAU/7+b, dx=Math.cos(q)*92, dy=Math.sin(q)*34; poli(c,[[x,-h],[x+dx*.5,-h+dy-34,x+dx,-h+dy+30],[x+dx*.5,-h+dy-10,x,-h]],i%2?'#2d6b4b':'#1f5240'); } bulat(c,x-6,-h+7,7,'#8a5a34'); bulat(c,x+7,-h+8,7,'#734725'); }
  else if (j==='gedung') { const h=240+a*330, w=150+b*70; c.fillStyle=['#262b5c','#2f2a58','#1f2c52'][Math.floor(b*3)]; c.fillRect(0,-h,w,h); for (let y=0;y<h/34-1;y++) for (let x=0;x<w/30-1;x++) { const z=acak(n*91+y*13+x*7); if (z>.45) { c.fillStyle=z>.8?'#ffe6a0':'#8f8fc6'; c.fillRect(12+x*30,-h+14+y*34,15,17); } } }
  else if (j==='pisang') { garis(c,[[40,0],[42,-84]],'#7f9a52',13); for (let i=0;i<6;i++) { const q=-Math.PI*(.08+i*.168), dx=Math.cos(q)*74, dy=Math.sin(q)*64; poli(c,[[42,-82],[42+dx*.6-10,-82+dy*1.2,42+dx,-82+dy*.7],[42+dx*.6+10,-82+dy*.7,42,-82]],i%2?'#4f9a45':'#3b7f3c'); } }
  else if (j==='sorot'||j==='lampu') { const h=j==='sorot'?330:260; garis(c,[[40,0],[40,-h]],'#8d8aa5',6); if (j==='sorot') { c.fillStyle='#55526b'; c.fillRect(8,-h-30,66,32); for (let i=0;i<6;i++) bulat(c,20+(i%3)*21,-h-22+Math.floor(i/3)*15,6.5,'#fffbe0'); } else { garis(c,[[40,-h],[60,-h-14,92,-h-8]],'#8d8aa5',5); poli(c,[[80,-h-12],[108,-h-8],[106,-h-1],[80,-h-4]],'#fff3c0'); poli(c,[[82,-h],[106,-h],[180,0],[0,0]],'rgba(255,240,180,.09)'); } }
  else if (j==='payung') { garis(c,[[50,0],[54,-92]],'#f4efe2',4); for (let i=0;i<4;i++) poli(c,[[54,-108],[4+i*25,-74],[29+i*25,-74]],i%2?'#fff':'#e5262a'); }
}
function penonton(c, n) { const a=acak(n), w=['#e5262a','#ffd21f','#19a0a2','#f2f2ee','#ff7ab0','#5a6bd8'][Math.floor(a*6)], h=92+acak(n+9)*18; garis(c,[[-5,0],[-4,-40]],'#2b2d38',8); garis(c,[[6,0],[4,-40]],'#2b2d38',8); c.fillStyle=w; c.fillRect(-11,-h+20,22,h-54); garis(c,[[-9,-h+26],[-19,a>.5?-h-4:-h+48]],w,6); garis(c,[[9,-h+26],[20,a>.3?-h-6:-h+46]],w,6); bulat(c,0,-h+9,9.5,'#c08a66'); c.beginPath(); c.arc(0,-h+7,10,Math.PI,TAU); c.fillStyle='#1d1a1c'; c.fill(); }

// d: {trek,jarak,saya:{x,s,g,put},dia:{...}|null,t,guncang}
function balapan(c, W, H, d) {
  const S=SUASANA[d.trek], k=Math.max(.42,Math.min(W/430,H/330,1.7)), hz=H*.56, jln=H*.66, kam=d.saya.x*100-W*.2/k;
  let q=c.createLinearGradient(0,0,0,hz); q.addColorStop(0,S.langit[0]); q.addColorStop(1,S.langit[1]); c.fillStyle=q; c.fillRect(0,0,W,H);
  if (S.bintang) { c.fillStyle='rgba(255,255,255,.7)'; for (let i=0;i<50;i++) c.fillRect(acak(i)*W,acak(i+99)*hz*.7,1.6,1.6); bulat(c,W*.8,H*.13,H*.045,'#f6eccd'); }
  if (S.laut||d.trek==='kampung') bulat(c,W*.72,hz-H*.09,H*.1,'#fff0b8');
  const lap=(f,langkahX,fn)=>{ const o=kam*f, a=Math.floor(o/langkahX)-1, n=Math.ceil(W/k/langkahX)+2; for (let i=a;i<a+n+1;i++) { c.save(); c.translate(i*langkahX-o,0); fn(i); c.restore(); } };
  c.save(); c.translate(0,hz); c.scale(k,k);
  if (S.laut) { c.fillStyle='#8d3f6b'; c.fillRect(0,-46,W/k,60); c.fillStyle='rgba(255,220,150,.5)'; for (let i=0;i<9;i++) c.fillRect(W*.72/k-30+acak(i)*40-i*3,-42+i*5,26+i*5,1.8); }
  else lap(.03,320,i=>poli(c,[[-40,10],[60,-90-acak(i)*70,170,-60-acak(i+4)*40],[270,-120*acak(i+7)-20,370,10]],S.jauh));
  c.restore();
  c.fillStyle=S.tanah; c.fillRect(0,hz,W,H-hz);
  c.save(); c.translate(0,hz+4); c.scale(k*.62,k*.62); { const f=.35, st=S.benda==='tribun'?340:S.benda==='rumah'?300:190; const o=kam*f, a=Math.floor(o/st)-1, n=Math.ceil(W/k/.62/st)+2; for (let i=a;i<=a+n;i++) { c.save(); c.translate(i*st-o+acak(i)*30,0); benda(c,S.benda,i); c.restore(); } } c.restore();
  if (S.hujan) { c.fillStyle='rgba(190,208,210,.28)'; c.fillRect(0,0,W,hz+10); }
  // pinggir jalan: pada skala dunia penuh
  const X=m=>(m*100-kam)*k;
  c.save(); c.translate(0,jln-3); c.scale(k,k);
  lap(1,900,i=>benda(c,S.dekat,i+3));
  for (const m of [0,d.jarak]) for (let i=-7;i<16;i++) { const x=m*100+i*48+acak(i+m)*20-kam; if (x>-40&&x<W/k+40) { c.save(); c.translate(x,-6+acak(i)*6); penonton(c,i+m); c.restore(); } }
  c.restore();
  c.fillStyle='#d9d6cf'; c.fillRect(0,jln-4*k,W,4*k); { const st=60*k; for (let x=-((kam*k)%(st*2))-st*2;x<W;x+=st*2) { c.fillStyle='#d81e2c'; c.fillRect(x,jln-4*k,st,4*k); } }
  c.fillStyle=S.aspal; c.fillRect(0,jln,W,H-jln);
  c.fillStyle='rgba(255,255,255,.07)'; for (let i=0;i<70;i++) { const y=jln+acak(i)*(H-jln), p=1+(y-jln)/(H-jln)*.6, x=((acak(i+200)*W*1.3-kam*k*p)%(W*1.3)+W*1.3)%(W*1.3); c.fillRect(x,y,8+Math.min(130,d.saya.s.v*2.6),1.4); }
  const ty=jln+(H-jln)*.42; c.fillStyle='#f4f1e6'; for (let x=-((kam*k)%(260*k))-260*k;x<W;x+=260*k) c.fillRect(x,ty,130*k,3.4*k);
  // garis start dan finis
  const garisX=(m,fin)=>{ const x=X(m)+126*k; if (x<-80||x>W+80) return; if (fin) { const z=7*k; for (let j=0;j<Math.ceil((H-jln)/z);j++) for (let i=0;i<3;i++) { c.fillStyle=(i+j)%2?'#111':'#fff'; c.fillRect(x+i*z,jln+j*z,z+.5,z+.5); } } else { c.fillStyle='#fff'; c.fillRect(x,jln,5*k,H-jln); }
    c.fillStyle='#e8e4da'; c.fillRect(x-4*k,jln-210*k,7*k,210*k); c.fillStyle=fin?'#d81e2c':'#0c7577'; c.fillRect(x-62*k,jln-236*k,124*k,34*k); c.fillStyle='#fff'; c.font=`${22*k}px "Changa One",sans-serif`; c.textAlign='center'; c.fillText(fin?'FINIS':'START',x,jln-211*k); };
  garisX(0); garisX(d.jarak,true);
  for (let m=50;m<d.jarak;m+=50) { const x=X(m)+126*k; if (x>-50&&x<W+50) { c.fillStyle='#fff'; c.fillRect(x-1.5*k,jln-60*k,3*k,60*k); c.fillStyle='#ffd21f'; c.fillRect(x-22*k,jln-80*k,44*k,24*k); c.fillStyle='#17181a'; c.font=`${17*k}px "Changa One",sans-serif`; c.textAlign='center'; c.fillText(m+' m',x,jln-62*k); } }
  const taruh=(o,y,z,al)=>{ if (!o) return; const x=X(o.x), r=jariRoda(o.g.jenis); if (x<-320*k||x>W+150*k) return; c.save(); c.globalAlpha=al; c.translate(x,y-r*z); c.scale(z,z); c.fillStyle='rgba(0,0,0,.33)'; c.beginPath(); c.ellipse(63,r,92,6,0,0,TAU); c.fill();
    if (o.s.spin>.05) for (let i=0;i<7;i++) bulat(c,-20-i*15-Math.random()*10,r-6-Math.random()*(8+i*5),(5+i*3)*Math.min(1,o.s.spin*4),S.hujan?'rgba(220,235,240,.35)':'rgba(235,235,235,.28)');
    if (DUATAK.includes(o.g.jenis)) for (let i=0;i<4;i++) bulat(c,-52-i*16-Math.random()*8,2-i*5,4+i*2.5,'rgba(225,225,235,.18)');
    motor(c,o.g,{putar:o.x*100/r,angkat:o.s.w,orang:true,lampu:S.bintang||S.hujan,semburan:o.s.nyala}); c.restore(); };
  taruh(d.dia,jln+(H-jln)*.3,k*.9,d.dia&&d.dia.hantu?.42:1); taruh(d.saya,jln+(H-jln)*.82,k,1);
  if (d.dia) { const x=X(d.dia.x), y=jln+(H-jln)*.2; if (x>W+20||x<-190*k) { const kn=x>0; c.font='700 14px Barlow,sans-serif'; c.textAlign=kn?'right':'left'; c.fillStyle='#fff'; c.fillText(`${kn?'':'◀ '}${d.dia.nama} ${Math.abs(d.dia.x-d.saya.x).toFixed(0)} m${kn?' ▶':''}`,kn?W-12:12,y); } }
  if (S.hujan) { c.strokeStyle='rgba(225,240,245,.4)'; c.lineWidth=1.2; c.beginPath(); for (let i=0;i<90;i++) { const x=((acak(i)*W*1.4-d.t*(300+d.saya.s.v*22))%(W*1.4)+W*1.4)%(W*1.4), y=(acak(i+40)*H+d.t*900)%H; c.moveTo(x,y); c.lineTo(x-4-d.saya.s.v*.5,y+17); } c.stroke(); }
  if (d.saya.s.v>24) { c.strokeStyle=`rgba(255,255,255,${Math.min(.3,(d.saya.s.v-24)/60)})`; c.lineWidth=1.5; c.beginPath(); for (let i=0;i<14;i++) { const x=Math.random()*W, y=Math.random()*H*.9; c.moveTo(x,y); c.lineTo(x-70-d.saya.s.v*3,y); } c.stroke(); }
}
