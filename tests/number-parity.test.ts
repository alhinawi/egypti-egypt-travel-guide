import test from 'node:test';
import assert from 'node:assert/strict';
import { parityReport } from '../scripts/number-parity.mjs';

test('a number that only one language carries is reported', () => {
  const art = {history: {items: [{text: {en: 'The wall is 12 metres long.', ar: 'الحيطة طولها 12 متر.'}}, {text: {en: 'It was dug in 1905.', ar: 'اتحفر سنة 1905.'}}]}};
  assert.deepEqual(parityReport('probe', art as any), []);
  const broken = {history: {items: [{text: {en: 'The wall is 12 metres long.', ar: 'الحيطة طويلة.'}}]}};
  const rows = parityReport('probe', broken as any);
  assert.equal(rows.length, 1);
  assert.deepEqual(rows[0].onlyEn, [12]);
});

test('a decade and a year in the same decade are the same figure', () => {
  const art = {history: {items: [{text: {en: 'It was cleared in the 1820s.', ar: 'اتنضف سنة 1820.'}}]}};
  assert.deepEqual(parityReport('probe', art as any), []);
});

test('a scale word is a value, not a form', () => {
  const art = {history: {items: [{text: {en: 'The collection holds 2.3 million objects.', ar: 'المجموعة فيها 2.3 مليون قطعة.'}}]}};
  assert.deepEqual(parityReport('probe', art as any), []);
});

// Ratchet: the report prints its count on every run and may only fall. It becomes a gate at zero.
test('the parity report does not grow', async () => {
  const fs = await import('node:fs');
  const { parityReport } = await import('../scripts/number-parity.mjs');
  const articles = JSON.parse(fs.readFileSync('src/lib/encyclopedia/articles.json', 'utf8'));
  let count = 0;
  for (const [id, article] of Object.entries<any>(articles)) {
    if (!article || typeof article !== 'object' || !article.numberAudit) continue;
    count += parityReport(id, article).length;
  }
  console.log(`number-parity: ${count} item(s) where the two languages do not carry the same numbers`);
  // Ceiling measured on main on 2026-12-30, after mosque-of-ibn-tulun, dahshur, bahariya and
  // valley-kings landed and dendera was fixed. It may only fall; raising it needs a reason here.
  assert.ok(count <= 20, `parity went up to ${count} (ceiling 20, measured on main 2026-12-30): fix it or record why before raising the ceiling`);
});
