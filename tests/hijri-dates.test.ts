import test from 'node:test'
import assert from 'node:assert/strict'
import {hijriReport, sentences, loadAllowlist} from '../scripts/hijri-dates.mjs'

const art = (en: string, ar: string) => ({history: {items: [{text: {en, ar}}]}})

test('a Hegira year with its Gregorian year beside it passes', () => {
  assert.deepEqual(hijriReport('probe', art('Built in 884 AH, which is 1479.', 'اتبنى سنة 884 هجري، يعني 1479.') as any), [])
})

test('a Hegira year with no Gregorian year in the sentence is reported', () => {
  const rows = hijriReport('probe', art('Built in 884 AH.', 'اتبنى سنة 884 هجري.') as any)
  assert.equal(rows.length, 2)
  assert.equal(rows[0].lang, 'en')
  assert.equal(rows[0].hijri, 884)
  assert.equal(rows[1].lang, 'ar')
})

test('the Gregorian year has to be in the same sentence, not the next one', () => {
  const rows = hijriReport('probe', art('Built in 884 AH. It was opened in 1479.', 'اتبنى سنة 884 هجري. واتفتح سنة 1479.') as any)
  assert.equal(rows.length, 2)
})

test('an Arabic semicolon does not end the sentence, so «564 هجري … 1169» passes', () => {
  const rows = hijriReport('probe', art('In 564 AH the vizier burnt the city; the English page gives 1169.', 'في 564 هجري الوزير حرق المدينة؛ والصفحة الإنجليزية بتدي 1169.') as any)
  assert.deepEqual(rows, [])
})

test('an allowlist entry is a written reason and is printed, not hidden', () => {
  const entries = loadAllowlist()
  assert.ok(entries.length > 0, 'the allowlist must carry at least one written reason')
  for (const e of entries) assert.ok(e.reason && e.reason.length > 40, `entry without a reason: ${e.page} ${e.where}`)
})

test('no Hegira date on the site is left without a Gregorian year or a reason', async () => {
  const fs = await import('node:fs')
  const articles = JSON.parse(fs.readFileSync('src/lib/encyclopedia/articles.json', 'utf8'))
  const allow = new Set(loadAllowlist().map((e: any) => `${e.page}|${e.where}|${e.lang}|${e.hijri}`))
  const open: string[] = []
  for (const [id, article] of Object.entries<any>(articles)) {
    if (!article || typeof article !== 'object' || !article.history) continue
    for (const row of hijriReport(id, article)) {
      if (!allow.has(`${row.page}|${row.where}|${row.lang}|${row.hijri}`)) open.push(`${row.page} ${row.where} [${row.lang}] ${row.hijri}`)
    }
  }
  assert.deepEqual(open, [], `Hegira dates with no Gregorian year: ${open.join('; ')}`)
})
