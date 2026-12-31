export const languages = { tr: 'Türkçe', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'tr';

export const ui = {
  tr: {
    'meta.locale': 'tr_TR',
    'nav.projects': 'Projeler',
    'nav.about': 'Hakkımda',
    'nav.experience': 'Deneyim',
    'nav.contact': 'İletişim',
    'nav.menu': 'Menüyü aç/kapat',
    'nav.main': 'Ana menü',
    'nav.skip': 'İçeriğe geç',
    'theme.toDark': 'Koyu temaya geç',
    'theme.toLight': 'Açık temaya geç',
    'hero.hello': 'Merhaba 👋, ben',
    'hero.cta.cv': "CV'yi indir",
    'contact.copy': 'Kopyala',
    'contact.copied': 'E-posta adresi kopyalandı',
    'contact.copyFail': 'Kopyalanamadı, adresi elle seçebilirsin',
    'lang.label': 'EN – Switch to English',
    'cv.label': 'PDF',
    'projects.title': 'Projelerim',
    'projects.tech': 'Kullanılan teknolojiler',
    'projects.demo': 'Canlı Demo',
    'projects.repo': 'Depoyu Aç',
    'projects.back': 'Tüm projeler',
    'newTab': '(yeni sekmede açılır)',
    'about.title': 'Hakkımda',
    'exp.title': 'Deneyim ve Eğitim',
    'exp.present': 'Günümüz',
    'exp.is': 'Deneyim',
    'exp.egitim': 'Eğitim',
    'exp.sertifika': 'Sertifika',
    'exp.odul': 'Ödül',
    'exp.ongoing': 'Devam ediyor',
    'exp.expected': 'beklenen',
    'about.now': 'Şu an',
    'nav.skills': 'Teknik Bilgiler',
    'skills.title': 'Teknik Bilgiler',
    'social.label': 'Sosyal bağlantılar',
    'contact.title': 'İletişim',
    'contact.lead': 'İş birliği, iş fırsatları ya da sadece merhaba demek için aşağıdaki kanallardan bana yazabilirsin.',
    'contact.email': 'E-posta',
    'contact.jsHint': 'E-posta adresini görmek için JavaScript gerekir; dilersen LinkedIn üzerinden yazabilirsin.',
    'footer.privacy': 'Gizlilik ve yasal uyarı',
    'meta.description': 'Bilgisayar mühendisliği öğrencisi; otonom sistemler, bilgisayarlı görü ve yapay zekâ projeleri. TEKNOFEST İKA · ARİNA kaptanı.',
    'meta.privacyDescription': 'Bu sitenin hangi verileri işlediği, barındırma ve iletişim bilgileri.',
    'footer.note': 'Bu site çerez ve iletişim formu kullanmaz.',
    'notFound.title': 'Sayfa bulunamadı',
    'notFound.text': 'Aradığın sayfa taşınmış ya da hiç var olmamış olabilir.',
    'notFound.home': 'Ana sayfaya dön',
  },
  en: {
    'meta.locale': 'en_US',
    'nav.projects': 'Projects',
    'nav.about': 'About',
    'nav.experience': 'Experience',
    'nav.contact': 'Contact',
    'nav.menu': 'Toggle menu',
    'nav.main': 'Main menu',
    'nav.skip': 'Skip to content',
    'theme.toDark': 'Switch to dark theme',
    'theme.toLight': 'Switch to light theme',
    'hero.hello': "Hey 👋, I'm",
    'hero.cta.cv': 'Download CV',
    'contact.copy': 'Copy',
    'contact.copied': 'Email address copied',
    'contact.copyFail': 'Could not copy — please select the address manually',
    'lang.label': 'TR – Türkçeye geç',
    'cv.label': 'PDF',
    'projects.title': 'My Projects',
    'projects.tech': 'Technologies used',
    'projects.demo': 'Live demo',
    'projects.repo': 'Open Repository',
    'projects.back': 'All projects',
    'newTab': '(opens in a new tab)',
    'about.title': 'About Me',
    'exp.title': 'Experience & Education',
    'exp.present': 'Present',
    'exp.is': 'Experience',
    'exp.egitim': 'Education',
    'exp.sertifika': 'Certificate',
    'exp.odul': 'Award',
    'exp.ongoing': 'Ongoing',
    'exp.expected': 'expected',
    'about.now': 'Right now',
    'nav.skills': 'Skills',
    'skills.title': 'Technical Skills',
    'social.label': 'Social links',
    'contact.title': 'Contact',
    'contact.lead': 'For collaborations, job opportunities or just to say hi, reach me through any of the channels below.',
    'contact.email': 'Email',
    'contact.jsHint': 'JavaScript is required to reveal the email address; you can also reach me on LinkedIn.',
    'footer.privacy': 'Privacy & legal notice',
    'meta.description': 'Computer engineering student building autonomous systems, computer vision and AI projects. Captain of team ARİNA at TEKNOFEST UGV.',
    'meta.privacyDescription': 'What data this site processes, hosting and contact details.',
    'footer.note': 'This site uses no cookies and no contact forms.',
    'notFound.title': 'Page not found',
    'notFound.text': 'The page you are looking for may have moved or never existed.',
    'notFound.home': 'Back to home',
  },
} as const;

export type UiKey = keyof (typeof ui)['tr'];

export function useT(lang: Lang) {
  return (key: UiKey) => ui[lang][key] ?? ui[defaultLang][key];
}

/** Dile göre yol üretir: path('en', '/projects/') → '/en/projects/' ; path('tr', '/projects/') → '/projects/' */
export function path(lang: Lang, p = '/') {
  const clean = p.startsWith('/') ? p : `/${p}`;
  return lang === defaultLang ? clean : `/${lang}${clean === '/' ? '/' : clean}`;
}

export const otherLang = (lang: Lang): Lang => (lang === 'tr' ? 'en' : 'tr');

/** İçerik kimliği "tr/hava-durumu" → { lang: 'tr', slug: 'hava-durumu' } */
export function splitId(id: string) {
  const [lang, ...rest] = id.split('/');
  return { lang: lang as Lang, slug: rest.join('/') };
}

export const dateLocale: Record<Lang, string> = { tr: 'tr-TR', en: 'en-US' };
