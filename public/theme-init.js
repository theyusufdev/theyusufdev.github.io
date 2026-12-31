// Sayfa çizilmeden önce çalışır (harici dosya: CSP uyumlu).
// 1) JS'nin çalıştığını işaretler (no-js → js): JS'siz yedek stiller buna göre devreye girer.
// 2) Kayıtlı ya da sistem temasını uygular (beyaz yanıp sönmeyi önler).
(function () {
  var root = document.documentElement;
  root.classList.remove('no-js');
  root.classList.add('js');
  try {
    var saved = localStorage.getItem('theme');
    var dark = saved === 'dark' || (saved !== 'light' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    root.dataset.theme = dark ? 'dark' : 'light';
  } catch (e) {
    root.dataset.theme = 'light';
  }
})();
