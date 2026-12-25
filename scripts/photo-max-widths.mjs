// Writes src/lib/photo-max-widths.json: photo bases whose 1400 variant is byte-identical to the 780 one.
// Run after adding photos: node scripts/photo-max-widths.mjs
import { readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const dir = 'public/photos/places';
const byBase = new Map();
for (const f of readdirSync(dir)) {
  if (!f.endsWith('.webp')) continue;
  const m = f.match(/^(.*)-(420|780|1400)\.webp$/);
  if (!m) continue;
  const [, base, w] = m;
  const entry = byBase.get(base) || {};
  entry[w] = statSync(join(dir, f)).size;
  byBase.set(base, entry);
}
const capped = {};
for (const [base, sizes] of [...byBase.entries()].sort()) {
  if (sizes['780'] && sizes['1400'] && sizes['780'] === sizes['1400']) capped[base] = 780;
}
writeFileSync('src/lib/photo-max-widths.json', JSON.stringify(capped, null, 1) + '\n');
console.log('capped bases', Object.keys(capped).length, 'of', byBase.size);
