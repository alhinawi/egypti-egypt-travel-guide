import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';import atlasRaw from'../src/lib/atlas-places.json';import profiles from'../src/lib/encyclopedia/governorate-profiles.json';
const a=(articles as any)['marsa-matrouh'];
const atlas:any[]=atlasRaw as any;
const allText=(s:any)=>[s.en,s.ar].join(' ');
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar+' '+a[k].items.map((i:any)=>(i.note?.ar)||'').join(' ');

test('Marsa Matrouh history runs from Ramesses II to the summer resort',()=>{
  assert.equal(a.history.items.length,5);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['ramesses ii','siwa','ammonia','paraetonium','ovid','isis','baritun','1936','baggush box','rommel','el alamein','british cemetery','german memorial','italian cemetery','sallum','2011'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>450,'Arabic history lead is thin');
});

test('the Marsa Matrouh lead carries no years, so the items own the timeline',()=>{
  assert.doesNotMatch(a.history.en,/\b1[6-9]\d\d\b|\b20\d\d\b/,'lead restates a date the items should carry');
  assert.doesNotMatch(a.history.ar,/\b1[6-9]\d\d\b|\b20\d\d\b/);
});

test('every Marsa Matrouh history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      assert.ok(i.text.en&&i.text.ar&&i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
});

test('the Cleopatra and Caesar names are kept as names, with the gap stated',()=>{
  const notes=[...a.history.items,...a.see.items].map((i:any)=>i.note).filter(Boolean);
  assert.ok(notes.length>=1,'expected at least one note');
  const joined=notes.map((n:any)=>allText(n)).join(' ');
  assert.doesNotMatch(joined,/sources disagree|المصادر بتختلف|المصادر مختلفة/i);
  assert.match(joined,/Cleopatra/);
  assert.match(joined,/no excavation report/,'the note must say what is missing');
  assert.match(joined,/local names/,'the note must say what the names are');
  for(const n of notes)assert.ok(n.en&&n.ar,'note is not bilingual');
});

test('Marsa Matrouh keeps the bay honest and the cemeteries as cemeteries',()=>{
  const see=itemTexts('see');
  assert.match(see,/open sea swimming outside the bay/);
  assert.match(see,/They are cemeteries, not attractions/);
  assert.match(see,/The border is not a casual crossing/);
  assert.doesNotMatch(see,/EGP|ticket price|opening hours|entrance fee|per person/i);
  assert.match(arAll('see'),/دي مقابر مش مزارات/);
});

test('Marsa Matrouh Arabic copy is clean of Latin, hyphen ranges, tatweel and foreign letters',()=>{
  const all=[arAll('history'),arAll('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/ـ/,'tatweel belongs to the separate tatweel pass');
  assert.doesNotMatch(all,/[\u06a9\u06cc\u06af]/,'use Arabic letters, not Persian forms');
});

test('the atlas and the Matrouh profile carry the see lead and keep their sources',()=>{
  const p=atlas.find((x:any)=>x.id==='marsa-matrouh');
  assert.ok(p);
  for(const lang of['en','ar']as const){
    assert.ok(p.description[lang].length>=90);
    assert.ok(a.see[lang].includes(p.description[lang]),'atlas blurb not drawn from the see lead');
  }
  const kp=(profiles as any).matrouh.key_places.find((x:any)=>x.place_id==='marsa-matrouh');
  assert.ok(kp);
  for(const lang of['en','ar']as const)assert.equal(kp.summary[lang],p.description[lang]);
  assert.ok(Array.isArray(kp.summary.sources)&&kp.summary.sources.length>=1,'profile summary lost its sources');
  assert.ok(kp.summary.sources.every((u:string)=>!u.includes('Siwa')),'the Siwa source on the Matrouh key place is stale');
  assert.ok(a.see.sources.every((u:string)=>!u.includes('Siwa')),'the Siwa source on the article see section is stale');
});

test('Marsa Matrouh reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-11');
});
