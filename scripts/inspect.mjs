// npm run inspect [outDir]: screenshots every page at 1440 and 390 and reports layout problems.
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
const out = process.argv[2] ?? '.inspect';
const base = process.env.URL ?? 'http://localhost:4321';
const only = process.env.PAGES?.split(',');
mkdirSync(out, { recursive: true });
const pages = ['/', '/podcasts', '/live-shows', '/work', '/work/social-currency', '/work/nickolas-natali', '/about', '/book', '/404'];
const b = await chromium.launch();
// All four screen sizes run side by side, each in its own browser context.
await Promise.all([['desktop', 1440, 900], ['mobile', 390, 844], ['tablet', 820, 1180], ['small', 360, 640]].map(async ([name, width, height]) => {
  const ctx = await b.newContext({ viewport: { width, height }, isMobile: width < 900, hasTouch: width < 900 });
  await ctx.addInitScript(() => sessionStorage.setItem('scufd-intro', '1'));
  for (const p of pages) {
    if (only && !only.includes(p)) continue;
    const page = await ctx.newPage();
    const errs = [];
    page.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
    page.on('pageerror', (e) => errs.push(e.message));
    await page.goto(base + p, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    const h = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < h; y += height * 0.5) { await page.evaluate((y) => scrollTo(0, y), y); await page.waitForTimeout(110); }
    await page.waitForTimeout(900);
    const issues = await page.evaluate(() => {
      const r = [], W = document.documentElement.clientWidth;
      if (document.documentElement.scrollWidth > W) r.push('page scrolls sideways');
      document.querySelectorAll('h1,h2,h3,p,li,a,button,blockquote,b,span').forEach((e) => {
        const c = e.getBoundingClientRect();
        if (!c.width || e.closest('[data-track],.strip,.tiles,.skip,dialog')) return;
        if (c.right > W + 1 || c.left < -1) r.push(`off screen: ${e.tagName} "${e.textContent.trim().slice(0, 40)}"`);
        if (e.matches('a.btn,button,summary') && c.height < 44) r.push(`small target ${Math.round(c.height)}px: ${e.textContent.trim() || e.ariaLabel}`);
      });
      document.querySelectorAll('.slot:not(.slot-fill)').forEach((s) => {
        const want = eval(s.dataset.shape.replace(':', '/')), got = s.offsetWidth / s.offsetHeight;
        if (s.offsetWidth && Math.abs(want - got) / want > 0.02) r.push(`slot ${s.dataset.slot} is ${got.toFixed(2)}, wants ${want.toFixed(2)}`);
      });
      return r;
    });
    await page.evaluate(() => scrollTo(0, 0));
    await page.waitForTimeout(350);
    const f = `${out}/${name}${p === '/' ? '-home' : p.replaceAll('/', '-')}`;
    await page.screenshot({ path: f + '-top.png' });
    if (name === 'desktop' || name === 'mobile') await page.screenshot({ path: f + '.png', fullPage: true });
    console.log(`${name.padEnd(8)}${p.padEnd(24)}${[...issues, ...errs].join(' | ') || 'ok'}`);
    await page.close();
  }
  await ctx.close();
}));
await b.close();
