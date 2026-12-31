// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import rehypeSanitize, { defaultSchema } from 'rehype-sanitize';
import placeholderGuard from './integrations/placeholder-guard.mjs';

// ─────────────────────────────────────────────────────────────
// SİTE ADRESİ — tek kaynak. GitHub Pages: https://KULLANICI.github.io (depo adı KULLANICI.github.io olmalı).
// Özel alan adı bağlarsan yalnızca burayı güncelle.
// (canonical, sitemap, robots.txt, paylaşım önizlemeleri buradan üretilir)
// ─────────────────────────────────────────────────────────────
const SITE = 'https://theyusufdev.github.io';

// Markdown içindeki ham HTML temizlenir: <script>, on*= olayları, <iframe>, <form>,
// <meta http-equiv="refresh"> ve javascript:/data: bağlantıları çıktıya ulaşmaz.
const sanitizeSchema = {
  ...defaultSchema,
  protocols: { ...defaultSchema.protocols, href: ['http', 'https', 'mailto'], src: ['http', 'https'] },
  // Astro'nun yerel görsel işleme işaretini koru (yazılara ./resim.png eklenebilsin)
  attributes: { ...defaultSchema.attributes, img: [...(defaultSchema.attributes?.img ?? []), '__ASTRO_IMAGE_'] },
};

export default defineConfig({
  site: SITE,
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'tr', locales: { tr: 'tr', en: 'en' } },
      filter: (page) => !new URL(page).pathname.endsWith('/404/'),
    }),
    placeholderGuard(),
  ],
  markdown: {
    processor: unified({ rehypePlugins: [[rehypeSanitize, sanitizeSchema]] }),
    // Shiki satır içi style= üretir ve CSP'ye takılır; kod blokları CSS ile biçimlenir.
    syntaxHighlight: false,
  },
  image: {
    // Görsel kalitesi korunur: WebP/AVIF kayıpsız, JPEG en yüksek kalite.
    // (Yalnızca ekran boyutuna uygun küçük kopyalar üretilir; sıkıştırma kaybı yoktur.)
    service: {
      entrypoint: 'astro/assets/services/sharp',
      config: { webp: { lossless: true }, avif: { lossless: true }, jpeg: { quality: 100 } },
    },
  },
  build: {
    // CSP 'style-src self' ile uyum için CSS her zaman harici dosya olarak üretilir.
    inlineStylesheets: 'never',
  },
  vite: {
    build: {
      // Küçük scriptlerin HTML içine gömülmesini engeller (CSP 'script-src self').
      assetsInlineLimit: 0,
    },
  },
});
