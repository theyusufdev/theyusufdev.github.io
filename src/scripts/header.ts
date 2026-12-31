export {};
// ── Tema değiştirici ──
const themeBtn = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
const root = document.documentElement;

function syncThemeLabel() {
  if (!themeBtn) return;
  const dark = root.dataset.theme === 'dark';
  themeBtn.setAttribute('aria-label', (dark ? themeBtn.dataset.labelLight : themeBtn.dataset.labelDark) ?? '');
}

themeBtn?.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try {
    localStorage.setItem('theme', next);
  } catch {
    /* gizli sekme vb. — tercih kaydedilemez, sorun değil */
  }
  syncThemeLabel();
});
syncThemeLabel();

// ── Mobil menü ──
const nav = document.querySelector<HTMLElement>('[data-nav]');
const menuBtn = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const menu = document.querySelector<HTMLElement>('[data-menu]');
const isOpen = () => menu?.classList.contains('open') ?? false;

function setMenu(open: boolean, focusFirst = false) {
  menu?.classList.toggle('open', open);
  menuBtn?.setAttribute('aria-expanded', String(open));
  if (open && focusFirst) menu?.querySelector<HTMLAnchorElement>('a')?.focus();
}

menuBtn?.addEventListener('click', (e) => setMenu(!isOpen(), e.detail === 0 /* klavyeyle açıldıysa */));
menu?.addEventListener('click', (e) => {
  if ((e.target as HTMLElement).closest('a')) setMenu(false);
});
document.addEventListener('click', (e) => {
  if (isOpen() && nav && !nav.contains(e.target as Node)) setMenu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && isOpen()) {
    setMenu(false);
    menuBtn?.focus();
  }
});
