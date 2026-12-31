import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Yalnızca https bağlantıları (http:, javascript:, data: vb. engellenir).
const safeUrl = z
  .string()
  .refine((u) => /^https:\/\/[^\s"'<>]+$/i.test(u), { error: 'Bağlantı https:// ile başlamalı' });

const date = z.coerce.date({ error: 'date YYYY-AA-GG biçiminde olmalı (örn. 2027-01-15)' });
const tags = z
  .array(z.string().min(1).max(24, { error: 'Her etiket en fazla 24 karakter olmalı' }))
  .max(8, { error: 'En fazla 8 etiket kullanılabilir' })
  .default([]);

/**
 * Projeler: src/content/projects/<tr|en>/<dosya-adi>.md
 * Aynı dosya adı iki dilde = aynı projenin çevirisi.
 */
const projects = defineCollection({
  loader: glob({ pattern: '{tr,en}/**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string({ error: 'title zorunlu' }).min(1).max(80, { error: 'title en fazla 80 karakter olmalı' }),
        summary: z.string({ error: 'summary zorunlu' }).min(1).max(160, { error: 'summary en fazla 160 karakter olmalı' }),
        date,
        tags,
        cover: image().optional(),
        coverAlt: z.string().max(140, { error: 'coverAlt en fazla 140 karakter olmalı' }).optional(),
        repoUrl: safeUrl.optional(),
        demoUrl: safeUrl.optional(),
        // Listede elle sıra: küçük sayı önce gelir; order verilmeyenler ardından tarihe göre sıralanır
        order: z.number().int().min(1).optional(),
        draft: z.boolean().default(false),
      })
      .refine((d) => !d.cover || (d.coverAlt && d.coverAlt.length > 0), {
        error: 'cover kullanıyorsan coverAlt (görselin kısa açıklaması) da yazmalısın',
        path: ['coverAlt'],
      }),
});


export const collections = { projects };
