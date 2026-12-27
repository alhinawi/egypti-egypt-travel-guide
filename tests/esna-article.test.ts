import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
const a=(articles as any)['esna'];
const hEn:string=a.history.en,hAr:string=a.history.ar,seeEn:string=a.see.en,seeAr:string=a.see.ar;
const items=[...a.history.items,...a.see.items];

test('the Esna history runs from the last hieroglyphs to the columns',()=>{
  assert.equal(a.history.items.length,6);
  const t=a.history.items.map((i:any)=>i.text.en).join(' ');
  for(const s of['last Egyptian temple decorated with hieroglyphic texts','Khnum','Neith','Ptolemy V','Claudius','Decius','hypostyle hall','fourteen of the columns'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(hEn.length>600&&hAr.length>500,'the history lead is thin');
});

test('the see copy reads the hall, the ceiling, the columns and the scenes',()=>{
  assert.equal(a.see.items.length,5);
  const s=a.see.items.map((i:any)=>i.text.en).join(' ');
  for(const w of['zodiac','temple ritual','dance of the pharaoh','clap net','Demotic'])assert.ok(s.includes(w),'see copy misses '+w);
  assert.match(seeEn,/one room and a set of columns/);
});

test('every item is bilingual and carries two publisher families',()=>{
  for(const i of items){
    assert.ok(i.text.en&&i.text.ar,'item missing a language');
    assert.ok(i.text.en.length>120&&i.text.ar.length>120,'item too thin');
    assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    const fams=new Set(i.source_urls.map((u:string)=>new URL(u).hostname.replace(/^www\./,'')));
    assert.ok(fams.size>=2||typeof i.singleSource==='string',`item on one publisher: ${i.text.en.slice(0,40)}`);
  }
});

test('no prices, hours or ticket text',()=>{
  const all=[hEn,seeEn,...items.map((i:any)=>i.text.en)].join(' ');
  assert.doesNotMatch(all,/ticket price|opening hours|entrance fee|EGP|per person|\bLE\b|\d\d:\d\d/i);
});

test('the Arabic copy is Egyptian and clean of Latin, tatweel, hyphen ranges and Arabic-Indic digits',()=>{
  const all=[hAr,seeAr,...items.map((i:any)=>i.text.ar)].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.ok(!all.includes('\u0640'));
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/[٠-٩]/);
  assert.doesNotMatch(all,/ل\d/);
});

test('the article is dated, flagged, and its climate record is complete',()=>{
  assert.equal(a.reviewedAt,'2026-12-27');
  assert.equal(a.sources_verified,true);
  assert.equal(a.numberAudit,'2026-12-27');
  assert.equal(a.weather.months.length,12);
  assert.ok(a.history.source_urls.length>=2&&a.see.source_urls.length>=2);
});
