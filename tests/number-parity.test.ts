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

// A catalogue label is not a figure: both languages may write the tomb's number, and the label
// itself is one fixed form (TT69, QH36), so the digits are compared by the label, not as a count.
test('a tomb label is not a figure', () => {
  const art = {history: {items: [
    {text: {en: 'It lies in TT69, cut into the cliff.', ar: 'موجودة في مقبرة طيبة 69، محفورة في الجرف.'}},
    {text: {en: 'The chapel in QH36 is painted.', ar: 'الشابيل في المقبرة رقم 36 مرسوم.'}},
    {text: {en: 'Borchardt labelled them E1, E2 and E3.', ar: 'سمّاها بورشارت إي1 وإي2 وإي3.'}},
  ]}};
  assert.deepEqual(parityReport('probe', art as any), []);
});

test('a count next to a tomb word is still a figure', () => {
  const art = {history: {items: [
    {text: {en: 'The cemetery holds 39 rock-cut tombs.', ar: 'الجبانة فيها 39 مقبرة محفورة في الصخر.'}},
    {text: {en: 'It holds 39 rock-cut tombs.', ar: 'فيها مقابر محفورة في الصخر.'}},
  ]}};
  const rows = parityReport('probe', art as any);
  assert.equal(rows.length, 1);
  assert.deepEqual(rows[0].onlyEn, [39]);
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
  // The measured number is stored, not guessed: scripts/number-parity-baseline.json carries the
  // count taken on main on 2026-12-30 and it may only fall. Lower it the moment the count drops.
  const baseline = JSON.parse(fs.readFileSync('scripts/number-parity-baseline.json', 'utf8'));
  assert.ok(count <= baseline.max, `parity went up to ${count}, measured ${baseline.max} on ${baseline.measured}: fix it or record why before raising the number`);
  if (count < baseline.max) console.log(`number-parity: ${baseline.max - count} item(s) fixed — lower scripts/number-parity-baseline.json to ${count}`);
});
