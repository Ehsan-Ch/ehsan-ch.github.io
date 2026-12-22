export function revealSections() {
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  if (!('IntersectionObserver' in window) || !Element.prototype.animate) return;
  const active = new Set();
  const elements = document.querySelectorAll('.section-title, .expertise-card, .work-card, .timeline article, .contact-text');
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      if (preference.matches) continue;
      const element = entry.target;
      const headline = element.classList.contains('section-title');
      const contact = element.classList.contains('contact-text');
      const cards = element.matches('.expertise-card, .work-card');
      const index = cards ? [...element.parentElement.children].indexOf(element) : 0;
      const start = headline ? 'translateY(-50px)' : contact ? 'translateX(-48px)' : 'translateY(72px)';
      const animation = element.animate([{opacity:0, transform:start}, {opacity:1, transform:'none'}],
        {duration:headline ? 1250 : contact ? 1000 : 750, delay:contact ? 200 : Math.min(index, 2) * 500,
         easing:'cubic-bezier(.16,1,.3,1)', fill:'backwards'});
      active.add(animation);
      animation.finished.catch(() => {}).finally(() => active.delete(animation));
    }
  }, {threshold:.25});
  elements.forEach(element => observer.observe(element));
  preference.addEventListener('change', () => {
    if (preference.matches) for (const animation of active) animation.cancel();
  });
}
