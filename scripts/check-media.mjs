// npm run media: lists which slots are filled and which are still empty.
import { existsSync, readdirSync } from 'node:fs';
import { slots, logos } from '../src/data/slots.ts';
import { allVideos } from '../src/data/videos.ts';
const files = readdirSync('Assets/media').filter((f) => !f.startsWith('.'));
const online = (id) => allVideos.find((v) => v.slot === id && v.host === 'mux' && v.id) && 'on Mux';
const has = (id) => files.find((f) => /^[-.]/.test(f.slice(id.length)) && f.toLowerCase().startsWith(id.toLowerCase()));
const all = [...Object.entries(slots).map(([id, s]) => [id, s.priority, s.shape, s.label]), ...logos.filter((l) => l.file).map((l) => [l.id, 'A', 'logo', l.name, `public${l.file}`])];
let need = 0;
for (const [id, p, shape, label, path] of all) {
  const f = path ? existsSync(path) && path : online(id) || has(id);
  if (!f && p === 'A') need++;
  console.log(`${f ? 'FILLED' : 'empty '}  ${id.padEnd(8)} ${p}  ${shape.padEnd(5)} ${f ?? label}`);
}
const stray = files.filter((f) => !all.some(([id]) => has(id) === f) && !/\.(srt|vtt|jpe?g|png|webp)$/i.test(f));
if (stray.length) console.log('\nNot matched to any slot (check the name):\n  ' + stray.join('\n  '));
console.log(need ? `\n${need} launch slots (priority A) still empty. Fill or hide them before publishing.` : '\nEvery launch slot is filled.');

const listed = allVideos.map((v) => v.slot);
const missing = Object.entries(slots).filter(([id, s]) => s.kind !== 'image' && !listed.includes(id)).map(([id]) => id);
const twice = listed.filter((id, i) => listed.indexOf(id) !== i);
console.log(missing.length || twice.length ? `\nsrc/data/videos.ts needs fixing. Missing: ${missing.join(', ') || 'none'}. Listed twice: ${twice.join(', ') || 'none'}.` : `\nAll ${listed.length} video slots are listed once in src/data/videos.ts.`);
