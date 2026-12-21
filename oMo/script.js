const codeInput = document.querySelector('#promo-code');
const copyButton = document.querySelector('#copy-code');
const copyStatus = document.querySelector('#copy-status');
const terms = document.querySelector('#terminos');
const termsLinks = document.querySelectorAll('[data-open-terms]');

copyButton.hidden = false;

copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(codeInput.value);
    copyStatus.textContent = 'Código copiado.';
  } catch {
    codeInput.focus();
    codeInput.select();
    codeInput.setSelectionRange(0, codeInput.value.length);
    copyStatus.textContent = 'Código seleccionado. Puedes copiarlo manualmente.';
  }
});

for (const link of termsLinks) {
  link.addEventListener('click', () => {
    terms.open = true;
  });
}

if ('IntersectionObserver' in window &&
    window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const reveal = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.15 });

  document.querySelectorAll('[data-reveal]').forEach(section => reveal.observe(section));
}
