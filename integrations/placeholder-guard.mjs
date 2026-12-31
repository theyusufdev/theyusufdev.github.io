// Derleme sonunda üretilen TÜM HTML/XML dosyalarında örnek (yer tutucu) bilgileri arar.
// Büyük/küçük harf, Unicode varyantları (NFKC) ve görünmez boşluklar normalleştirilir.
// GitHub Actions üzerindeki canlı derlemede (GITHUB_ACTIONS=true) bulunursa derleme başarısız olur.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const PLACEHOLDERS = ['ornek.com', 'kullanici-adi', 'example.com', 'ad soyad'];

const normalize = (s) => s.normalize('NFKC').replace(/[\s ​-‍﻿]+/g, ' ').toLowerCase();

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) yield* walk(p);
    else if (/\.(html|xml|txt)$/.test(name)) yield p;
  }
}

export default function placeholderGuard() {
  return {
    name: 'placeholder-guard',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const hits = new Map();
        for (const file of walk(root)) {
          const text = normalize(readFileSync(file, 'utf8'));
          for (const p of PLACEHOLDERS) {
            if (text.includes(p)) hits.set(p, (hits.get(p) ?? 0) + 1);
          }
        }
        if (hits.size === 0) return;
        const list = [...hits].map(([p, n]) => `"${p}" (${n} dosya)`).join(', ');
        const msg = `Örnek bilgiler hâlâ sitede: ${list}. src/data/profile.json, src/content/** ve astro.config.mjs (SITE) içinde değiştir.`;
        if (process.env.GITHUB_ACTIONS === 'true') throw new Error(`${msg} — canlı yayın durduruldu.`);
        logger.warn(msg);
      },
    },
  };
}
