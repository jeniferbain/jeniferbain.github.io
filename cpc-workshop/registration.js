// Preserve tagged campaign links through to the registration form.
const incoming = new URLSearchParams(window.location.search);
for (const link of document.querySelectorAll('[data-register]')) {
  const target = new URL(link.href);
  for (const key of ['utm_source','utm_medium','utm_campaign','utm_content','utm_term']) {
    const value = incoming.get(key);
    if (value) target.searchParams.set(key,value.slice(0,180));
  }
  link.href = target.href;
}
