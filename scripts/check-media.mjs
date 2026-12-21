// npm run media: lists which slots are filled and which are still empty.
import { readdirSync } from 'node:fs';
import { slots, logos } from '../src/data/slots.ts';
const files = readdirSync('Assets/media').filter((f) => !f.startsWith('.'));
const has = (id) => files.find((f) => /^[-.]/.test(f.slice(id.length)) && f.toLowerCase().startsWith(id.toLowerCase()));
const all = [...Object.entries(slots).map(([id, s]) => [id, s.priority, s.shape, s.label]), ...logos.map(([id, n]) => [id, 'A', 'logo', n])];
let need = 0;
for (const [id, p, shape, label] of all) {
  const f = has(id);
  if (!f && p === 'A') need++;
  console.log(`${f ? 'FILLED' : 'empty '}  ${id.padEnd(8)} ${p}  ${shape.padEnd(5)} ${f ?? label}`);
}
const stray = files.filter((f) => !all.some(([id]) => has(id) === f) && !/\.(srt|vtt|jpe?g|png|webp)$/i.test(f));
if (stray.length) console.log('\nNot matched to any slot (check the name):\n  ' + stray.join('\n  '));
console.log(need ? `\n${need} launch slots (priority A) still empty. Fill or hide them before publishing.` : '\nEvery launch slot is filled.');
