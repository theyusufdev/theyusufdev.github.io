# İçerik Ekleme Kılavuzu

## Altın kurallar

1. **Dosya adı:** yalnızca küçük harf, rakam ve tire → `hava-durumu.md`
   Türkçe karakter (ç ğ ı ö ş ü), boşluk ve büyük harf **yok**. Kurala uymayan dosya derlemeyi durdurur.
2. **Çeviri eşleşmesi:** Türkçe ve İngilizce dosya **aynı adı** taşır:
   `projects/tr/hava-durumu.md` ↔ `projects/en/hava-durumu.md`
3. **Görseller yerel olmalı.** İnternetten bağlantı verilen resimler (`![](https://...)`) derlemede hata vermez ama sitede **görünmez**: güvenlik politikası, ziyaretçinin IP adresinin başka sunuculara gitmemesi için dış görselleri engeller. Görseli indirip `.md` dosyasının yanına koy.
4. **Tarih biçimi:** `2027-01-15`
5. **Yayınlamadan önce** `npm run build` çalıştır; hata varsa Türkçe mesajla hangi dosya ve alan olduğunu söyler.

## Yeni proje

1. `src/content/projects/tr/proje-adi.md` dosyasını oluştur:

```markdown
---
title: "Projenin Adı"                # zorunlu, en fazla 80 karakter
summary: "Tek cümlelik özet."        # zorunlu, en fazla 160 karakter
date: 2027-01-15                      # zorunlu
tags: ["React", "API"]                # en fazla 8 etiket, her biri ≤ 24 karakter
repoUrl: "https://github.com/KULLANICI/proje"   # isteğe bağlı
demoUrl: "https://proje.example.com"            # isteğe bağlı
cover: ../proje-adi.png               # isteğe bağlı (yoksa otomatik renkli kapak)
coverAlt: "Ana ekran: görev listesi"  # cover varsa zorunlu, görseli anlatır
order: 3                              # isteğe bağlı: listedeki sıra (1 en üstte); yoksa tarihe göre
draft: false                          # true → canlıda görünmez
---

## Proje hakkında

Ne yapar, neden yaptın?

## Özellikler

- Birinci özellik
- İkinci özellik

## Öğrendiklerim

Kısa bir not.
```

2. Aynı dosyayı İngilizce olarak `src/content/projects/en/proje-adi.md` adıyla oluştur.
3. Kapak görseli kullanacaksan `src/content/projects/proje-adi.png` olarak kaydet
   (öneri: **1200×675** piksel, PNG/JPG/WebP; mümkünse projenin gerçek ekran görüntüsü).

## Taslaklar

`draft: true` olan içerik **canlıda görünmez**; yalnızca `npm run dev` ile yerelde görünür.

## Yalnızca tek dilde içerik

Olabilir. Derleme `[çeviri eksik]` uyarısı verir ama durmaz; dil düğmesi o sayfada diğer dilin ana sayfasına gider.

## Markdown kopya kâğıdı

| Yazdığın | Sonuç |
|---|---|
| `## Başlık` | Bölüm başlığı |
| `**kalın**`, `*italik*` | **kalın**, *italik* |
| `- madde` | Madde işaretli liste |
| `1. madde` | Numaralı liste |
| `[metin](https://adres.com)` | Bağlantı |
| `` `kod` `` | Satır içi kod |
| ` ```js ` … ` ``` ` | Kod bloğu |
| `> alıntı` | Alıntı |

**Çalışmayanlar (bilerek):** `<script>`, `<iframe>`, `<form>`, `style=` ve `on…=` öznitelikleri, YouTube gömme.
Güvenlik için Markdown içindeki ham HTML güvenli bir listeye göre temizlenir; yalnızca standart Markdown kullan.

## Profil bilgileri

`src/data/profile.json` dosyasında:

- `name`: adın
- `title`, `tagline`, `school`: her biri `tr` ve `en` metni olarak
- `bio`: Hakkımda paragrafları (`tr` ve `en` için ayrı paragraf listesi); `cvBio`: CV'deki kısa özet (aynı biçimde)
- `availability` (isteğe bağlı): örn. `{ "tr": "Yeni fırsatlara açığım", "en": "Open to opportunities" }`. Yoksa görünmez.
- `highlights`: giriş bölümündeki logolu öne çıkanlar (`logo`, `logoBg`, `title`, `sub`), en fazla 4
- `now`: Hakkımda yanındaki "Şu an" kutusu (`logo` ya da `icon`: `ai` | `car` | `edu` | `code`, `title`, `sub`)
- `skills`: yetenek etiketleri
- `email`: `user` ve `domain` ayrı yazılır (`merhaba` + `gmail.com`). Bu, botların adresini toplamasını zorlaştırır.
- `socials`: `https://` ile başlayan GitHub ve LinkedIn adresleri
- `cv`: `public/cv/` içindeki PDF'lerin yolu (`/cv/Yusuf-Adiguzel-CV-TR.pdf`); PDF'ler `npm run cv` ile üretilir
- `experience`: deneyim listesi. `type`: `is` | `egitim` | `sertifika` | `odul`; tarihler `YYYY` ya da `YYYY-AA`, devam ediyorsa `"end": null`; `expected: true` bitiş tarihini "beklenen" olarak gösterir; `org_en` kurumun İngilizce adı
  - `logo` (isteğe bağlı): `src/assets/` içindeki logo dosyasının adı (örn. `hitit-logo.svg`). Zaman çizelgesinde yuvarlak içinde görünür.
  - `logoBg` (isteğe bağlı): logonun arkasındaki dairenin rengi, `#RRGGBB` (beyaz logo için koyu bir renk seç). Yoksa beyaz.

## Sık hatalar

| Hata mesajı | Anlamı | Çözüm |
|---|---|---|
| `date YYYY-AA-GG biçiminde olmalı` | Tarih yanlış yazılmış | `date: 2027-01-15` |
| `title en fazla 80 karakter olmalı` | Başlık uzun | Kısalt |
| `Geçersiz dosya adı: … yalnızca küçük harf, rakam ve tire` | Dosya adında Türkçe karakter, boşluk veya büyük harf var | `Hava Durumu.md` → `hava-durumu.md` |
| `cover kullanıyorsan coverAlt … da yazmalısın` | Kapak var, açıklaması yok | `coverAlt: "…"` ekle |
| `Bağlantı https:// ile başlamalı` | `repoUrl`/`demoUrl` hatalı | Tam adresi yaz |
| `src/data/profile.json hatalı: • socials.github: …` | Profil dosyasında geçersiz değer | Mesajdaki alanı düzelt |
| `Örnek bilgiler hâlâ sitede: … canlı yayın durduruldu` | Örnek bilgiler değiştirilmemiş | Kendi bilgilerini gir |
| `[ImageNotFound] Could not find requested image ../x.png` | `cover` yolu yanlış ya da dosya yok | Dosya adını ve `../` önekini kontrol et |

## Dikkat: Windows'ta dosya adı harf değişikliği

Yalnızca büyük/küçük harfi değiştirmek (`Foto.png` → `foto.png`) Git'te görünmez ve GitHub Actions'taki
(Linux) derlemeyi bozar. Bunun yerine şunu kullan:

```bash
git mv Foto.png foto.png
```

## Bir projenin adresini değiştirmek

Dosya adını değiştirmek sayfanın adresini değiştirir; eski bağlantılar 404 verir.
GitHub Pages yönlendirme desteklemez; paylaştığın bir proje adresini değiştirmemeye çalış.
