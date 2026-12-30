import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

// Section intros were outside the audit until 2026-12-30, so their figures were never checked. They
// are listed here with their page, section and number, and the audit fails on anything new. The file
// is deleted when it reaches zero.
const debt = JSON.parse(fs.readFileSync('scripts/number-intro-debt.json', 'utf8'));
const articles = JSON.parse(fs.readFileSync('src/lib/encyclopedia/articles.json', 'utf8'));

test('every intro debt entry names its page, section, number and reason', () => {
  const bad = debt.entries.filter((e: any) => !e.page || !e.section || !e.number || !e.why || e.why.length < 30);
  assert.deepEqual(bad, []);
});

test('the intro debt does not grow', () => {
  assert.ok(debt.entries.length <= debt.max, `intro debt is ${debt.entries.length}, ceiling ${debt.max}: a new intro figure must be sourced, not deferred`);
});

test('the ceiling matches the file, so it can only fall', () => {
  assert.equal(debt.max, debt.entries.length, 'update max only downwards, and delete the file at zero');
});

test('the audit is clean with the intro debt in place', async () => {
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

test('every intro debt entry still describes a real figure', () => {
  const stale = debt.entries.filter((e: any) => {
    const text = (articles[e.page]?.[e.section]?.['en'] || '') + (articles[e.page]?.[e.section]?.['ar'] || '');
    return !text.includes(e.number);
  });
  assert.deepEqual(stale, []);
});
