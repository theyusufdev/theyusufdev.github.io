// Sayfa çizilmeden önce çalışır (harici dosya: CSP uyumlu).
// 1) JS'nin çalıştığını işaretler (no-js → js): JS'siz yedek stiller buna göre devreye girer.
// 2) Varsayılan tema açıktır; ziyaretçi koyu temayı seçtiyse onu uygular (yanıp sönmeyi önler).
(function () {
  var root = document.documentElement;
  root.classList.remove('no-js');
  root.classList.add('js');
  try {
    var saved = localStorage.getItem('theme');
    root.dataset.theme = saved === 'dark' ? 'dark' : 'light';
  } catch (e) {
    root.dataset.theme = 'light';
  }
})();
