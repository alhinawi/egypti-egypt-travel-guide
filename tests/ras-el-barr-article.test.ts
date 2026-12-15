import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';import atlasRaw from'../src/lib/atlas-places.json';import profiles from'../src/lib/encyclopedia/governorate-profiles.json';
const a=(articles as any)['ras-el-barr'];
const atlas:any[]=atlasRaw as any;
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('Ras el-Bar history runs from the name to the pier',()=>{
  assert.equal(a.history.items.length,6);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['gizat dimyat','maqrizi','meeting of the two seas','1823','mawlid','sheikh al-garbi','ashash','feluccas','1902','lanterns','umm kulthum','mohamed abdel wahab','grand savoy','250 metres','lessan','damietta bridge'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>350,'Arabic history lead is thin');
});

test('the Ras el-Bar leads carry no years, so the items own the timeline',()=>{
  for(const s of[a.history.en,a.history.ar,a.see.en,a.see.ar])assert.doesNotMatch(s,/\b1[6-9]\d\d\b|\b20\d\d\b/);
});

test('the history lead does not retell the item facts',()=>{
  assert.doesNotMatch(a.history.en,/Maqrizi|Garbi|ashash|Umm Kulthum|Savoy|Lessan|1902/i);
});

test('every history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      assert.ok(i.text.en&&i.text.ar&&i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
});

test('the resort is pitched honestly as a beach town with two shores',()=>{
  const see=itemTexts('see');
  assert.match(a.see.en,/beach town with two shores/);
  assert.match(see,/check the current position/i);
  assert.match(a.see.en,/do not come for antiquities, because there are none/);
  assert.doesNotMatch(see,/EGP|ticket price|opening hours|entrance fee|per person/i);
  assert.match(arAll('see'),/بلد شط بناحيتين/);
});

test('the population figures carry their labels and their seasons',()=>{
  const see=itemTexts('see');
  for(const s of['8,635','25,000','250,000','2006'])assert.ok(see.includes(s),'see copy misses '+s);
  assert.doesNotMatch(see,/sources disagree/i);
});

test('the Lessan is described as a built pier rather than a natural tip',()=>{
  const h=itemTexts('history');
  assert.match(h,/reinforced concrete pier 250 metres long/);
  assert.match(h,/is a defensive structure/);
});

test('the shacks are explained rather than left as a local word',()=>{
  const h=itemTexts('history');
  assert.match(h,/They are called ashash, shacks/);
  assert.match(h,/huts of reeds/);
});

test('the Arabic copy is clean of Latin, hyphen ranges, tatweel and foreign letters',()=>{
  const all=[arAll('history'),arAll('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/[\u06a9\u06cc\u06af]/);
  assert.doesNotMatch(all,/[٠-٩]/);
});

test('the atlas and the Damietta profile carry the see lead and keep their sources',()=>{
  const p=atlas.find((x:any)=>x.id==='ras-el-barr');
  assert.ok(p);
  for(const lang of ['en','ar'] as const){
    assert.ok(p.description[lang].length>=90);
    assert.ok(a.see[lang].includes(p.description[lang]));
  }
  const kp=(profiles as any)['damietta'].key_places.find((x:any)=>x.place_id==='ras-el-barr');
  assert.ok(kp);
  for(const lang of ['en','ar'] as const)assert.equal(kp.summary[lang],p.description[lang]);
  assert.ok(kp.summary.sources.length>=1);
});

test('Ras el-Bar keeps its regional nearby and its market food lead',()=>{
  assert.equal(a.nearby.scope,'regional');
  assert.ok(a.eat.length>=1);
});

test('reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-15');
});
