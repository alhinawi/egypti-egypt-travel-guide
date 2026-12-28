import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
const a=(articles as any)['edfu'];
const hEn:string=a.history.en,hAr:string=a.history.ar,seeEn:string=a.see.en,seeAr:string=a.see.ar;

test('the Edfu history runs from the god to the roof',()=>{
  assert.equal(a.history.items.length,7);
  const t=a.history.items.map((i:any)=>i.text.en).join(' ');
  for(const s of['Horus of the Winged Disk','Hathor of Dendera','237 BC','57 BC','Mariette','1860','Gottingen','2021'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(hEn.length>700&&hAr.length>600,'the history lead is thin');
});

test('the king who finished it is carried as both names, with no verdict',()=>{
  const d=a.history.items[1].text.en;
  assert.match(d,/Ptolemy XII/);
  assert.match(d,/Ptolemy XI/);
  assert.match(d,/Same year, two names/);
  assert.match(a.history.items[1].text.ar,/اسمين/);
  assert.doesNotMatch(t0(),/sources disagree/i);
});
const t0=()=>a.history.items.map((i:any)=>i.text.en).join(' ');

test('the see copy reads the pylon, the halls and the sanctuary',()=>{
  assert.equal(a.see.items.length,6);
  const s=a.see.items.map((i:any)=>i.text.en).join(' ');
  for(const w of['granite statues of Horus','peristyle court','foundation','sacred bark','Nectanebo II','nine chapels','laboratory'])assert.ok(s.includes(w),'see copy misses '+w);
  assert.match(seeEn,/from the door to the sanctuary/);
});

test('every item is bilingual, sourced to https, and the two single-publisher items say why',()=>{
  for(const i of [...a.history.items,...a.see.items]){
    assert.ok(i.text.en&&i.text.ar,'item missing a language');
    assert.ok(i.text.en.length>120&&i.text.ar.length>120,'item too thin');
    assert.ok(i.source_urls.length>=1);
    assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
  }
  const one=[...a.history.items,...a.see.items].filter((i:any)=>new Set(i.source_urls.map((u:string)=>new URL(u).hostname.replace(/^www\./,'').replace(/^ar\.wikipedia\.org$/,'wikipedia.org').replace(/^en\.wikipedia\.org$/,'wikipedia.org'))).size<2);
  for(const i of one)assert.ok(typeof i.singleSource==='string'&&i.singleSource.length>=40,'a one-publisher item has no written reason: '+i.text.en.slice(0,50));
});

test('no visit logistics or prices are stated',()=>{
  const all=[hEn,seeEn,...a.history.items.map((i:any)=>i.text.en),...a.see.items.map((i:any)=>i.text.en)].join(' ');
  assert.doesNotMatch(all,/ticket price|opening hours|entrance fee|EGP|per person|\bLE\b|\d\d:\d\d/i);
});

test('the Arabic copy is Egyptian and clean of Latin, tatweel, hyphen ranges and Arabic-Indic digits',()=>{
  const all=[hAr,seeAr,...a.history.items.map((i:any)=>i.text.ar),...a.see.items.map((i:any)=>i.text.ar)].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.ok(!all.includes('\u0640'));
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/[٠-٩]/);
  assert.doesNotMatch(all,/ل\d/);
});

test('the article records its review date and the flag',()=>{
  assert.equal(a.reviewedAt,'2026-12-28');
  assert.equal(a.numberAudit,'2026-12-28');
  assert.equal(a.sources_verified,true);
  assert.ok(a.history.source_urls.length>=2&&a.see.source_urls.length>=2);
});
