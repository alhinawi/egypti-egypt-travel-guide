import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

// Ratchet for the word-form debt. The unit gate was dead until 2026-12-30, so spelled-out
// unit quantities on audited pages were never checked. Every one of them is listed in
// scripts/number-words-debt.json with its page, key, text and reason. Debt is not
// permission: it never counts as declared, this test refuses any new entry, and the file
// is deleted the day the count reaches zero.
const debt = JSON.parse(fs.readFileSync('scripts/number-words-debt.json', 'utf8'));
const articles = JSON.parse(fs.readFileSync('src/lib/encyclopedia/articles.json', 'utf8'));

test('every debt entry names its page, key, text and reason', () => {
  const bad = debt.entries.filter((e: any) =>
    !e.page || !e.section || !e.item || !e.lang || !e.form || !e.text || !e.why || e.why.length < 30);
  assert.deepEqual(bad, []);
});

test('the debt does not grow', () => {
  assert.ok(debt.entries.length <= debt.max, `debt is ${debt.entries.length}, ceiling is ${debt.max}: a new spelled-out unit quantity must be declared, not deferred`);
});

test('the ceiling matches the file, so it can only fall', () => {
  assert.equal(debt.max, debt.entries.length, 'update max only downwards, and delete the file at zero');
});

test('no audited page carries a spelled-out unit quantity outside the debt', async () => {
  const { auditPage } = await import('../scripts/number-audit.mjs');
  const { loadAllowlist } = await import('../scripts/number-words.mjs');
  const allow = loadAllowlist();
  const problems: string[] = [];
  for (const [id, article] of Object.entries<any>(articles)) {
    if (!article || typeof article !== 'object' || !article.numberAudit) continue;
    problems.push(...auditPage(id, article, allow).problems);
  }
  assert.deepEqual(problems, []);
});

test('every debt entry still describes something real', () => {
  const stale = debt.entries.filter((e: any) => {
    const item = articles[e.page]?.[e.section]?.items?.[e.item - 1];
    if (!item) return true;
    return !(item.text?.[e.lang] || '').includes(e.form);
  });
  assert.deepEqual(stale, []);
});
