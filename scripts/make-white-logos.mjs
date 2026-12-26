// npm run logos: makes the pure white logos for the bar under the homepage hero.
// Reads "Assets/Show Logos" and never changes it. Writes to public/logos/marquee-white.
// Only transparency is kept from the original: every visible pixel becomes #ffffff.
import { mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
const sharp = createRequire(import.meta.url)('sharp');

const from = 'Assets/Show Logos', to = 'public/logos/marquee-white', HEIGHT = 200;
const logos = {
  'LOGO-01': 'social-currency', 'LOGO-02': 'take-your-time', 'LOGO-03': 'social-commerce-network',
  'LOGO-04': 'brydge-club', 'LOGO-05': 'good-job', 'LOGO-07': 'just-for-today',
};
mkdirSync(to, { recursive: true });

for (const [id, name] of Object.entries(logos)) {
  const src = sharp(`${from}/${id}.png`, { limitInputPixels: false }).ensureAlpha();
  const { data, info } = await src.extractChannel('alpha').raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  // Refuse a logo with a solid background: it would come out as a white block.
  if ([0, w - 1, (h - 1) * w, h * w - 1].every((k) => data[k] > 200)) throw new Error(`${id} has a solid background. Remove it first.`);
  let l = w, r = 0, t = h, b = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (data[y * w + x] > 12) { if (x < l) l = x; if (x > r) r = x; if (y < t) t = y; if (y > b) b = y; }
  const box = { left: l, top: t, width: r - l + 1, height: b - t + 1 };
  const alpha = await sharp(data, { raw: { width: w, height: h, channels: 1 }, limitInputPixels: false })
    .extract(box).resize({ height: HEIGHT, kernel: 'lanczos3' }).extractChannel(0).raw().toBuffer({ resolveWithObject: true });
  const { width: W, height: H } = alpha.info;
  await sharp({ create: { width: W, height: H, channels: 3, background: '#ffffff' } })
    .joinChannel(alpha.data, { raw: { width: W, height: H, channels: 1 } }).png({ compressionLevel: 9 }).toFile(`${to}/${name}.png`);
  let ink = 0, my = 0;
  for (let k = 0; k < alpha.data.length; k++) { ink += alpha.data[k]; my += alpha.data[k] * Math.floor(k / W); }
  console.log(name.padEnd(26), `${W}x${H}`, 'ink', (ink / 255 / W / H).toFixed(2), 'centre of weight', (my / ink / H).toFixed(3));
}
