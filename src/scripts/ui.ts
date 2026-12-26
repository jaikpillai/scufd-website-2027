import { stop } from './media';

const header = document.querySelector<HTMLElement>('[data-header]');
if (header) {
  const hero = document.querySelector<HTMLElement>('.hero, .page-top');
  let last = scrollY;
  const onScroll = () => {
    const y = Math.max(0, scrollY);
    header.toggleAttribute('data-solid', y > (hero ? hero.offsetHeight * 0.4 : 8));
    if (Math.abs(y - last) > 6) {
      header.toggleAttribute('data-hidden', y > last && y > 120);
      last = y;
    }
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // The One Button Rule: the header button is amber only when no other amber button is on screen.
  const seen = new Set<Element>();
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
    header.classList.toggle('quiet', seen.size > 0);
  });
  const others = document.querySelectorAll('main .btn-primary, .close .btn-dark');
  others.forEach((b) => io.observe(b));
  if (!others.length) header.classList.remove('quiet');
}

const menu = document.querySelector<HTMLDialogElement>('[data-menu]');
document.querySelector('[data-menu-open]')?.addEventListener('click', () => {
  menu?.showModal();
  document.documentElement.style.overflow = 'hidden';
});
document.querySelector('[data-menu-close]')?.addEventListener('click', () => menu?.close());
menu?.addEventListener('close', () => (document.documentElement.style.overflow = ''));
matchMedia('(min-width: 900px)').addEventListener('change', (e) => e.matches && menu?.open && menu.close());

document.querySelectorAll<HTMLElement>('[data-theatre]').forEach((btn) => {
  const box = document.getElementById(btn.dataset.theatre!) as HTMLDialogElement;
  btn.addEventListener('click', () => {
    box.showModal();
    box.querySelector('.slot')?.dispatchEvent(new CustomEvent('play-with-sound'));
  });
  box.querySelector('[data-close]')!.addEventListener('click', () => box.close());
  box.addEventListener('click', (e) => e.target === box && box.close());
  box.addEventListener('close', () => { const v = box.querySelector('video'); if (v) stop(v); });
});

document.querySelectorAll<HTMLElement>('[data-strip]').forEach((strip) => {
  // Tabbing to a logo scrolls it into view. Put the bar back once focus leaves.
  const view = strip.querySelector<HTMLElement>('.strip-view')!;
  view.addEventListener('focusout', (e) => { if (!view.contains(e.relatedTarget as Node)) view.scrollLeft = 0; });
  strip.querySelector('button')!.addEventListener('click', (e) => {
    const off = strip.classList.toggle('stopped');
    (e.currentTarget as HTMLElement).setAttribute('aria-label', off ? 'Play logo strip' : 'Pause logo strip');
  });
});
