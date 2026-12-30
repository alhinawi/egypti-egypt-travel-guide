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
export const DEBT_FILE = path.join(root, 'number-words-debt.json')

const EN_NUM = '(?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|million|dozen)'
const EN_NOUN = '(?:tombs?|graves?|statues?|pieces?|visitors?|people|persons?|chambers?|columns?|rooms?|gates?|minarets?|domes?|phases?|stages?|periods?|dynast(?:y|ies)|years?|decades?|centur(?:y|ies)|metres?|meters?|kilometres?|kilometers?|miles?|feet|steps?|tonnes?|tons?|mummies|objects?|manuscripts?|volumes?|books?|items?|sites?|temples?|mosques?|churches?|monasteries|pylons?|obelisks?|soldiers|workers|families|houses|villages?|wells?|courtyards?|halls?|walls?|floors?|storeys?|stories|towers?|baths?|pools?|acres?|feddans?|hectares?|pounds?|dinars?|dollars?|euros?|kilns?|boats?|ships?|camels?|horses?|coins?|lamps?|icons?|frescoes|paintings?|reliefs?|sarcophagi|coffins?|mastabas?|chapels?|altars?|basins?|granaries|granary|officials|priests|kings|queens|sons|daughters)'

// Strict: the number word, at most two adjective words, then the counted noun.
const EN_STRICT = new RegExp(`\\b(${EN_NUM}(?:[- ]${EN_NUM})?(?:\\s+${EN_NUM})?)(?:\\s+(?!of\\b)[a-z][a-z-]+){0,2}\\s+(${EN_NOUN})\\b`, 'gi')
// Loose: any number word, used only for the report.
const EN_LOOSE = new RegExp(`\\b(${EN_NUM}(?:[- ]${EN_NUM})?)\\b`, 'gi')

const EN_FRACTION = '(?:half|a quarter|a third|two-thirds|three-quarters|three-quarters|a fifth|a sixth|one-third|one-quarter|one-half)'
const EN_FRAC_NOUN = new RegExp(`\\b(${EN_FRACTION}\\s+(?:of\\s+)?(?:the\\s+|a\\s+|an\\s+)?(${EN_NOUN}))\\b`, 'gi')
const EN_NOUN_HALF = new RegExp(`\\b((?:${EN_NUM})(?:[- ]${EN_NUM})?\\s+(?:${EN_NOUN})\\s+and\\s+a\\s+half)\\b`, 'gi')
const EN_HALF = new RegExp(`\\b((?:${EN_NUM})(?:\\s+[a-z][a-z-]+){0,2}\\s+and\\s+a\\s+half)(?:\\s+(?!of\\b)[a-z][a-z-]+){0,2}\\s+(${EN_NOUN})\\b`, 'gi')
const AR_NUM = '(?:واحد|واحدة|اتنين|اثنين|تنين|تلاتة|ثلاثة|تلات|أربعة|اربعة|أربع|اربع|خمسة|خمس|ستة|ست|سبعة|سبع|تمانية|ثمانية|تمن|تسعة|تسع|عشرة|عشر|حداشر|اتناشر|عشرين|تلاتين|ثلاثين|أربعين|اربعين|خمسين|ستين|سبعين|تمانين|ثمانين|تسعين|مية|ميتين|تلاتمية|ربعمية|خمسمية|ستمية|سبعمية|تمنمية|تسعمية|ألف|الف|مليون|مليونين|مليونان|مليار)'
const AR_NOUN = '(?:مقبرة|مقابر|تمثال|تماثيل|عمود|أعمدة|قاعة|قاعات|بوابة|بوابات|مئذنة|مآذن|قبة|قباب|فترة|فترات|مرحلة|مراحل|أسرة|سنة|سنين|متر|كيلو|خطوة|خطوات|طن|مومياء|مومياوات|قطعة|قطع|مخطوط|مخطوطات|كتاب|كتب|موقع|معبد|معابد|جامع|جوامع|كنيسة|كنائس|دير|أديرة|مسلة|مسلات|جندي|عمال|بيت|منزل|قرية|قرى|بئر|آبار|فناء|صالة|حائط|طابق|مدرسة|مدارس|سبيل|أسبلة|حمام|حمامات|سور|أسوار|برج|أبراج|خزان|خزانات|فدان|أفدنة|فدّان|مدخل|مداخل|شباك|شبابيك|إيوان|إيوانات|أبواب|باب|سنوات|عام|أعوام|أمتار|كيلومتر|كيلومترات|ميل|أميال|قدم|أطنان|كيلوجرام|كيلو|جرام|لتر|هكتار|فدان|أفدنة|جنيه|جنيهات|دينار|دولار|يورو|درجة|درجات|متر|أمتار|طابق|طوابق|أدوار|دور|نافذة|نوافذ|لوحة|لوحات|زخرفة|زخارف|مقصورة|مقاصير|محراب|محاريب|منبر|منابر|صحن|أصحن|أروقة|رواق|بئر|حوض|أحواض|صومعة|صوامع|قصر|قصور|متحف|متاحف|ميدان|شارع|غرفة|غرف|مكتبة|سور|خندق|ممر|سلم|مقعد|تمثال|نصب|لوح|ألواح|جومات|مساجد|معابد|أهرامات|هريمات|مقاصير|أضرحة|مقامات|خلوات|أسواق|شوارع|حارات|دروب|حيطان|أسقف|أرضيات|أحجار|بلوكات|توابيت|شقف|عملات|برديات|نقوش|فصول|أسطر|كلمات|حروف|قرون|قرن|صفحات|مساحات|أفنية|صحون|آبار|خزانات|أحواض|أدوار|طوابق|نوافذ|شبابيك|مداخل|مخارج|بوابات|أبراج|أسوار|قباب|مآذن|أعمدة|تماثيل|لوحات|منابر|محاريب|أروقة|رواق|قاعات|صالات|غرف|ممرات|سلالم|مقاعد|متاحف|قصور|مكتبات|مستشفيات|مصانع|مدارس|جامعات|محطات|جسور|كوبري|طرق|مواني|مراسي|سفن|مراكب|قوارب|جمال|خيول|عربات|قطر|قطارات|طيارات|عجل|دراجات)'
// The units the gate covers: length, area, weight, money, angle. A strict hit only fails
// the build when the counted noun is one of these; a counted thing (gates, minarets, years
// of age) stays in the report and is settled by the page review.
const UNIT_EN = '(?:millimetres?|millimeters?|centimetres?|centimeters?|metres?|meters?|kilometres?|kilometers?|miles?|feet|foot|tonnes?|tons?|hectares?|feddans?|acres?|pounds?|dinars?|dollars?|euros?|degrees?)'
const UNIT_AR = '(?:ملليمتر|مليمتر|ملليمترات|سنتيمتر|متر|مترين|أمتار|امتار|كيلومتر|كيلومترين|كيلومترات|كيلو|ميل|ميلين|أميال|اميال|قدم|طن|طنين|أطنان|اطنان|فدان|فدّان|فدنين|أفدنة|افدنة|هكتار|هكتارين|هكتارات|جنيه|جنيهين|جنيهات|دينار|دينارين|دنانير|دولار|دولارين|دولارات|يورو|درجة|درجتين|درجات|جرام|لتر|لترات)'
const UNIT_NOUN = new RegExp(`(?:${UNIT_EN}|${UNIT_AR})(?![\\p{L}\\p{M}])`, 'iu')
// Vague quantities: not a figure, so they are reported and never gated — except when the
// vagueness is attached to money or to a magnitude in the millions, where "a few" is doing
// the work of a claim. A vague thousand is not a claim («a few thousand visitors»), so thousand and
// ألف are deliberately outside the money-or-big list; «عدد» and «كذا» are left out on purpose: they are ordinary words
// ("a number of buildings"), not quantities.
const EN_VAGUE = '(?:a few|a handful of|several|a couple of)'
const AR_VAGUE = '(?:كام|شوية|بضع|بضعة)'
const MONEY_OR_BIG = '(?:pounds?|dinars?|dollars?|euros?|جنيه|جنيهات|دينار|دنانير|دولار|يورو|million|billion|trillion|مليون|مليار)'
const EN_VAGUE_UNIT = new RegExp(`\\b(${EN_VAGUE}(?:\\s+[a-z][a-z-]+){0,2}\\s+(${UNIT_EN}))\\b`, 'gi')
const EN_UNIT_VAGUE = new RegExp(`\\b((${UNIT_EN})\\s*,\\s*${EN_VAGUE})\\b`, 'gi')
const AR_VAGUE_UNIT = new RegExp(`(?<![\\p{L}\\p{M}])(${AR_VAGUE}(?:\\s+[\\u0600-\\u06FF]+){0,2}\\s+(${UNIT_AR}))(?![\\p{L}\\p{M}])`, 'gu')
const VAGUE_BIG = new RegExp(MONEY_OR_BIG, 'iu')
const EN_VAGUE_MONEY = new RegExp(`\\b(${EN_VAGUE}(?:\\s+[a-z][a-z-]+){0,2}\\s+${MONEY_OR_BIG})\\b`, 'gi')
const AR_VAGUE_MONEY = new RegExp(`(?<![\\p{L}\\p{M}])(${AR_VAGUE}(?:\\s+[\\u0600-\\u06FF]+){0,2}\\s+${MONEY_OR_BIG})(?![\\p{L}\\p{M}])`, 'gu')
const AR_FRAC = '(?:نص|نصف|ربع|تلت|تلات\\s+اربع)'
const AR_STRICT = new RegExp(`(?<![\\p{L}\\p{M}])(و?(?:ال)?${AR_NUM}(?:\\s+و?${AR_NUM})?(?:\\s+${AR_FRAC})?)(?:\\s+(?!من\\s|في\\s|على\\s)(?!و${AR_NUM}(?![\\p{L}\\p{M}]))\\S+){0,2}\\s+(${AR_NOUN})(?![\\p{L}\\p{M}])`, 'gu')
const AR_FRAC_NOUN = new RegExp(`(?<![\\p{L}\\p{M}])(${AR_FRAC}\\s+(?:ال)?${AR_NOUN})(?![\\p{L}\\p{M}])`, 'gu')
const AR_NOUN_HALF = new RegExp(`(?<![\\p{L}\\p{M}])(${AR_NOUN}\\s+ونص)(?![\\p{L}\\p{M}])`, 'gu')
const AR_NUM_HALF = new RegExp(`(?<![\\p{L}\\p{M}])(${AR_NUM}\\s+ونص(?:\\s+${AR_NOUN})?)(?![\\p{L}\\p{M}])`, 'gu')
const AR_NOUN_NUM = new RegExp(`(?<![\\p{L}\\p{M}])(${AR_NOUN}\\s+(?:ال)?${AR_NUM})(?![\\p{L}\\p{M}])`, 'gu')
const AR_COMPOUND = new RegExp('(?<![\\p{L}\\p{M}])((?:ال)?(?:حداشر|اتناشر|تلاتاشر|أربعتاشر|اربعتاشر|خمستاشر|ستاشر|سبعتاشر|تمنتاشر|تسعتاشر)(?![\\p{L}\\p{M}]))', 'gu')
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
  const spans = []
  const covered = (a, b) => spans.some(([x, y]) => a < y && x < b)
  const vagueRe = lang === 'en' ? [EN_VAGUE_UNIT, EN_UNIT_VAGUE, EN_VAGUE_MONEY] : [AR_VAGUE_UNIT, AR_VAGUE_MONEY]
  for (const rx of vagueRe) {
    rx.lastIndex = 0
    let v
    while ((v = rx.exec(text))) {
      if (covered(v.index, v.index + v[0].length)) continue
      strict.push({lang, form: v[0].replace(/\s+/g, ' ').trim(), vague: true, sentence: sentenceAround(text, v.index, v[0].length)})
      spans.push([v.index, v.index + v[0].length])
    }
  }
  const re = lang === 'en' ? EN_STRICT : AR_STRICT
  re.lastIndex = 0
  let m
  while ((m = re.exec(text))) {
    const form = m[0].replace(/\s+/g, ' ').trim().replace(lang === 'ar' ? /^و(?=[\u0600-\u06FF])/u : /$^/, '')
    strict.push({lang, form, sentence: sentenceAround(text, m.index, m[0].length)})
    spans.push([m.index, m.index + m[0].length])
    if (re.lastIndex === m.index) re.lastIndex++
  }
  const extra = lang === 'en' ? [EN_FRAC_NOUN, EN_NOUN_HALF, EN_HALF] : [AR_FRAC_NOUN, AR_NOUN_HALF, AR_NUM_HALF, AR_NOUN_NUM, AR_COMPOUND]
  for (const rx of extra) {
    rx.lastIndex = 0
    let e
    while ((e = rx.exec(text))) {
      const form = e[0].replace(/\s+/g, ' ').trim()
      if (!covered(e.index, e.index + e[0].length) && !strict.some(x => x.form === form)) {
        strict.push({lang, form, sentence: sentenceAround(text, e.index, e[0].length)})
        spans.push([e.index, e.index + e[0].length])
      }
      if (rx.lastIndex === e.index) rx.lastIndex++
    }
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
  while ((m = re2.exec(text))) {
    if (covered(m.index, m.index + m[0].length)) continue
    loose.push({lang, form: m[0].trim()})
  }
  return {strict, loose}
}

// Debt, not permission: spelled-out unit quantities the dead gate let through before
// 2026-12-30, each one waiting for its own page audit. A debt entry never counts as
// declared, and the ratchet test refuses any new entry.
export function loadDebt() {
  try {
    const raw = JSON.parse(fs.readFileSync(DEBT_FILE, 'utf8'))
    return Array.isArray(raw.entries) ? raw.entries : []
  } catch { return [] }
}

function debtKey(e) {
  return `${e.page}|${e.section}|${e.item}|${e.lang}|${String(e.form).replace(/\s+/g, ' ').trim()}`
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
  const debtSet = new Set(loadDebt().map(debtKey))
  let debt = 0
  for (const lang of ['en', 'ar']) {
    const text = item.text?.[lang] || ''
    if (!text) continue
    const {strict, loose} = scanText(text, lang)
    // The vague scan runs first: when a phrase is vague, the figure inside it is not a figure, and the
    // message has to send the writer to wording, not to a source.
    const vagueForms = strict.filter(h => h.vague).map(h => h.form)
    for (const hit of strict) {
      if (!hit.vague && vagueForms.some(v => v.includes(hit.form) || hit.form.includes(v))) continue
      report.push({page: pageId, section, item: index + 1, lang, form: hit.form, vague: !!hit.vague, sentence: hit.sentence})
      if (hit.vague) {
        if (VAGUE_BIG.test(hit.form)) {
          problems.push(`${pageId} ${section} item ${index + 1} [${lang}]: "${hit.form}" is a vague quantity on money or a large magnitude — reword it plainly or give the figure with its sources, not "a few"`)
        }
        continue
      }
      if (!UNIT_NOUN.test(hit.form)) continue
      const inSources = registered.some(k => k.replace(/\s+/g, ' ').trim().toLowerCase().includes(hit.form.toLowerCase()))
      const inAllow = allowSet.has(`${pageId}|${section}|${index + 1}|${lang}|${hit.form}`)
      if (!inSources && !inAllow) {
        if (debtSet.has(`${pageId}|${section}|${index + 1}|${lang}|${hit.form}`)) debt++
        else problems.push(`${pageId} ${section} item ${index + 1} [${lang}]: "${hit.form}" is written in words and is neither in numberSources nor in number-words-allowlist.json`)
      }
    }
    for (const hit of loose) {
      if (strict.some(s => s.lang === lang && s.form.startsWith(hit.form))) continue
      report.push({page: pageId, section, item: index + 1, lang, form: hit.form, loose: true, sentence: sentenceAround(text, Math.max(0, text.indexOf(hit.form)), hit.form.length)})
    }
  }
  return {problems, report, debt}
}
