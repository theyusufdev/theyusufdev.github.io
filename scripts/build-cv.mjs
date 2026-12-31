/**
 * CV üretici: src/data/profile.json ve proje dosyalarından Türkçe ve İngilizce
 * tek sayfalık A4 PDF CV üretir → public/cv/
 *
 *   npm run cv
 *
 * Microsoft Edge veya Google Chrome gerekir (PDF'i tarayıcının yazdırma motoru üretir).
 * Profilde ya da projelerde değişiklik yaptıktan sonra yeniden çalıştır.
 */
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(import.meta.dirname, '..');
const p = JSON.parse(fs.readFileSync(path.join(root, 'src/data/profile.json'), 'utf8'));

// ---------- yardımcılar ----------
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const tx = (v, lang) => (v && typeof v === 'object' ? (v[lang] ?? '') : (v ?? ''));
const slugName = p.name
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/ı/g, 'i').replace(/İ/g, 'I')
  .replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '');

function findBrowser() {
  const c = [
    process.env.CV_BROWSER,
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/microsoft-edge',
  ].filter(Boolean);
  const hit = c.find((b) => fs.existsSync(b));
  if (!hit) throw new Error('Edge veya Chrome bulunamadı. CV_BROWSER ortam değişkeniyle tarayıcı yolunu ver.');
  return hit;
}

function readProjects(lang) {
  const dir = path.join(root, 'src/content/projects', lang);
  return fs.readdirSync(dir).filter((f) => f.endsWith('.md')).map((f) => {
    const fm = fs.readFileSync(path.join(dir, f), 'utf8').replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
    const get = (k) => fm.match(new RegExp(`^${k}:\\s*(.*)$`, 'm'))?.[1]?.trim();
    const str = (v) => (v ? v.replace(/\s+#.*$/, '').replace(/^"(.*)"$/, '$1') : '');
    const tags = (get('tags') ?? '').match(/"([^"]+)"/g)?.map((t) => t.slice(1, -1)) ?? [];
    const order = Number(get('order')) || Infinity;
    return { order, title: str(get('title')), summary: str(get('summary')), date: str(get('date')), tags, repo: /^https:\/\/[^\s"'<>]+$/i.test(str(get('repoUrl'))) ? str(get('repoUrl')) : '', draft: get('draft') === 'true' };
  }).filter((x) => !x.draft).sort((a, b) => a.order - b.order || b.date.localeCompare(a.date));
}

const L = {
  tr: {
    profile: 'Profil', experience: 'Deneyim ve Başarılar', projects: 'Projeler', education: 'Eğitim',
    contact: 'İletişim', skills: 'Yetenekler', languages: 'Yabancı Dil', ongoing: 'Devam ediyor', expected: 'beklenen',
  },
  en: {
    profile: 'Profile', experience: 'Experience & Achievements', projects: 'Projects', education: 'Education',
    contact: 'Contact', skills: 'Skills', languages: 'Languages', ongoing: 'Ongoing', expected: 'expected',
  },
};

function period(e, lang) {
  if (e.type === 'odul') return e.start ?? '';
  if (!e.start) return e.end ?? L[lang].ongoing;
  return `${e.start} – ${e.end ?? L[lang].ongoing}${e.expected ? ` (${L[lang].expected})` : ''}`;
}

const icon = {
  mail: '<svg viewBox="0 0 24 24"><path d="M3 6h18v12H3z M3 7l9 6 9-6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
  gh: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z"/></svg>',
  in: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.1c0-1.22-.02-2.79-1.7-2.79-1.7 0-1.96 1.33-1.96 2.7V21h-4z"/></svg>',
};

// ---------- görseller (base64 gömülür) ----------
const assets = path.join(root, 'src/assets');
const photoFile = ['jpg', 'jpeg', 'png', 'webp'].map((x) => path.join(assets, `profile.${x}`)).find((f) => fs.existsSync(f));
const photo = photoFile ? `data:image/jpeg;base64,${(await sharp(photoFile).resize(360, 360, { fit: 'cover' }).jpeg({ quality: 88 }).toBuffer()).toString('base64')}` : '';
async function logoData(name) {
  if (!name) return '';
  const f = path.join(assets, name);
  if (!fs.existsSync(f)) return '';
  if (name.endsWith('.svg')) return `data:image/svg+xml;base64,${fs.readFileSync(f).toString('base64')}`;
  return `data:image/png;base64,${(await sharp(f).resize(160, 160, { fit: 'inside' }).png().toBuffer()).toString('base64')}`;
}
const logos = Object.fromEntries(await Promise.all(p.experience.map(async (e, i) => [i, await logoData(e.logo)])));

const fontDir = path.join(root, 'node_modules/@fontsource-variable/inter/files');
const fontUrl = (f) => `data:font/woff2;base64,${fs.readFileSync(path.join(fontDir, f)).toString('base64')}`;

// ---------- HTML ----------
function html(lang) {
  const t = L[lang];
  const email = `${p.email.user}@${p.email.domain}`;
  const gh = p.socials.github, li = p.socials.linkedin;
  const short = (u) => u.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '');
  const edu = p.experience.map((e, i) => ({ ...e, i })).filter((e) => e.type === 'egitim');
  const exp = p.experience.map((e, i) => ({ ...e, i })).filter((e) => e.type !== 'egitim');
  const skillGroups = p.skills.filter((g) => !/dil|language/i.test(g.group.tr + g.group.en));
  const langGroup = p.skills.find((g) => /dil|language/i.test(g.group.tr + g.group.en));
  const itemName = (it) => (typeof it === 'string' ? it : tx(it.name, lang));
  const itemLevel = (it) => (typeof it === 'object' && it.level ? tx(it.level, lang) : '');
  const projects = readProjects(lang);
  const orgOf = (e) => (lang === 'en' && e.org_en ? e.org_en : e.org);

  const logo = (e) => logos[e.i]
    ? `<span class="logo" style="background:${/^#[0-9a-fA-F]{6}$/.test(e.logoBg ?? '') ? e.logoBg : '#fff'}"><img src="${logos[e.i]}" alt=""></span>`
    : '';

  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src data:; font-src data:">
<title>${esc(p.name)} — CV</title>
<meta name="author" content="${esc(p.name)}">
<style>
  @font-face { font-family: 'Inter'; font-weight: 100 900; src: url('${fontUrl('inter-latin-wght-normal.woff2')}') format('woff2'); unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD; }
  @font-face { font-family: 'Inter'; font-weight: 100 900; src: url('${fontUrl('inter-latin-ext-wght-normal.woff2')}') format('woff2'); unicode-range: U+0100-02AF, U+0304, U+0308, U+0329, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF; }
  @page { size: A4; margin: 0; }
  :root { --ink: #111827; --muted: #4b5563; --soft: #6b7280; --line: #e5e7eb; --accent: #6d28d9; --side: #f7f7fb; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 210mm; height: 297mm; }
  body { font-family: 'Inter', sans-serif; color: var(--ink); font-size: 8.9pt; line-height: 1.45; -webkit-print-color-adjust: exact; print-color-adjust: exact; font-feature-settings: 'cv11', 'ss01'; }
  a { color: inherit; text-decoration: none; }
  .page { display: grid; grid-template-columns: 1fr 67mm; height: 297mm; overflow: hidden; }
  main { padding: 13mm 10mm 10mm 15mm; }
  aside { background: var(--side); padding: 13mm 11mm 10mm 9mm; border-left: 1px solid var(--line); }

  header { display: flex; align-items: center; gap: 6mm; margin-bottom: 5.5mm; }
  .photo { width: 26mm; height: 26mm; border-radius: 50%; object-fit: cover; flex: none; }
  h1 { font-size: 24pt; line-height: 1.05; font-weight: 750; letter-spacing: -0.035em; }
  .title { margin-top: 1.6mm; font-size: 10.5pt; font-weight: 600; color: var(--accent); letter-spacing: -0.01em; }
  .tagline { margin-top: 1.6mm; color: var(--muted); font-size: 8.9pt; max-width: 105mm; }

  section + section { margin-top: 5mm; }
  h2 { display: flex; align-items: center; gap: 2.5mm; font-size: 8pt; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--ink); margin-bottom: 3mm; }
  h2::after { content: ''; flex: 1; height: 1px; background: var(--line); }
  aside h2::after { display: none; }
  aside h2 { color: var(--accent); }
  aside section + section { margin-top: 7mm; }

  .bio p { color: var(--muted); }
  .bio p + p { margin-top: 1.5mm; }

  .entry { display: grid; grid-template-columns: 9mm 1fr; gap: 3.2mm; }
  .entry + .entry { margin-top: 3.2mm; }
  .logo { width: 9mm; height: 9mm; border-radius: 50%; display: grid; place-items: center; overflow: hidden; box-shadow: 0 0 0 0.6pt var(--line); }
  .logo img { width: 76%; height: 76%; object-fit: contain; }
  .row { display: flex; justify-content: space-between; align-items: baseline; gap: 3mm; }
  .role { font-weight: 650; font-size: 9.6pt; letter-spacing: -0.01em; }
  .date { flex: none; font-size: 7.8pt; color: var(--soft); font-variant-numeric: tabular-nums; }
  .org { font-size: 8.4pt; font-weight: 600; color: var(--accent); margin-top: 0.3mm; }
  .desc { color: var(--muted); margin-top: 0.8mm; }

  .proj + .proj { margin-top: 2.8mm; }
  .proj .name { font-weight: 650; font-size: 9.3pt; letter-spacing: -0.01em; }
  .proj .repo { flex: none; font-size: 7.4pt; font-weight: 600; color: var(--accent); }
  .proj .sum { color: var(--muted); margin-top: 0.5mm; }
  .tags { margin-top: 1mm; font-size: 7.4pt; color: var(--soft); }
  .tags span + span::before { content: ' · '; color: #c4c4cc; }

  .contact li { display: flex; align-items: center; gap: 2.4mm; list-style: none; font-size: 7.8pt; white-space: nowrap; }
  .contact li + li { margin-top: 2mm; }
  .contact svg { width: 3.6mm; height: 3.6mm; flex: none; color: var(--accent); }

  .edu .entry { grid-template-columns: 9mm 1fr; }
  .edu .role { font-size: 8.9pt; }
  .edu .date { display: block; margin-top: 0.6mm; }

  /* Yetenekler: grup başlığı + noktayla ayrılmış düz liste */
  .sk + .sk { margin-top: 2.8mm; padding-top: 2.8mm; border-top: 0.6pt solid var(--line); }
  .sk h3 { font-size: 7pt; font-weight: 650; letter-spacing: 0.06em; text-transform: uppercase; color: var(--soft); margin-bottom: 0.8mm; }
  .items { font-size: 8.2pt; line-height: 1.55; color: var(--ink); }
  .items span { white-space: nowrap; }
  .items span:not(:last-child)::after { content: ' ·'; color: #b8b8c4; }
  .items em { font-style: normal; color: var(--soft); font-size: 7.4pt; }
  .lang li { list-style: none; display: flex; justify-content: space-between; font-size: 8.2pt; }
</style>
</head>
<body>
<div class="page">
  <main>
    <header>
      ${photo ? `<img class="photo" src="${photo}" alt="">` : ''}
      <div>
        <h1>${esc(p.name)}</h1>
        <p class="title">${esc(tx(p.title, lang))}</p>
        <p class="tagline">${esc(tx(p.tagline, lang))}</p>
      </div>
    </header>

    <section class="bio">
      <h2>${t.profile}</h2>
      ${(p.cvBio ?? p.bio)[lang].map((b) => `<p>${esc(b)}</p>`).join('')}
    </section>

    <section>
      <h2>${t.experience}</h2>
      ${exp.map((e) => `
      <div class="entry">
        ${logo(e) || '<span></span>'}
        <div>
          <div class="row"><span class="role">${esc(tx(e.role, lang))}</span><span class="date">${esc(period(e, lang))}</span></div>
          <p class="org">${esc(orgOf(e))}</p>
          ${tx(e.description, lang) ? `<p class="desc">${esc(tx(e.description, lang))}</p>` : ''}
        </div>
      </div>`).join('')}
    </section>

    <section>
      <h2>${t.projects}</h2>
      ${projects.map((pr) => `
      <div class="proj">
        <div class="row"><a class="name" href="${esc(pr.repo)}">${esc(pr.title)}</a>${pr.repo ? `<a class="repo" href="${esc(pr.repo)}">GitHub ↗</a>` : ''}</div>
        <p class="sum">${esc(pr.summary)}</p>
        <p class="tags">${pr.tags.slice(0, 5).map((x) => `<span>${esc(x)}</span>`).join('')}</p>
      </div>`).join('')}
    </section>
  </main>

  <aside>
    <section>
      <h2>${t.contact}</h2>
      <ul class="contact">
        <li>${icon.mail}<a href="mailto:${esc(email)}">${esc(email)}</a></li>
        <li>${icon.gh}<a href="${esc(gh)}">${esc(short(gh))}</a></li>
        <li>${icon.in}<a href="${esc(li)}">${esc(short(li))}</a></li>
      </ul>
    </section>

    <section class="edu">
      <h2>${t.education}</h2>
      ${edu.map((e) => `
      <div class="entry">
        ${logo(e) || '<span></span>'}
        <div>
          <p class="role">${esc(orgOf(e))}</p>
          <p class="desc">${esc(tx(e.role, lang))}</p>
          ${tx(e.description, lang) ? `<p class="desc">${esc(tx(e.description, lang))}</p>` : ''}
          <span class="date">${esc(period(e, lang))}</span>
        </div>
      </div>`).join('')}
    </section>

    <section>
      <h2>${t.skills}</h2>
      ${skillGroups.map((g) => `
      <div class="sk">
        <h3>${esc(tx(g.group, lang))}</h3>
        <p class="items">${g.items.map((it) => `<span>${esc(itemName(it))}${itemLevel(it) ? ` <em>(${esc(itemLevel(it))})</em>` : ''}</span>`).join(' ')}</p>
      </div>`).join('')}
    </section>

    ${langGroup ? `
    <section>
      <h2>${t.languages}</h2>
      <ul class="lang">${langGroup.items.map((it) => `<li><span>${esc(itemName(it))}</span><span>${esc(itemLevel(it))}</span></li>`).join('')}</ul>
    </section>` : ''}
  </aside>
</div>
</body>
</html>`;
}

// ---------- PDF ----------
const browser = findBrowser();
const outDir = path.join(root, 'public/cv');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'cv-'));
fs.mkdirSync(outDir, { recursive: true });

try {
for (const lang of ['tr', 'en']) {
  const htmlFile = path.join(tmp, `cv-${lang}.html`);
  fs.writeFileSync(htmlFile, html(lang));
  if (process.argv.includes('--html')) fs.copyFileSync(htmlFile, path.join(outDir, `cv-${lang}.preview.html`));
  const out = path.join(outDir, `${slugName}-CV-${lang.toUpperCase()}.pdf`);
  execFileSync(browser, [
    '--headless=new', '--disable-gpu', '--no-pdf-header-footer',
    `--user-data-dir=${path.join(tmp, 'profile')}`, `--print-to-pdf=${out}`, pathToFileURL(htmlFile).href,
  ], { stdio: 'ignore' });
  console.log(`✓ ${path.relative(root, out)}`);
}
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
