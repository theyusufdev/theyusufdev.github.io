import { getCollection, type CollectionEntry } from 'astro:content';
import { type Lang, path, splitId, otherLang } from './ui';

type Coll = 'projects';
const segment: Record<Coll, string> = { projects: 'projects' };
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const warned = new Set<string>();

/**
 * Bir dildeki yayınlanmış içerikleri döndürür (sıralı).
 * - Taslaklar canlıda gizlenir, `npm run dev` sırasında görünür.
 * - Dosya adı kuralını denetler (Linux'ta ve adreslerde sorun çıkmasın).
 */
export async function getPublished<C extends Coll>(collection: C, lang: Lang): Promise<CollectionEntry<C>[]> {
  const all = (await getCollection(collection)) as CollectionEntry<C>[];

  for (const e of all) {
    const { slug } = splitId(e.id);
    if (!SLUG.test(slug)) {
      throw new Error(
        `Geçersiz dosya adı: ${e.filePath ?? `src/content/${collection}/${e.id}.md`} — yalnızca küçük harf, rakam ve tire kullan ` +
          `(Türkçe karakter ve boşluk olmadan, örn. hava-durumu.md)`,
      );
    }
  }

  const visible = all.filter((e) => !e.data.draft || import.meta.env.DEV);
  const ids = new Set(visible.map((e) => e.id));
  const mine = visible.filter((e) => splitId(e.id).lang === lang);

  // Eksik çeviri uyarısı (derlemeyi durdurmaz)
  for (const e of mine) {
    const key = `${otherLang(lang)}/${splitId(e.id).slug}`;
    if (!ids.has(key) && !warned.has(`${collection}/${key}`)) {
      warned.add(`${collection}/${key}`);
      console.warn(`[çeviri eksik] src/content/${collection}/${key}.md bulunamadı`);
    }
  }

  return mine.sort((a, b) => {
    if (collection === 'projects') {
      const oa = (a.data as { order?: number }).order ?? Infinity;
      const ob = (b.data as { order?: number }).order ?? Infinity;
      if (oa !== ob) return oa - ob;
    }
    return b.data.date.valueOf() - a.data.date.valueOf();
  });
}

/** getStaticPaths çıktısı: çeviri varsa ona, yoksa diğer dilin liste sayfasına bağlanır. */
export async function pathsFor<C extends Coll>(collection: C, lang: Lang) {
  const alt = otherLang(lang);
  const mine = await getPublished(collection, lang);
  const others = new Set((await getPublished(collection, alt)).map((e) => splitId(e.id).slug));

  return mine.map((entry) => {
    const { slug } = splitId(entry.id);
    const hasTranslation = others.has(slug);
    const alternate = hasTranslation
      ? path(alt, `/${segment[collection]}/${slug}/`)
      : path(alt, '/');
    return { params: { slug }, props: { entry, alternate, hasTranslation } };
  });
}
