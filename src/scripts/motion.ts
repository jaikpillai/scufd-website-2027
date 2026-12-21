import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { CustomEase } from 'gsap/CustomEase';

gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase);
const CUT = CustomEase.create('cut', '.76,0,.24,1');
const RISE = CustomEase.create('rise', '.16,1,.3,1');
const K = 0.7265; // cot(54deg), the lean of the slash in the S

const all = (q: string) => gsap.utils.toArray<HTMLElement>(q);
const below = (el: Element) => el.getBoundingClientRect().top > innerHeight * 0.85;

// Without JavaScript, or with reduced motion, every element simply sits in its finished place.
gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
  // CUT: a 54 degree edge wipes across, once.
  const cut = (el: HTMLElement, delay = 0) => {
    const w = el.offsetWidth, h = el.offsetHeight, k = h * K;
    const poly = (x: number) => `polygon(0px 0px, ${x + k}px 0px, ${x}px ${h}px, 0px ${h}px)`;
    return gsap.fromTo(el, { clipPath: poly(-k) }, { clipPath: poly(w), duration: 0.8, ease: CUT, delay, paused: true, onComplete: () => void gsap.set(el, { clearProps: 'clipPath' }) });
  };
  all('[data-cut]').forEach((el) => {
    if (!below(el)) return;
    const t = cut(el, +(el.dataset.cut || 0) / 1000);
    ScrollTrigger.create({ trigger: el, start: '20% bottom', once: true, onEnter: () => t.play() });
  });

  // The broadcast's pieces slide out from behind it, along the slash.
  all('[data-pieces]').forEach((stage) => {
    const main = stage.querySelector<HTMLElement>('[data-main]')!;
    const m = main.getBoundingClientRect();
    gsap.utils.toArray<HTMLElement>('[data-piece]', stage).forEach((p, i) => {
      const r = p.getBoundingClientRect();
      const dx = m.left + m.width / 2 - (r.left + r.width / 2);
      gsap.from(p, { x: dx * 0.82, y: -dx * 0.82 * 0.35, duration: 0.9, ease: RISE, delay: 0.25 + [0, 0.05, 0.02, 0.09, 0.12][i], clearProps: 'transform' });
    });
  });

  // DAWN: the sun comes up as the section scrolls in.
  all('[data-dawn]').forEach((d) => {
    gsap.from(d.querySelector('.sun'), { yPercent: 46, scale: 0.8, ease: 'none', scrollTrigger: { trigger: d, start: 'top bottom', end: 'bottom bottom', scrub: true } });
  });

  // OVERNIGHT: the line fills from evening to morning.
  all('[data-night-line]').forEach((l) => {
    const tall = matchMedia('(max-width: 899px)').matches;
    gsap.from(l, { [tall ? 'scaleY' : 'scaleX']: 0, ease: 'none', scrollTrigger: { trigger: l.parentElement, start: 'top 78%', end: tall ? 'bottom 60%' : 'bottom 35%', scrub: true } });
  });

  document.fonts.ready.then(() => {
    // FOCUS: used once on the whole site.
    all('[data-focus]').forEach((el) => {
      const s = SplitText.create(el, { type: 'words' });
      gsap.from(s.words, { filter: 'blur(14px)', opacity: 0.18, stagger: 0.5, duration: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 88%', end: 'bottom 48%', scrub: true } });
    });
    // RISE: lines come up 24px from behind an edge, once, then the split is undone.
    all('[data-rise]').forEach((el) => {
      if (!below(el)) return;
      const s = SplitText.create(el, { type: 'lines' });
      gsap.from(s.lines, { y: 24, opacity: 0, clipPath: 'inset(0% 0% 60% 0%)', duration: 0.6, ease: RISE, stagger: 0.07, onComplete: () => s.revert(), scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
    });
    ScrollTrigger.refresh();
  });
});
