import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';import atlasRaw from'../src/lib/atlas-places.json';import profiles from'../src/lib/encyclopedia/governorate-profiles.json';
const a=(articles as any)['el-mahalla-el-kubra'];
const atlas:any[]=atlasRaw as any;
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar+' '+a[k].items.map((i:any)=>(i.note?.ar)||'').join(' ');

test('El Mahalla history runs from the name to the revolution and after',()=>{
  assert.equal(a.history.items.length,6);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['ti-shairi','didouseya','sandafa','bank misr','talaat harb','1927','1938','1947','1975','1984','2006','2008','ahmed maher','2011','2012','nationalised'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>350,'Arabic history lead is thin');
});

test('the El Mahalla leads carry no years, so the items own the timeline',()=>{
  for(const s of[a.history.en,a.history.ar,a.see.en,a.see.ar])assert.doesNotMatch(s,/\b1[0-9]\d\d\b|\b20\d\d\b/);
});

test('the lead does not retell the item facts',()=>{
  assert.doesNotMatch(a.history.en,/Talaat Harb|Bank Misr|Misr Spinning|Didouseya|Fagr|Ahmed Maher|1947|2008/);
});

test('every El Mahalla history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      assert.ok(i.text.en&&i.text.ar&&i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
});

test('El Mahalla says there is no site, no tour and no monument, and where the town is',()=>{
  const see=itemTexts('see');
  assert.match(see,/no archaeological site/);
  assert.match(see,/there are no tours/);
  assert.match(see,/western bank of the Damietta branch/);
  assert.match(see,/Check the current position/);
  assert.doesNotMatch(see,/EGP|ticket price|opening hours|entrance fee|per person/i);
  assert.match(arAll('see'),/مفيش في المحلة الكبرى موقع أثري/);
});

test('the two published sizes of the city are both printed, with no verdict',()=>{
  const see=itemTexts('see');
  assert.match(see,/largest city in the Delta/);
  assert.match(see,/second largest in the Delta/);
  assert.match(see,/What both agree on/);
  assert.doesNotMatch(see,/sources disagree|the sources disagree|historians disagree/i);
});

test('the strike history keeps its own dates and its own words',()=>{
  const h=itemTexts('history');
  assert.match(h,/here were the women/);
  assert.match(h,/sixth of April|6 April/);
  assert.match(h,/Ahmed Maher/);
  assert.match(h,/declared itself autonomous/);
  assert.match(h,/None of that is ancient history/);
  assert.match(itemTexts('see'),/as far as the sources for this guide go/);
});

test('El Mahalla Arabic copy is clean of Latin, hyphen ranges, tatweel and foreign letters',()=>{
  const all=[arAll('history'),arAll('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/[\u06a9\u06cc\u06af]/);
  assert.doesNotMatch(all,/[٠-٩]/);
});

test('the atlas and the Gharbia profile carry the see lead and keep their sources',()=>{
  const p=atlas.find((x:any)=>x.id==='el-mahalla-el-kubra');
  assert.ok(p);
  for(const lang of['en','ar']as const){
    assert.ok(p.description[lang].length>=90);
    assert.ok(a.see[lang].includes(p.description[lang]));
  }
  const kp=(profiles as any).gharbia.key_places.find((x:any)=>x.place_id==='el-mahalla-el-kubra');
  assert.ok(kp);
  for(const lang of['en','ar']as const)assert.equal(kp.summary[lang],p.description[lang]);
  assert.ok(kp.summary.sources.length>=1);
});

test('El Mahalla reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-13');
});
