import { statSync } from 'node:fs';
import { join } from 'node:path';

/** public/ altındaki bir dosyanın boyutunu "24 KB" biçiminde döndürür (derleme zamanında). */
export function fileSize(publicPath: string): string | null {
  try {
    const bytes = statSync(join(process.cwd(), 'public', publicPath)).size;
    return bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;
  } catch {
    console.warn(`[uyarı] public${publicPath} bulunamadı — CV bağlantısı kırık olacak`);
    return null;
  }
}
