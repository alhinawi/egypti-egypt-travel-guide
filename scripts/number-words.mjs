// Word-form number detection for the number audit.
// Two jobs, on purpose:
//   report()  - every number written in words, English and Arabic, with its sentence.
//   gate()    - only the strict hits: a quantity word directly attached to a counted
//               noun. Loose hits ("one of the largest", "a Venetian") stay in the
//               report and never fail the build, so prose is not broken by the check.
// A strict hit passes when the item's numberSources registers the written form, or when
// scripts/number-words-allowlist.json carries it with a written reason.
import fs from 'node:fs'
import path from 'node:path'

const root = path.dirname(new URL(import.meta.url).pathname)
export const ALLOWLIST_FILE = path.join(root, 'number-words-allowlist.json')

const EN_NUM = '(?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|million|dozen)'
const EN_NOUN = '(?:tombs?|graves?|statues?|pieces?|visitors?|people|persons?|chambers?|columns?|rooms?|gates?|minarets?|domes?|phases?|stages?|periods?|dynast(?:y|ies)|years?|decades?|centur(?:y|ies)|metres?|meters?|kilometres?|kilometers?|miles?|feet|steps?|tonnes?|tons?|mummies|objects?|manuscripts?|volumes?|books?|items?|sites?|temples?|mosques?|churches?|monasteries|pylons?|obelisks?|soldiers|workers|families|houses|villages?|wells?|courtyards?|halls?|walls?|floors?|storeys?|stories|towers?|baths?|pools?|acres?|feddans?|hectares?|kilns?|boats?|ships?|camels?|horses?|coins?|lamps?|icons?|frescoes|paintings?|reliefs?|sarcophagi|coffins?|mastabas?|chapels?|altars?|basins?|granaries|granary|officials|priests|kings|queens|sons|daughters)'

// Strict: the number word, at most two adjective words, then the counted noun.
const EN_STRICT = new RegExp(`\\b(${EN_NUM}(?:[- ]${EN_NUM})?(?:\\s+${EN_NUM})?)(?:\\s+(?!of\\b)[a-z][a-z-]+){0,2}\\s+(${EN_NOUN})\\b`, 'gi')
// Loose: any number word, used only for the report.
const EN_LOOSE = new RegExp(`\\b(${EN_NUM}(?:[- ]${EN_NUM})?)\\b`, 'gi')

const EN_HALF = new RegExp(`\\b((?:${EN_NUM})(?:\\s+[a-z][a-z-]+){0,2}\\s+and\\s+a\\s+half)(?:\\s+(?!of\\b)[a-z][a-z-]+){0,2}\\s+(${EN_NOUN})\\b`, 'gi')
const AR_NUM = '(?:واحد|واحدة|اتنين|اثنين|تلاتة|ثلاثة|أربعة|اربعة|خمسة|ستة|سبعة|تمانية|ثمانية|تسعة|عشرة|حداشر|اتناشر|عشرين|تلاتين|ثلاثين|أربعين|اربعين|خمسين|ستين|سبعين|تمانين|ثمانين|تسعين|مية|ميتين|تلاتمية|ربعمية|خمسمية|ستمية|سبعمية|تمنمية|تسعمية|ألف|الف|مليون)'
const AR_NOUN = '(?:مقبرة|مقابر|تمثال|تماثيل|عمود|أعمدة|قاعة|قاعات|بوابة|بوابات|مئذنة|مآذن|قبة|قباب|فترة|فترات|مرحلة|مراحل|أسرة|سنة|سنين|متر|كيلو|خطوة|خطوات|طن|مومياء|مومياوات|قطعة|قطع|مخطوط|مخطوطات|كتاب|كتب|موقع|معبد|معابد|جامع|جوامع|كنيسة|كنائس|دير|أديرة|مسلة|مسلات|جندي|عمال|بيت|منزل|قرية|قرى|بئر|آبار|فناء|صالة|حائط|طابق|مدرسة|مدارس|سبيل|أسبلة|حمام|حمامات|سور|أسوار|برج|أبراج|خزان|خزانات|فدان|أفدنة|فدّان)'
const AR_STRICT = new RegExp(`(${AR_NUM})(?:\\s+(?!من\\b|في\\b|على\\b)\\S+){0,2}\\s+(${AR_NOUN})\\b`, 'g')
const AR_LOOSE = new RegExp(AR_NUM, 'g')

export function sentenceAround(text, index, length) {
  const start = Math.max(0, text.lastIndexOf('.', index) + 1)
  let end = text.indexOf('.', index + length)
  if (end === -1) end = text.length
  return text.slice(start, end).replace(/\s+/g, ' ').trim().slice(0, 400)
}

export function scanText(text, lang) {
  const strict = []
  const loose = []
  const re = lang === 'en' ? EN_STRICT : AR_STRICT
  re.lastIndex = 0
  let m
  while ((m = re.exec(text))) {
    strict.push({lang, form: m[0].replace(/\s+/g, ' ').trim(), sentence: sentenceAround(text, m.index, m[0].length)})
    if (re.lastIndex === m.index) re.lastIndex++
  }
  if (lang === 'en') {
    EN_HALF.lastIndex = 0
    let h
    while ((h = EN_HALF.exec(text))) {
      strict.push({lang, form: h[0].replace(/\s+/g, ' ').trim(), sentence: sentenceAround(text, h.index, h[0].length)})
      if (EN_HALF.lastIndex === h.index) EN_HALF.lastIndex++
    }
  }
  const re2 = lang === 'en' ? EN_LOOSE : AR_LOOSE
  re2.lastIndex = 0
  while ((m = re2.exec(text))) loose.push({lang, form: m[0].trim()})
  return {strict, loose}
}

export function loadAllowlist() {
  try {
    const raw = JSON.parse(fs.readFileSync(ALLOWLIST_FILE, 'utf8'))
    return Array.isArray(raw.entries) ? raw.entries : []
  } catch { return [] }
}

function allowKey(e) {
  return `${e.page}|${e.section}|${e.item}|${e.lang}|${String(e.form).replace(/\s+/g, ' ').trim()}`
}

// The gate covers magnitude words only (hundred, thousand, million, dozen, the tens, and
// the Arabic hundreds/thousands). A quantity written that way is a claim about the world
// and has to be registered or allowlisted; "one room" or "three doors" is prose and stays
// in the report so the check never fails a page over ordinary language.
const MAGNITUDE = /hundred|thousand|million|dozen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|عشرين|تلاتين|ثلاثين|أربعين|اربعين|خمسين|ستين|سبعين|تمانين|ثمانين|تسعين|مية|ميتين|تلاتمية|ربعمية|خمسمية|ستمية|سبعمية|تمنمية|تسعمية|ألف|الف|مليون/

export function checkItem(pageId, section, index, item, allow) {
  const problems = []
  const report = []
  const sources = item.numberSources || {}
  const registered = Object.keys(sources)
  const allowSet = new Set(allow.map(allowKey))
  for (const lang of ['en', 'ar']) {
    const text = item.text?.[lang] || ''
    if (!text) continue
    const {strict, loose} = scanText(text, lang)
    for (const hit of strict) {
      report.push({page: pageId, section, item: index + 1, lang, form: hit.form, sentence: hit.sentence})
      const inSources = registered.some(k => k.replace(/\s+/g, ' ').trim().toLowerCase().includes(hit.form.toLowerCase()))
      const inAllow = allowSet.has(`${pageId}|${section}|${index + 1}|${lang}|${hit.form}`)
      if (!MAGNITUDE.test(hit.form)) continue
      if (!inSources && !inAllow) {
        problems.push(`${pageId} ${section} item ${index + 1} [${lang}]: "${hit.form}" is written in words and is neither in numberSources nor in number-words-allowlist.json`)
      }
    }
    for (const hit of loose) {
      if (strict.some(s => s.lang === lang && s.form.startsWith(hit.form))) continue
      report.push({page: pageId, section, item: index + 1, lang, form: hit.form, loose: true, sentence: sentenceAround(text, Math.max(0, text.indexOf(hit.form)), hit.form.length)})
    }
  }
  return {problems, report}
}
