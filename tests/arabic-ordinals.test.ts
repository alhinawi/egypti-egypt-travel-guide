import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

// Misspellings of Arabic ordinals that must never reach the Arabic text a reader sees.
// A century name is MSA even on a dialect page, and it is written «القرن» or «القرنين»,
// sometimes with a lam in front («للقرن»). The ordinal only counts as a century name when it
// comes AFTER the century word: «بعد ستة عشر قرنًا» is a count of centuries, not the name of
// one, and must never be turned into «بعد سادس عشر قرن».
const DIALECT_ORDINAL = '(?:التسعاشر|التسعتاشر|الحداشر|الاتناشر|التلتاشر|التلاتاشر|الاربعتاشر|أربعتاشر|الخمستاشر|خمساشر|الستاشر|السبعتاشر|التمنتاشر|التامن)';
const DYNASTY_DIALECT = '(?:التمنتاشر|التسعتاشر|التامنة|التالتة|التانية|التلتاشر|السبعتاشر|الحداشر|الاتناشر|التلاتين)';
const BAD: [RegExp, string][] = [
  [/الحادى/, 'hamza seat: «الحادي عشر», never «الحادى»'],
  [/الثانى\b/, 'hamza seat: «الثاني عشر», never «الثانى»'],
  [/(?:الثالثه|الرابعه|الخمسه|السادسه|السابعه|الثامنه|التاسعه|العاشره|الحاديه|الثانيه)\b/, 'taa marbuta, not haa, in ordinal counting'],
  [new RegExp(`الأسرة\\s+${DYNASTY_DIALECT}(?![\\u0620-\\u064A])`), 'a dynasty name is MSA and feminine: «الأسرة الثامنة عشرة», «الأسرة الثانية عشرة»'],
  [/(?:ال|لل)أسرة\s+(?:ال)?[0-9]/, 'a dynasty name is written in words, not Latin digits: «الأسرة الخامسة والعشرين», «الأسرة السادسة والعشرين»'],
];

function centuryDialectHits(text: string): string[] {
  const hits: string[] = [];
  for (const sentence of text.match(/[^.؛\n]+/g) || []) {
    const century = sentence.search(/قرن|قرنين|قرون/);
    if (century === -1) continue;
    // only what comes after the century word is a century name
    const tail = sentence.slice(century);
    const m = tail.match(new RegExp(DIALECT_ORDINAL));
    if (m) hits.push(m[0]);
  }
  return hits;
}

// Every prose field a reader sees: section intros as well as items, both languages.
function pageProse(art: any): {where: string, text: string}[] {
  const out: {where: string, text: string}[] = [];
  for (const section of ['history', 'see', 'nearby']) {
    if (typeof art?.[section]?.ar === 'string') out.push({where: `${section} intro`, text: art[section].ar});
    if (typeof art?.[section]?.en === 'string') out.push({where: `${section} intro`, text: art[section].en});
    (art?.[section]?.items || []).forEach((item: any, index: number) => {
      out.push({where: `${section} item ${index + 1}`, text: item?.text?.ar || ''});
    });
  }
  return out.filter(x => x.text);
}

const articles = JSON.parse(fs.readFileSync('src/lib/encyclopedia/articles.json', 'utf8'));

test('no Arabic ordinal misspellings in article text', () => {
  const bad: string[] = [];
  for (const [slug, art] of Object.entries<any>(articles)) {
    if (!art || typeof art !== 'object') continue;
    for (const {where, text} of pageProse(art)) {
      for (const [re, why] of BAD) {
        if (re.test(text)) bad.push(`${slug} ${where}: ${why}`);
      }
      for (const form of centuryDialectHits(text)) {
        bad.push(`${slug} ${where}: century name written «${form}» — write it in MSA`);
      }
    }
  }
  assert.deepEqual(bad, []);
});

test('a count of centuries is not a century name', () => {
  // «بعد ستة عشر قرنًا» counts centuries; only an ordinal after «القرن» is a name.
  assert.deepEqual(centuryDialectHits('ولسه عايش فيه حوالي مية راهب بعد ستة عشر قرنًا.'), []);
  assert.deepEqual(centuryDialectHits('الأسرة الثامنة عشرة بنت المعبد.'), []);
  assert.deepEqual(centuryDialectHits('اتحفر في آخر القرن التامن.'), ['التامن']);
  assert.deepEqual(centuryDialectHits('المرجع بيوصل عمر الدير للقرن الحداشر.'), ['الحداشر']);
});
