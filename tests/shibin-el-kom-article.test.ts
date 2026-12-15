import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';import atlasRaw from'../src/lib/atlas-places.json';import profiles from'../src/lib/encyclopedia/governorate-profiles.json';
const a=(articles as any)['shibin-el-kom'];
const atlas:any[]=atlasRaw as any;
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('Shibin El Kom history runs from the name to Denshawai',()=>{
  assert.equal(a.history.items.length,6);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['shaybin as-sarya','veterans','roman','1826','tanta','1829','abu al-ghar','muhammad ali','seventy spinning wheels','tarboosh','1924','2,563','1935','saad zaghloul','denshawai','1906','fifty-two','24 june','flogged','denshway museum'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>350,'Arabic history lead is thin');
});

test('the Shibin El Kom leads carry no years, so the items own the timeline',()=>{
  for(const s of[a.history.en,a.history.ar,a.see.en,a.see.ar])assert.doesNotMatch(s,/\b1[6-9]\d\d\b|\b20\d\d\b/);
});

test('the history lead does not retell the item facts',()=>{
  assert.doesNotMatch(a.history.en,/Denshawai|Muhammad Ali|1935|Shaybin|veterans|Abbasi|Menoufia/);
});

test('every Shibin El Kom history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      assert.ok(i.text.en&&i.text.ar&&i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
});

test('the town is pitched as a working capital to pass through',()=>{
  const see=itemTexts('see');
  assert.match(a.see.en,/working capital you pass through/);
  assert.match(see,/Check the current position/);
  assert.doesNotMatch(see,/EGP|ticket price|opening hours|entrance fee|per person/i);
  assert.match(arAll('see'),/عاصمة شغالة بتعدي عليها/);
});

test('the population counts keep their dates',()=>{
  const see=itemTexts('see');
  for(const s of['177,112','239,624','283,531','2006','2017','2025'])assert.ok(see.includes(s),'see copy misses '+s);
});

test('the capital-by-centrality and the Muhammad Ali works are both stated',()=>{
  const h=itemTexts('history');
  assert.match(h,/because it was in the middle/);
  assert.match(h,/seventy spinning wheels and thirty combs/);
});

test('Denshawai is told as the record has it, with the sentences named',()=>{
  const h=itemTexts('history');
  assert.match(h,/pigeon shooting at Denshawai/);
  assert.match(h,/most likely of heatstroke/);
  assert.match(h,/four were hanged/);
  assert.match(h,/fifty lashes each/);
  assert.match(h,/burning pigeon tower/);
});

test('Shibin El Kom Arabic copy is clean of Latin, hyphen ranges, tatweel and foreign letters',()=>{
  const all=[arAll('history'),arAll('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/[\u06a9\u06cc\u06af]/);
  assert.doesNotMatch(all,/[٠-٩]/);
});

test('the atlas and the Monufia profile carry the see lead and keep their sources',()=>{
  const p=atlas.find((x:any)=>x.id==='shibin-el-kom');
  assert.ok(p);
  for(const lang of ['en','ar'] as const){
    assert.ok(p.description[lang].length>=90);
    assert.ok(a.see[lang].includes(p.description[lang]));
  }
  const kp=(profiles as any)['monufia'].key_places.find((x:any)=>x.place_id==='shibin-el-kom');
  assert.ok(kp);
  for(const lang of ['en','ar'] as const)assert.equal(kp.summary[lang],p.description[lang]);
  assert.ok(kp.summary.sources.length>=1);
});

test('Shibin El Kom keeps the fesikh note and its regional nearby',()=>{
  assert.ok(a.eat.some((x:any)=>x.name.en==='Fesikh'));
  assert.equal(a.nearby.scope,'regional');
});

test('Shibin El Kom reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-15');
});
