// Jembatan antara game dan tempatnya berjalan: aplikasi Capacitor, PWA, atau peramban biasa.
(() => {
  const KUNCI = 'raja-trek-malam-1', cap = window.Capacitor, asli = !!(cap && cap.isNativePlatform && cap.isNativePlatform()), plug = (cap && cap.Plugins) || {};
  let jeda = 0, tunda = null;
  const tulis = () => { clearTimeout(jeda); jeda = 0; if (tunda && plug.Preferences) { const [key, value] = tunda; tunda = null; plug.Preferences.set({key, value}).catch(() => {}); } };

  window.Wadah = {
    asli,
    // localStorage sudah ditulis oleh game. Di aplikasi, salinannya masuk ke penyimpanan bawaan HP yang tidak ikut dibersihkan sistem
    simpan(kunci, teks) { if (!asli) return; tunda = [kunci, teks]; if (!jeda) jeda = setTimeout(tulis, 800); },
    // cadangan JSON: lembar Bagikan di aplikasi, unduhan biasa di peramban
    async berkas(nama, teks) {
      if (asli && plug.Filesystem && plug.Share) {
        const f = await plug.Filesystem.writeFile({path: nama, data: teks, directory: 'CACHE', encoding: 'utf8'});
        await plug.Share.share({title: 'Cadangan Raja Trek Malam', files: [f.uri]}); return;
      }
      const u = URL.createObjectURL(new Blob([teks], {type: 'application/json'})), a = document.createElement('a');
      a.href = u; a.download = nama; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000);
    }
  };
  document.addEventListener('visibilitychange', () => { if (document.hidden) tulis(); });

  // pakai simpanan yang paling baru antara localStorage dan penyimpanan HP
  async function pulihkan() {
    if (!asli || !plug.Preferences) return;
    const waktu = t => { try { return JSON.parse(t).ubah || 1; } catch (e) { return 0; } };
    const {value} = await plug.Preferences.get({key: KUNCI}); if (!value) return;
    let lokal = null; try { lokal = localStorage.getItem(KUNCI); } catch (e) {}
    if (waktu(value) > waktu(lokal)) try { localStorage.setItem(KUNCI, value); } catch (e) {}
  }
  const batas = new Promise(s => setTimeout(s, 2500));
  Promise.race([pulihkan().catch(() => {}), batas]).then(() => { const g = document.createElement('script'); g.src = 'js/game.js'; document.body.append(g); });

  // PWA: simpan berkas untuk main tanpa internet. Tidak dipakai di aplikasi karena berkasnya sudah di dalam
  if (!asli && 'serviceWorker' in navigator && isSecureContext) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  if (!asli && navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
})();
