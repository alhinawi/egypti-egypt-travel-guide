// Regression tests for the written-out number gate (scripts/number-words.mjs).
// The rule the site follows: a quantity written in words is treated like a figure,
// so it must be attached to a counted noun (a "strict" hit) for the audit to require
// two publisher families or an allowlist entry.
//
// Rows marked FIXME below fail on the current script. They are the target behaviour
// agreed in review on 2026-12-30 and land together with the tool fix.
import{test}from'node:test';import assert from'node:assert/strict';
import{scanText,checkItem}from'../scripts/number-words.mjs';
import{auditPage}from'../scripts/number-audit.mjs';
import articles from'../src/lib/encyclopedia/articles.json';

const strictOf=(text:string,lang:'en'|'ar')=>scanText(text,lang).strict.map(h=>h.form);

// Forms the gate must attach to a counted noun.
const MUST_CATCH:[string,'en'|'ar',string][]=[
  ['about six and a half feddans','en','a fraction of a counted noun'],
  ['some twenty-six and a half feddans','en','hyphenated tens'],
  ['two and a half kilometres','en','a fraction of a unit'],
  ['a dozen tombs','en','dozen'],
  ['a couple of hundred statues','en','magnitude with an article'],
  ['roughly a hundred metres','en','magnitude'],
  ['three hundred statues','en','magnitude'],
  ['six feddans and a half','en','the half trailing the noun'],
  // FIXME: not caught today — no numeral leads the phrase.
  ['half a feddan','en','half before the article'],
  ['a quarter feddan','en','quarter before the noun'],
  ['three-quarters of a feddan','en','fraction + of + noun'],
  ['one-third of the book','en','ordinal fraction + of + noun'],
  ['a third of the courtyard','en','fraction with no counted noun of its own (needs courtyard in EN_NOUN)'],
  ['one and a half million pounds','en','fraction of a money noun'],
  // FIXME: every Arabic row below is missed today (see the Arabic boundary test).
  ['حوالي ستة أفدنة','ar','a plain counted noun'],
  ['حوالي ستة أفدنة ونص','ar','fraction after the noun'],
  ['حوالي عشرين فدان','ar','a magnitude word'],
  ['اتنين وعشرين مدخل','ar','a compound number'],
  ['تسعتاشر من الزيادة','ar','a number before a preposition'],
  ['حوالي مية تمثال','ar','the Egyptian hundreds form'],
  ['حوالي نص فدان','ar','half before the noun'],
  ['حوالي ربع فدان','ar','quarter before the noun'],
  ['فدان ونص','ar','the half trailing the noun'],
  ['حوالي تلت الفدان','ar','fraction with the definite article'],
  ['حوالي مليونين ونص جنيه','ar','fraction of a money noun'],
];

for(const[text,lang,why]of MUST_CATCH){
  test(`catches ${lang}: ${text} (${why})`,()=>{
    assert.ok(strictOf(text,lang).length>0,`no strict hit for: ${text}`);
  });
}

test('the Arabic preposition exclusion works',()=>{
  // The gap between the numeral and the noun may not run across من / في / على.
  // Passes vacuously today: AR_STRICT matches nothing at all. It becomes a real
  // check the moment the Arabic boundary is fixed.
  assert.equal(strictOf('تلاتة في حائط','ar').length,0);
  assert.equal(strictOf('ستة من المقابر','ar').length,0);
});

test('ordinary prose never fails the gate',()=>{
  const item={text:{en:'He stayed one night in a house with three doors and one window.',ar:'بات ليلة واحدة في بيت فيه تلات بيبان وشباك واحد.'},numberSources:{}};
  assert.deepEqual(checkItem('probe','see',0,item,[]).problems,[]);
});

test('the Arabic side of the gate is alive',()=>{
  // FIXME: today this is 0 — the trailing \b in AR_STRICT never matches an Arabic noun,
  // so every written-out Arabic quantity was silently report-only.
  let en=0,ar=0;
  for(const a of Object.values(articles as any)){
    if(!a?.numberAudit)continue;
    for(const s of['history','see'])for(const it of a[s]?.items||[]){
      en+=scanText(it.text?.en||'','en').strict.length;
      ar+=scanText(it.text?.ar||'','ar').strict.length;
    }
  }
  assert.ok(en>0,'no English strict hits at all');
  assert.ok(ar>=en/2,`Arabic strict hits (${ar}) are far below English (${en})`);
});

test('a figure that appears only in the Arabic text is audited',()=>{
  // FIXME: auditPage reads item.text.en only, so the Arabic twin is never audited.
  const art={history:{items:[{text:{en:'No figures in this sentence.',ar:'الصحن مساحته 26,318 متر مربع.'}}]}};
  const r=auditPage('probe',art as any,[]);
  assert.ok(r.problems.some(p=>p.includes('26,318')),'the Arabic-only figure was not audited');
});

test('a vague quantity is reported, and only money or a big magnitude is gated', async () => {
  const m = await import('../scripts/number-words.mjs');
  const check = (text: string, lang: 'en' | 'ar') =>
    m.checkItem('probe', 'history', 0, { text: lang === 'en' ? { en: text } : { ar: text } }, []);
  // captured with the vague flag, never blocked: a vague word is not a claim to a figure
  for (const [text, lang] of [['a few millimetres of rain a year', 'en'], ['millimetres, a few', 'en'], ['several hundred metres', 'en'], ['كام ملليمتر', 'ar']] as const) {
    const r = check(text, lang);
    assert.deepEqual(r.problems, [], `${text} should not fail the gate`);
    assert.ok(r.report.some((x: any) => x.vague), `${text} should be captured with vague: true`);
  }
  // blocked, and the message must send the writer to wording, not to a source
  for (const [text, lang] of [['a few million pounds', 'en'], ['several billion dollars', 'en'], ['a few hundred pounds', 'en'], ['a few billion', 'en'], ['several trillion', 'en'], ['كام مليون جنيه', 'ar'], ['شوية مليار جنيه', 'ar'], ['شوية مليار', 'ar'], ['كام مليون', 'ar']] as const) {
    const r = check(text, lang);
    assert.ok(r.problems.length > 0, `${text} must fail the gate`);
    assert.ok(r.report.some((x: any) => x.vague), `${text} must be captured by the vague scan, not by the numeric one`);
    assert.match(r.problems[0], /vague quantity on money or a large magnitude/, `${text}: the message must name the vague money rule, not the source rule`);
    assert.ok(!/numberSources/.test(r.problems[0]), `${text}: a vague phrase must not be answered with "add a source"`);
  }
  // a plain figure still goes through the ordinary gate
  const plain = check('ستة متر', 'ar');
  assert.ok(plain.problems.length > 0);
  assert.match(plain.problems[0], /numberSources/);
  // ordinary words stay out of the capture
  for (const [text, lang] of [['عدد من المباني', 'ar'], ['كذا مبنى', 'ar']] as const) {
    const r = check(text, lang);
    assert.deepEqual(r.report.filter((x: any) => x.form && x.vague), []);
  }
});
