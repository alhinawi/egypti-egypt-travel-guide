import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
const a=(articles as any)['ramesseum'];
const hEn:string=a.history.en,hAr:string=a.history.ar,seeEn:string=a.see.en,seeAr:string=a.see.ar;
const items=[...a.history.items,...a.see.items];

test('the Ramesseum history runs from the king to the rediscovery',()=>{
  assert.equal(a.history.items.length,5);
  const t=[hEn,...a.history.items.map((i:any)=>i.text.en)].join(' ');
  for(const s of['Ramesses II','1279 to 1213 BC','sandstone','Medinet Habu','hypostyle hall','Kadesh','Pentaur','Shalem','Norden','Champollion','Ozymandias'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(hEn.length>600&&hAr.length>450,'the history lead is thin');
});

test('the colossus height is given with the two publishers that carry it',()=>{
  const t=a.history.items.map((i:any)=>i.text.en).join(' ');
  assert.match(t,/17 metres by both the Ministry and Britannica/);
  assert.doesNotMatch(t,/16 to 19|1,000 tonnes/);
  assert.doesNotMatch(t,/correct height|more likely|actually/i);
});

test('the Shalem block is left open rather than settled',()=>{
  const t=a.history.items.map((i:any)=>i.text.en).join(' ');
  assert.match(t,/some readers take for Jerusalem and others do not/);
});

test('the see copy reads the pylon, the colossus, the hall and the storerooms',()=>{
  assert.equal(a.see.items.length,4);
  const s=a.see.items.map((i:any)=>i.text.en).join(' ');
  for(const w of['flagpoles','Younger Memnon','gold stars','granaries','Nefertari'])assert.ok(s.includes(w),'see copy misses '+w);
  assert.match(seeEn,/the colossus lying where it fell/);
  assert.doesNotMatch(seeEn,/hectares/);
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
  assert.equal(a.map.source,'https://en.wikipedia.org/wiki/Ramesseum');
});
