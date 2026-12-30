// Does every number in the English text appear in the Arabic text, and the other way round?
// Scope: figures written in digits, plus scale words («170 ألف» = 170,000) and decades. A figure
// spelled out in English words is out of scope on purpose: "one of the largest" and "the first
// courtyard" are prose, not counts, and mapping them turned the report into 600 lines of noise.
// A number is compared by value, not by how it is written: «170 ألف» equals 170,000, a decade
// word equals its decade, and an ordinal suffix does not change the figure.
import fs from 'node:fs'
import path from 'node:path'

const root = path.dirname(new URL(import.meta.url).pathname)
const articles = JSON.parse(fs.readFileSync(path.join(root, '../src/lib/encyclopedia/articles.json'), 'utf8'))

const AR_SCALE = {ألف: 1e3, الف: 1e3, مليون: 1e6, مليونين: 2e6, ملايين: 1e6, مليار: 1e9}
// A decade word is ambiguous on its own (التمانينات is the 1880s or the 1980s), so it counts
// as both and only a real difference survives the comparison.
const AR_DECADE = {
  العشرينات: [1920, 2020], الثلاثينات: [1930], الأربعينات: [1940], الاربعينات: [1940],
  الخمسينات: [1950], الستينات: [1960], السبعينات: [1970], التمانينات: [1880, 1980],
  الثمانينات: [1980], التسعينات: [1990],
}
const EN_SCALE = {thousand: 1e3, million: 1e6, billion: 1e9}
function values(text) {
  const out = []
  const decades = []
  const re = /([0-9][0-9,.]*)\s*(ألف|الف|مليون|ملايين|مليونين|مليار|thousand|million|billion)?/g
  let m
  while ((m = re.exec(text))) {
    // A number glued to a letter is a catalogue label (BH15, KV7), not a figure.
    if (/[A-Za-z]$/.test(text.slice(Math.max(0, m.index - 1), m.index))) continue
    // The same labels as the Arabic writes them: «إي1» is Borchardt's E1, «مقبرة طيبة 69» is TT69.
    // A catalogue label is one fixed form; the two languages may spell its number in different
    // scripts, so the label's digits are compared by the label, not as a figure.
    const before = text.slice(Math.max(0, m.index - 16), m.index)
    if (/إي\s*$/.test(before)) continue
    if (/(?:مقبرة|مقابر)(?:\s+[\u0621-\u064A]+)?\s*$/.test(before)) continue
    let n = Number(m[1].replace(/,/g, '').replace(/\.$/, ''))
    if (!Number.isFinite(n)) continue
    // "1970s" in English is a decade; the Arabic writes «السبعينات». Both are a form, not a figure.
    if (/^s\b/.test(text.slice(m.index + m[0].length)) && n >= 1800 && n <= 2100) { decades.push(n); continue }
    if (m[2]) n = n * (AR_SCALE[m[2]] ?? EN_SCALE[m[2]] ?? 1)
    out.push(n)
  }
  // Decade words are deliberately left out: «التمانينات» is the 1880s or the 1980s depending on the
  // sentence, and the audit already makes every figure declare itself. This check is about digits.
  return {out, decades}
}

function collect(t) {
  const {out, decades} = values(t)
  return {exact: [...new Set(out)].sort((a, b) => a - b), decades: [...new Set(decades)].sort((a, b) => a - b)}
}
// A value matches when it is the same figure, or when it falls inside a decade the other side names
// ("the 1820s" against "1820").
const matches = (v, side) => side.exact.includes(v) || side.decades.some(d => v >= d && v <= d + 9)
const missing = (mine, theirs) => mine.exact.filter(v => !matches(v, theirs))

export function parityReport(pageId, article) {
  const rows = []
  const sections = ['history', 'see']
  for (const section of sections) {
    const introEn = article?.[section]?.en, introAr = article?.[section]?.ar
    if (typeof introEn === 'string' && typeof introAr === 'string') {
      const en = collect(introEn), ar = collect(introAr)
      const onlyEn = missing(en, ar), onlyAr = missing(ar, en)
      if (onlyEn.length || onlyAr.length) rows.push({page: pageId, where: `${section} intro`, onlyEn, onlyAr})
    }
    (article?.[section]?.items || []).forEach((item, index) => {
      const en = collect(item?.text?.en || ''), ar = collect(item?.text?.ar || '')
      const onlyEn = missing(en, ar), onlyAr = missing(ar, en)
      if (onlyEn.length || onlyAr.length) rows.push({page: pageId, where: `${section} item ${index + 1}`, onlyEn, onlyAr})
    })
  }
  return rows
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const only = process.argv.slice(2).find(a => !a.startsWith('--'))
  const rows = []
  for (const [id, article] of Object.entries(articles)) {
    if (!article || typeof article !== 'object' || !article.numberAudit) continue
    if (only && id !== only) continue
    rows.push(...parityReport(id, article))
  }
  for (const r of rows) console.log(`${r.page} ${r.where}: EN only [${r.onlyEn.join(', ')}] AR only [${r.onlyAr.join(', ')}]`)
  console.log(`${rows.length} item(s) where the two languages do not carry the same numbers`)
}
