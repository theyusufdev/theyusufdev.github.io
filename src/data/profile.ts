/**
 * profile.json'u derleme sırasında doğrular ve bileşenlere tip güvenli olarak verir.
 * Hatalı bir değer (ör. javascript: bağlantısı, eksik alan) derlemeyi Türkçe mesajla durdurur.
 */
import { z } from 'astro/zod';
import raw from './profile.json';

const tx = z.object({ tr: z.string(), en: z.string() });
const httpUrl = z
  .string()
  .refine((u) => /^https:\/\/[^\s"'<>]+$/i.test(u), { error: 'Bağlantı https:// ile başlamalı' });

const schema = z.object({
  name: z.string().min(1, { error: 'name boş olamaz' }).max(60),
  title: tx,
  tagline: tx,
  school: tx.optional(),
  // Giriş bölümündeki öne çıkanlar: logo + kalın başlık + altında kısa açıklama
  highlights: z
    .array(
      z.object({
        logo: z.string().regex(/^[a-z0-9-]+\.(jpg|jpeg|png|webp|svg)$/, { error: 'logo: src/assets içindeki dosya adı (örn. arina-logo.png)' }).optional(),
        logoBg: z.string().regex(/^#[0-9a-fA-F]{6}$/, { error: 'logoBg #RRGGBB biçiminde olmalı' }).optional(),
        title: z.object({ tr: z.string().max(40), en: z.string().max(40) }),
        sub: z.object({ tr: z.string().max(70), en: z.string().max(70) }),
      }),
    )
    .max(4)
    .optional(),
  availability: tx.partial().optional(),
  bio: z.object({ tr: z.array(z.string()), en: z.array(z.string()) }),
  // CV için kısa özet (yoksa bio kullanılır) — CV tek sayfaya sığsın diye ayrı
  cvBio: z.object({ tr: z.array(z.string()), en: z.array(z.string()) }).optional(),
  // Hakkımda yanındaki "Şu an" kutusu: logo (src/assets) ya da hazır simge + başlık + kısa açıklama
  now: z
    .array(
      z.object({
        logo: z.string().regex(/^[a-z0-9-]+\.(jpg|jpeg|png|webp|svg)$/, { error: 'logo: src/assets içindeki dosya adı' }).optional(),
        logoBg: z.string().regex(/^#[0-9a-fA-F]{6}$/, { error: 'logoBg #RRGGBB biçiminde olmalı' }).optional(),
        icon: z.enum(['ai', 'car', 'edu', 'code']).optional(),
        title: z.object({ tr: z.string().max(60), en: z.string().max(60) }),
        sub: z.object({ tr: z.string().max(160), en: z.string().max(160) }),
      }),
    )
    .max(5)
    .optional(),
  // Yetenek: düz metin ya da { name, level } (ör. Python · Orta–İleri)
  skills: z
    .array(
      z.object({
        group: tx,
        items: z.array(z.union([z.string().min(1).max(30), z.object({ name: z.union([z.string().min(1).max(40), tx]), level: tx.optional() })])).max(16),
      }),
    )
    .max(10),
  email: z.object({
    user: z.string().regex(/^[A-Za-z0-9._%+-]+$/, { error: 'email.user geçersiz karakter içeriyor' }),
    domain: z.string().regex(/^[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/, { error: 'email.domain geçersiz (örn. gmail.com)' }),
  }),
  socials: z.object({ github: httpUrl, linkedin: httpUrl }),
  cv: z.object({
    tr: z.string().regex(/^\/cv\/[A-Za-z0-9._-]+\.pdf$/, { error: 'cv yolu /cv/dosya-adi.pdf biçiminde olmalı' }),
    en: z.string().regex(/^\/cv\/[A-Za-z0-9._-]+\.pdf$/, { error: 'cv yolu /cv/dosya-adi.pdf biçiminde olmalı' }),
  }),
  experience: z.array(
    z.object({
      type: z.enum(['is', 'egitim', 'sertifika', 'odul']),
      // Tarih isteğe bağlı: YYYY veya YYYY-AA. Başlangıç yoksa ve bitiş null ise "Devam ediyor" yazılır.
      start: z.string().regex(/^\d{4}(-\d{2})?$/, { error: 'start YYYY veya YYYY-AA biçiminde olmalı (örn. 2024-09)' }).nullable().optional(),
      end: z.string().regex(/^\d{4}(-\d{2})?$/, { error: 'end YYYY veya YYYY-AA biçiminde olmalı ya da null' }).nullable().optional(),
      org: z.string().min(1),
      org_en: z.string().optional(),
      expected: z.boolean().optional(), // bitiş tarihi beklenen (ör. mezuniyet)
      logo: z.string().regex(/^[a-z0-9-]+\.(jpg|jpeg|png|webp|svg)$/, { error: 'logo: src/assets içindeki dosya adı (örn. arina-logo.jpg)' }).optional(),
      // Logonun arkasındaki daire rengi (örn. beyaz logo için koyu renk)
      logoBg: z.string().regex(/^#[0-9a-fA-F]{6}$/, { error: 'logoBg #RRGGBB biçiminde olmalı (örn. #1e3a8a)' }).optional(),
      role: tx,
      description: tx,
    }),
  ),
});

const parsed = schema.safeParse(raw);
if (!parsed.success) {
  const issues = parsed.error.issues.map((i) => `  • ${i.path.join('.')}: ${i.message}`).join('\n');
  throw new Error(`src/data/profile.json hatalı:\n${issues}`);
}

export const profile = parsed.data;
export type Profile = typeof profile;

// Yer tutucu (örnek bilgi) koruması: integrations/placeholder-guard.mjs — tüm derleme çıktısını tarar.
