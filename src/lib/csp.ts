/**
 * İçerik Güvenlik Politikası (CSP) — her sayfaya <meta http-equiv> olarak eklenir.
 * GitHub Pages özel HTTP başlığı desteklemediği için politika HTML içinde taşınır.
 * Sayaç (GoatCounter) açıksa yalnızca onun adresine görsel izni verilir; kapalıyken en dar hâlidir.
 *
 * Not: frame-ancestors, sandbox ve report-uri meta etiketinde desteklenmez (tarayıcı yok sayar).
 */
import site from '../data/site.json';

export function contentSecurityPolicy(): string {
  const code = site?.analytics?.goatcounterCode ?? '';
  const gc = /^[a-z0-9-]{1,63}$/.test(code) ? `https://${code}.goatcounter.com` : '';
  return [
    "default-src 'self'",
    "script-src 'self'",
    "style-src 'self'",
    `img-src 'self' data:${gc ? ' ' + gc : ''}`,
    "font-src 'self'",
    "connect-src 'self'",
    "media-src 'self'",
    "object-src 'none'",
    "frame-src 'none'",
    "worker-src 'none'",
    "manifest-src 'self'",
    "base-uri 'self'",
    "form-action 'none'",
    "require-trusted-types-for 'script'",
    "trusted-types 'none'",
    'upgrade-insecure-requests',
  ].join('; ');
}
