// A Hegira date on the page has to carry its Gregorian year beside it, the same way «882 هجري، يعني 1477»
// does: a reader on the Arabic page should not have to convert in his head, and the two languages should
// not disagree about which calendar a date is in. The gate is per sentence: a Hegira year and a Gregorian
// year in the same sentence satisfy it, and anything else needs a written reason in the allowlist.
import fs from 'node:fs'
import path from 'node:path'

const root = path.dirname(new URL(import.meta.url).pathname)
const articles = JSON.parse(fs.readFileSync(path.join(root, '../src/lib/encyclopedia/articles.json'), 'utf8'))
const allowPath = path.join(root, 'hijri-dates-allowlist.json')

export const HIJRI = /(\d{2,4})\s*(?:هـ|هجري|هجرية|AH|of the Hijra)/g
// A Gregorian year, three or four digits: 879, 1153, 1479. Four-digit years are unambiguous; three-digit
// ones only count inside a sentence that already has a Hegira date, which is what this gate looks at.
export const GREGORIAN = /(?<![\d.,])([6-9]\d{2}|1\d{3}|20\d{2})(?!\d)/

export function sentences(text) {
  const out = []
  let pos = 0
  for (const m of text.matchAll(/[.!?؟\n]/g)) {
    out.push(text.slice(pos, m.index + 1))
    pos = m.index + 1
  }
  out.push(text.slice(pos))
  return out
}

export function hijriReport(pageId, article) {
  const rows = []
  for (const section of ['history', 'see']) {
    const sec = article?.[section]
    if (!sec || typeof sec !== 'object') continue
    const blocks = []
    if (typeof sec.en === 'string' && typeof sec.ar === 'string') blocks.push({where: `${section} intro`, en: sec.en, ar: sec.ar})
    ;(sec.items || []).forEach((item, i) => {
      const t = item?.text || {}
      if (typeof t.en === 'string' && typeof t.ar === 'string') blocks.push({where: `${section} item ${i + 1}`, en: t.en, ar: t.ar})
    })
    for (const block of blocks) {
      for (const lang of ['en', 'ar']) {
        for (const sentence of sentences(block[lang])) {
          const years = [...sentence.matchAll(HIJRI)].map(m => Number(m[1]))
          if (!years.length) continue
          // The Hegira year is itself a three- or four-digit number, so it cannot count as its own
          // Gregorian counterpart: the sentence needs a year that is not one of its Hegira years.
          const gregorian = [...sentence.matchAll(new RegExp(GREGORIAN, 'g'))].map(m => Number(m[1])).filter(y => !years.includes(y))
          if (gregorian.length) continue
          rows.push({page: pageId, where: block.where, lang, hijri: years[0], sentence: sentence.trim().slice(0, 180)})
        }
      }
    }
  }
  return rows
}

export function loadAllowlist() {
  return JSON.parse(fs.readFileSync(allowPath, 'utf8')).entries
}

const key = e => `${e.page}|${e.where}|${e.lang}|${e.hijri}`

if (import.meta.url === `file://${process.argv[1]}`) {
  const only = process.argv.slice(2).find(a => !a.startsWith('--'))
  const allow = new Set(loadAllowlist().map(key))
  let pages = 0
  const open = []
  const allowed = []
  for (const [id, article] of Object.entries(articles)) {
    if (!article || typeof article !== 'object' || !article.history) continue
    if (only && id !== only) continue
    const rows = hijriReport(id, article)
    if (!rows.length) continue
    pages++
    for (const row of rows) (allow.has(key(row)) ? allowed : open).push(row)
  }
  console.log(`${pages} page(s) carry a Hegira date: ${allowed.length} sentence(s) with a written reason, ${open.length} without a Gregorian year and without a reason`)
  for (const row of allowed) console.log(`  allowed: ${row.page} ${row.where} [${row.lang}] ${row.hijri} AH — ${row.sentence}`)
  for (const row of open) console.log(`  FAIL: ${row.page} ${row.where} [${row.lang}] ${row.hijri} AH — ${row.sentence}`)
  if (open.length) process.exitCode = 1
}
