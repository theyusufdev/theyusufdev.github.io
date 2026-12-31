export {};
// E-posta adresini tarayıcıda birleştirir; ham HTML'de "kullanici@alan" dizisi bulunmaz.
const EMAIL_USER = /^[A-Za-z0-9._%+-]+$/;
const EMAIL_DOMAIN = /^[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

document.querySelectorAll<HTMLAnchorElement>('[data-email-user]').forEach((a) => {
  const user = a.dataset.emailUser ?? '';
  const domain = a.dataset.emailDomain ?? '';
  if (!EMAIL_USER.test(user) || !EMAIL_DOMAIN.test(domain)) return;

  const address = `${user}@${domain}`;
  a.href = `mailto:${address}`;
  a.textContent = address;

  // Kopyala düğmesi (e-posta istemcisi olmayanlar için)
  const card = a.closest('li');
  const btn = card?.querySelector<HTMLButtonElement>('[data-copy]');
  const status = card?.querySelector<HTMLElement>('[data-copy-status]');
  if (!btn || !navigator.clipboard) return;
  btn.hidden = false;
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(address);
      if (status) status.textContent = btn.dataset.ok ?? '';
      btn.dataset.done = 'true';
      setTimeout(() => delete btn.dataset.done, 2000);
    } catch {
      if (status) status.textContent = btn.dataset.fail ?? '';
    }
  });
});
