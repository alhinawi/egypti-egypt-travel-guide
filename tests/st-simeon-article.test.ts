import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
const a=(articles as any)['st-simeon'];
const hEn:string=a.history.en,hAr:string=a.history.ar,seeEn:string=a.see.en,seeAr:string=a.see.ar;
const items=[...a.history.items,...a.see.items];

test('the St Simeon history runs from the name to the published dates',()=>{
  assert.equal(a.history.items.length,5);
  const t=[hEn,...a.history.items.map((i:any)=>i.text.en)].join(' ');
  for(const s of['Anba Hadra','bishop of Aswan','Simeon','ridge','basilica','refectory','Mamluk','thirteenth'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(hEn.length>600&&hAr.length>450,'the history lead is thin');
});

test('the name question is stated rather than resolved',()=>{
  const t=a.history.items.map((i:any)=>i.text.en).join(' ');
  assert.match(t,/identity of that Simeon/);
});

test('the differing dates are both named',()=>{
  const t=a.history.items.map((i:any)=>i.text.en).join(' ');
  assert.match(t,/sixth century/);
  assert.match(t,/seventh to eighth century/);
});

test('the see copy reads the approach, the church, the upper terrace and the festival',()=>{
  assert.equal(a.see.items.length,4);
  const s=a.see.items.map((i:any)=>i.text.en).join(' ');
  for(const w of['kilometre','basilica','cells','21 December'])assert.ok(s.includes(w),'see copy misses '+w);
  assert.match(seeEn,/walk up/);
});

test('every item is bilingual and carries two publisher families',()=>{
  for(const i of items){
    assert.ok(i.text.en&&i.text.ar,'item missing a language');
    assert.ok(i.text.en.length>120&&i.text.ar.length>120,'item too thin');
    assert.ok(i.source_urls.every((u:string)=>u.startsWith('http')));
    const fams=new Set(i.source_urls.map((u:string)=>new URL(u).hostname.replace(/^www\./,'')));
    assert.ok(fams.size>=2||typeof i.singleSource==='string',`item on one publisher: ${i.text.en.slice(0,40)}`);
  }
});

test('no prices, hours or ticket text',()=>{
  const all=[hEn,seeEn,...items.map((i:any)=>i.text.en)].join(' ');
  assert.doesNotMatch(all,/ticket|opening hours|entrance fee|EGP|per person|\bLE\b|\d\d:\d\d/i);
});

test('the Arabic copy is Egyptian and clean of Latin, tatweel, hyphen ranges and Arabic-Indic digits',()=>{
  const all=[hAr,seeAr,...items.map((i:any)=>i.text.ar)].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.ok(!all.includes('\u0640'));
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/[٠-٩]/);
  assert.doesNotMatch(all,/ل\d/);
});

test('the article is dated, flagged, and its map point is sourced',()=>{
  assert.equal(a.reviewedAt,'2026-12-28');assert.equal(a.numberAudit,'2026-12-28');
  assert.equal(a.sources_verified,true);
  assert.equal(a.weather.months.length,12);
  assert.ok(a.map.source.startsWith('https://commons.wikimedia.org/'));
});
