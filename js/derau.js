// Lapisan suara di luar ledakan mesin: angin, ban, belt CVT, kampas, gir, hujan, penonton, dan gema tempat. Semua dibuat langsung, tanpa berkas audio.
const Derau = (() => {
  const jepit = (x,a,b) => Math.max(a, Math.min(b, x));
  let putih = null, coklat = null, sr = 0;
  function bahan(x) { // derau putih dan derau rendah, cukup dibuat sekali
    if (putih && sr === x.sampleRate) return; sr = x.sampleRate; const n = Math.floor(sr*2.7); putih = x.createBuffer(1,n,sr); coklat = x.createBuffer(1,n,sr); const a = putih.getChannelData(0), b = coklat.getChannelData(0); let q = 0;
    for (let i = 0; i < n; i++) { a[i] = Math.random()*2-1; q = (q + a[i]*.05)/1.02; b[i] = q*3.4; }
    for (let i = 0; i < 900; i++) { const t = i/900; for (const d of [a,b]) d[i] = d[i]*t + d[n-900+i]*(1-t); } // sambungan putaran tidak berbunyi klik
  }
  // jalur keluaran bersama: pembatas supaya suara tidak pecah di pengeras HP
  function keluaran(x) { const g = x.createGain(), k = x.createDynamicsCompressor(); g.gain.value = .9; k.threshold.value = -14; k.knee.value = 10; k.ratio.value = 6; k.attack.value = .004; k.release.value = .16; g.connect(k).connect(x.destination); return g; }

  function pasang(x, keluar, o) { // o: {cvt, dua, basah, trek, mesin2}
    bahan(x); const mati = [], t0 = x.currentTime;
    const jalur = (buf,tipe,f,Q) => { const s = x.createBufferSource(), b = x.createBiquadFilter(), g = x.createGain(); s.buffer = buf; s.loop = true; b.type = tipe; b.frequency.value = f; b.Q.value = Q; g.gain.value = 0; s.connect(b).connect(g).connect(keluar); s.start(t0, Math.random()*2); mati.push(s); return {s,b,g}; };
    const nada = tipe => { const s = x.createOscillator(), f = x.createBiquadFilter(), g = x.createGain(); s.type = tipe; f.type = 'lowpass'; f.frequency.value = 2600; g.gain.value = 0; s.connect(f).connect(g).connect(keluar); s.start(); mati.push(s); return {s, f, g}; };
    const angin = jalur(coklat,'bandpass',420,.45), siul = jalur(putih,'bandpass',1500,.7), decit = jalur(putih,'bandpass',o.basah ? 2600 : 980,o.basah ? .6 : 9), decit2 = o.basah ? null : jalur(putih,'bandpass',1420,11), gulir = jalur(coklat,'lowpass',240,.5), gosok = jalur(putih,'bandpass',310,1.6), orang = jalur(putih,'bandpass',760,.8), orang2 = jalur(putih,'bandpass',1500,1.2), belt = nada('triangle'), siulT = o.turbo ? nada('sine') : null, siulT2 = o.turbo ? nada('sine') : null, desis = o.turbo ? jalur(putih,'bandpass',5200,1.4) : null, hujan = o.basah ? jalur(putih,'highpass',2400,.3) : null;
    // gema: gedung tinggi di kota, tribun di sirkuit
    let gema = null; const G = {kota:[.13,.3,1700], sirkuit:[.09,.15,1500]}[o.trek]; if (G) { const d = x.createDelay(.5), u = x.createGain(), f = x.createBiquadFilter(), m = x.createGain(); d.delayTime.value = G[0]; u.gain.value = G[1]; f.type = 'lowpass'; f.frequency.value = G[2]; m.gain.value = .55; m.connect(d); d.connect(f).connect(u); u.connect(d); u.connect(keluar); gema = m; mati.push({stop(){ try { m.disconnect(); d.disconnect(); u.disconnect(); } catch (e) {} }}); }
    const ke = (p,v,k) => p.setTargetAtTime(v, x.currentTime, k); let ramai = .35, sorak = 0;
    return {gema,
      set(c) { // c: {v, spin, rpm, red, gigit, gas, kop, jalan, x, jarak, dt}
        const u = jepit(c.v/45,0,1.2), z = c.rpm/c.red, sel = c.jalan ? c.spin : 0;
        ke(angin.g.gain, u*u*.34, .12); ke(angin.b.frequency, 260+u*520, .12); ke(siul.g.gain, u*u*u*.05, .15); ke(gulir.g.gain, Math.min(1,c.v/18)*.09, .1);
        const d = sel > .035 ? jepit(sel*2.6,.12,.75) : 0; ke(decit.g.gain, d*(o.basah ? .16 : .62), .035); if (decit2) { ke(decit2.g.gain, d*.42, .035); ke(decit.b.frequency, 820+sel*900, .05); ke(decit2.b.frequency, 1260+sel*1300, .05); }
        // belt CVT mendengung mengikuti putaran puli, gir lurus motor manual lebih rendah
        ke(belt.s.frequency, o.cvt ? c.rpm*.105 : c.rpm*.07, .03); ke(belt.g.gain, (o.cvt ? .02 : .009)*(.25+z)*(.5+c.gas*.5), .05);
        // turbo: siulan naik mengikuti tekanan, dengan desis udara di atasnya
        if (siulT) { const b = jepit(c.boost||0,0,1); siulT.f.frequency.value = 9000; siulT2.f.frequency.value = 9000; ke(siulT.s.frequency, 1500+b*4300+z*500, .05); ke(siulT2.s.frequency, (1500+b*4300+z*500)*1.336, .05); ke(siulT.g.gain, b*b*.034, .05); ke(siulT2.g.gain, b*b*.014, .05); ke(desis.g.gain, b*.05, .06); ke(desis.b.frequency, 3400+b*2600, .06); }
        const gs = c.kop && c.gas > .2 && !c.jalan ? .5 : c.jalan && c.v < 7 && c.gas > .2 ? 1-c.v/7 : 0; ke(gosok.g.gain, gs*(o.cvt ? .085 : .05), .05);
        const dekat = Math.max(Math.exp(-c.x/26), Math.exp(-Math.max(0,c.jarak-c.x)/38)); sorak = Math.max(0, sorak - (c.dt||.016)*.28); ramai += ((Math.random()*.5+.6)-ramai)*.05; const kr = (dekat*.05*ramai + sorak*.2)*(o.trek === 'pantai' ? .7 : 1); ke(orang.g.gain, kr, .12); ke(orang2.g.gain, kr*.5, .1);
        if (hujan) ke(hujan.g.gain, .035+u*.05, .2);
      },
      sorak(k = 1) { sorak = k; },
      buang(k = 1) { // blow-off: udara bertekanan dibuang saat gas ditutup, lalu berkibar sebentar
        const t = x.currentTime, s = x.createBufferSource(), f = x.createBiquadFilter(), g = x.createGain(), v = g.gain; s.buffer = putih; f.type = 'bandpass'; f.Q.value = 1.1; f.frequency.setValueAtTime(4600,t); f.frequency.exponentialRampToValueAtTime(900,t+.42);
        v.setValueAtTime(.0001,t); v.exponentialRampToValueAtTime(.42*k,t+.012); v.exponentialRampToValueAtTime(.09*k,t+.15); for (let i = 0; i < 4; i++) { const a = t+.17+i*.058; v.exponentialRampToValueAtTime(.16*k*.68**i,a); v.exponentialRampToValueAtTime(.022*k*.68**i,a+.036); } v.exponentialRampToValueAtTime(.0008,t+.46);
        s.connect(f).connect(g).connect(keluar); if (gema) g.connect(gema); s.start(t,Math.random()); s.stop(t+.5);
      },
      hentak(k = 1) { // bunyi gigi masuk
        const t = x.currentTime, s = x.createBufferSource(), f = x.createBiquadFilter(), g = x.createGain(); s.buffer = putih; f.type = 'bandpass'; f.frequency.value = 340; f.Q.value = 1.4; g.gain.setValueAtTime(.5*k,t); g.gain.exponentialRampToValueAtTime(.001,t+.06); s.connect(f).connect(g).connect(keluar); s.start(t,Math.random()*2,.08); },
      stop() { for (const s of [angin,siul,decit,decit2,gulir,gosok,orang,orang2,belt,hujan,siulT,siulT2,desis]) if (s) ke(s.g.gain,0,.08); const L = mati.slice(); setTimeout(() => { for (const s of L) try { s.stop(); s.disconnect && s.disconnect(); } catch (e) {} }, 600); }
    };
  }
  return {pasang, keluaran};
})();
