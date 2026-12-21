// Draws the phone icon and the link-sharing image from the S mark.
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
const mark = readFileSync('Assets/scufd-mark.svg', 'utf8');
const b = await chromium.launch(); const p = await b.newPage();
const shot = async (w, h, mw, path) => {
  await p.setViewportSize({ width: w, height: h });
  await p.setContent(`<body style="margin:0;height:100vh;display:grid;place-items:center;background:#0A0A0C;color:#fff"><div style="width:${mw}px">${mark}</div>`);
  await p.screenshot({ path });
};
await shot(180, 180, 118, 'public/apple-touch-icon.png');
await shot(1200, 630, 420, 'public/og.png');
await b.close();
