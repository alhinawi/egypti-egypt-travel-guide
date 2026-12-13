import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';import atlasRaw from'../src/lib/atlas-places.json';import profiles from'../src/lib/encyclopedia/governorate-profiles.json';
const a=(articles as any)['lake-burullus'];
const atlas:any[]=atlasRaw as any;
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('Lake Burullus history runs from the name to the dredging',()=>{
  assert.equal(a.history.items.length,6);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['paralios','sebennytic','samannud','nastaru','rosetta branch','52 species','33','drainage','protected area','international listing','wetlands in trouble','1956','jean bart','hish','dredging'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>350,'Arabic history lead is thin');
});

test('the Burullus leads carry no years, so the items own the timeline',()=>{
  for(const s of[a.history.en,a.history.ar,a.see.en,a.see.ar])assert.doesNotMatch(s,/\b1[6-9]\d\d\b|\b20\d\d\b/);
});

test('the lead does not retell the item facts',()=>{
  assert.doesNotMatch(a.history.en,/paralios|Sebennytic|Nastaru|Ramsar|Jean Bart|dredg/i);
});

test('every Burullus history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      assert.ok(i.text.en&&i.text.ar&&i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
});

test('Burullus says it is a working lake with no entrance',()=>{
  const see=itemTexts('see');
  assert.match(see,/no visitor entrance/);
  assert.match(see,/check the current position/);
  assert.match(see,/arranged locally|arranged with fishermen/);
  assert.doesNotMatch(see,/EGP|ticket price|opening hours|entrance fee|per person/i);
  assert.match(arAll('see'),/مفيش مدخل للزوار/);
});

test('the two island counts are both printed without a verdict',()=>{
  const all=itemTexts('see');
  assert.match(all,/28 islands/);
  assert.match(all,/about 50 islands/);
  assert.match(all,/Both figures are printed here/);
  assert.doesNotMatch(all,/sources disagree|the sources disagree|experts disagree/i);
});

test('Burullus Arabic copy is clean of Latin, hyphen ranges, tatweel and foreign letters',()=>{
  const all=[arAll('history'),arAll('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/[\u06a9\u06cc\u06af]/);
  assert.doesNotMatch(all,/[٠-٩]/);
});

test('the atlas and the Kafr el-Sheikh profile carry the Burullus see lead and keep their sources',()=>{
  const p=atlas.find((x:any)=>x.id==='lake-burullus');
  assert.ok(p);
  for(const lang of['en','ar']as const){
    assert.ok(p.description[lang].length>=90);
    assert.ok(a.see[lang].includes(p.description[lang]));
  }
  const kp=(profiles as any)['kafr-el-sheikh'].key_places.find((x:any)=>x.place_id==='lake-burullus');
  assert.ok(kp);
  for(const lang of['en','ar']as const)assert.equal(kp.summary[lang],p.description[lang]);
  assert.ok(kp.summary.sources.length>=1);
});

test('Burullus reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-14');
});
