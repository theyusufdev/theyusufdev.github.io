export {};
/**
 * Çerezsiz ziyaret sayacı (GoatCounter, görsel-piksel yöntemi).
 * - Çerez veya yerel depolama kullanmaz, ziyaretçiye kimlik atamaz.
 * - Yalnızca gerçek site adresinde sayar (önizleme ve yerel ortam sayılmaz).
 * - "Do Not Track" / "Global Privacy Control" açıksa hiç istek gönderilmez.
 * - Yönlendiren sayfanın yalnızca kök adresi (origin) gönderilir; tam adres ve sorgu dizesi gönderilmez.
 */
const { gc: code, gcHost: host } = document.body.dataset;
const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
const optedOut = nav.doNotTrack === '1' || nav.globalPrivacyControl === true;

function referrerOrigin(): string {
  try {
    const r = new URL(document.referrer);
    return r.origin === location.origin ? '' : r.origin;
  } catch {
    return '';
  }
}

if (code && /^[a-z0-9-]{1,63}$/.test(code) && host && location.hostname === host && !optedOut) {
  const params = new URLSearchParams({
    p: location.pathname,
    t: document.title,
    r: referrerOrigin(),
    s: String(screen.width),
    rnd: Math.random().toString(36).slice(2),
  });
  const img = new Image();
  img.referrerPolicy = 'no-referrer';
  img.src = `https://${code}.goatcounter.com/count?${params}`;
}
