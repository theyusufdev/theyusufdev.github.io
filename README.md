# Kişisel Portfolyo Sitesi

Türkçe/İngilizce, açık/koyu temalı, tamamen statik kişisel tanıtım sitesi.
[Astro](https://astro.build) ile üretilir, [GitHub Pages](https://pages.github.com) üzerinde yayınlanır: **https://theyusufdev.github.io**
Veritabanı, sunucu, form ve çerez yoktur.

- Türkçe sayfalar: `/` · İngilizce sayfalar: `/en/`
- İçerik eklemek için: **[ICERIK-EKLEME.md](ICERIK-EKLEME.md)**

## Gerekenler

- **Node.js 24** (`.nvmrc` dosyasında yazılı). [nodejs.org](https://nodejs.org) adresinden 24 LTS sürümünü kur.
- **Git**

## İlk kurulum

```bash
npm ci          # bağımlılıkları package-lock.json'daki sürümlerle kurar
npm run dev     # http://localhost:4321 adresinde canlı önizleme
```

Diğer komutlar:

| Komut | Ne yapar |
|---|---|
| `npm run build` | Siteyi `dist/` klasörüne üretir. Yayınlamadan önce mutlaka çalıştır. |
| `npm run preview` | Üretilen siteyi yerelde açar |
| `npm run check` | Tip ve şablon hatalarını denetler |
| `npm run cv` | Türkçe ve İngilizce PDF CV'yi `public/cv/` içine yeniden üretir (Edge veya Chrome gerekir). Profil ya da projeler değişince çalıştır. |

## Senin dokunacağın dosyalar

| Dosya / klasör | İçindekiler |
|---|---|
| `astro.config.mjs` → `SITE` | Sitenin canlı adresi (alan adı değişince yalnızca burayı güncelle) |
| `src/data/profile.json` | Ad, unvan, biyografi, yetenekler, deneyim, e-posta, sosyal bağlantılar, CV yolları |
| `src/data/site.json` | Ziyaretçi sayacı (GoatCounter) kodu |
| `src/content/projects/tr/`, `en/` | Projeler (Markdown) |
| `public/cv/` | CV PDF dosyaları — `npm run cv` ile `profile.json` ve projelerden otomatik üretilir |
| `public/og-image.png` | Bağlantı paylaşıldığında görünen önizleme görseli (1200×630) |

Bunların dışındaki dosyalara dokunman gerekmez.

## Yayınlama

```bash
npm run build                      # hata vermediğinden emin ol
git add .
git commit -m "Yeni proje: hava durumu"
git push
```

GitHub Actions her `push` sonrası siteyi derleyip birkaç dakika içinde yeniden yayınlar
(`.github/workflows/deploy.yml`). Derleme başarısız olursa **eski sürüm yayında kalır**; hatayı
GitHub'da *Actions → kırmızı (başarısız) kayıt → build adımının log'u* bölümünde görürsün.

## Canlıya ilk çıkış

1. GitHub'da **`theyusufdev.github.io`** adında **herkese açık (public)** bir depo oluştur.
   Depo adı tam olarak böyle olmalı; başka bir ad verirsen site `/depo-adi/` alt klasöründe açılır ve bağlantılar bozulur.
2. Kodu bu depoya push'la:
   ```bash
   git add .
   git commit -m "İlk yayın"
   git remote add origin https://github.com/theyusufdev/theyusufdev.github.io.git
   git push -u origin main
   ```
3. GitHub → depo → *Settings → Pages → Build and deployment → Source*: **GitHub Actions** seç.
4. *Actions* sekmesinde "Deploy to GitHub Pages" iş akışının yeşil tamamlanmasını bekle; site **https://theyusufdev.github.io** adresinde açılır.
5. (İsteğe bağlı) Özel alan adı: *Settings → Pages → Custom domain*. Alan adı sağlayıcında DNS kaydını GitHub'ın gösterdiği gibi ekle, *Enforce HTTPS*'i aç. Sonra `astro.config.mjs` içindeki `SITE` değerini yeni adrese çevir.
6. Yayından sonra kontrol et:
   - Sayfa kaynağında (`Ctrl+U`) `Content-Security-Policy` meta etiketi var mı?
   - Olmayan bir sayfa (`/yok/`) 404 sayfasını gösteriyor mu? (GitHub Pages tek bir 404 sayfası kullanır; `/en/yok/` de Türkçe 404'e düşer.)
   - Telefonda (iPhone Safari, Android Chrome) tema ve menü çalışıyor mu?
   - [Google Search Console](https://search.google.com/search-console)'a `sitemap-index.xml` adresini gönder.

> **Güvenlik koruması:** GitHub Actions'taki canlı derleme, sitenin herhangi bir sayfasında örnek bilgiler
> (`ornek.com`, `kullanici-adi`, `example.com`, `Ad Soyad`) kaldıysa **bilerek başarısız olur**
> (büyük/küçük harf fark etmez). Yerelde `npm run build` aynı listeyi uyarı olarak gösterir.

## Ziyaretçi sayısı

1. [goatcounter.com](https://www.goatcounter.com) üzerinde ücretsiz hesap aç (örn. kod: `adsoyad`).
2. `src/data/site.json` içindeki `goatcounterCode` alanına bu kodu yaz ve push'la.
3. İstatistikler: `https://KODUN.goatcounter.com`

Kod boşken sayaç tamamen kapalıdır. Kod girildiğinde güvenlik politikası (CSP) ve gizlilik
sayfasındaki ilgili bölüm **otomatik olarak** güncellenir. Tarayıcısında "Do Not Track" açık
olan ziyaretçiler sayılmaz; bu yüzden sayı gerçek ziyaretin biraz altında kalır.

## Güvenlik notları

- GitHub Pages özel HTTP başlığı desteklemez. İçerik güvenlik politikası (CSP) her sayfaya `<meta>` etiketi olarak eklenir (`src/lib/csp.ts`); dış kaynaklı script, stil, çerçeve ve form gönderimi engellenir.
- `X-Frame-Options` gibi yalnızca HTTP başlığıyla verilebilen korumalar GitHub Pages'te kullanılamaz.
- Markdown içindeki **ham HTML güvenli listeye göre temizlenir** (`<script>`, `<iframe>`, `<form>`, `style=`, `on…=` çıktıya girmez). Yalnızca standart Markdown kullan.
- Proje bağlantıları (`repoUrl`, `demoUrl`) yalnızca `https` olabilir; Markdown içinde `http`, `https` ve `mailto` kabul edilir.

## Tasarım ve lisans

Görsel tasarım, MIT lisanslı [Logsfolio](https://github.com/themewagon/logsfolio) şablonundan
(© [Logging Studio](https://github.com/Logging-Studio), ThemeWagon tarafından dağıtılır) uyarlanmıştır.
Şablonun kodu kopyalanmamış; renk, ölçü ve yerleşim değerleri bu projenin Astro bileşenlerine yeniden uygulanmıştır.
Şablonun görselleri (profil fotoğrafı, proje görselleri, logo) kullanılmamıştır.

## Profil fotoğrafı

`src/assets/profile.jpg` (veya `.png` / `.webp`) adıyla kare bir fotoğraf koy; giriş bölümünde otomatik görünür.

## Bağımlılık bakımı

- Ayda bir `npm outdated` ile güncellemelere bak; küçük güncellemeler için `npm update`, sonra `npm run build`.
- Büyük sürüm atlamalarını (örn. Astro 7 → 8) ayrı bir dalda dene.
- `npm audit` şu an yalnızca **derleme sırasında** çalışan bir SVG aracındaki açıkları gösteriyor; ziyaretçiyi etkilemez.
- ⚠ **`npm audit fix --force` ÇALIŞTIRMA** — Astro'yu eski bir sürüme düşürür ve siteyi bozar.
