import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';import atlasRaw from'../src/lib/atlas-places.json';import profiles from'../src/lib/encyclopedia/governorate-profiles.json';
const a=(articles as any)['farafra-egypt'];
const atlas:any[]=atlasRaw as any;
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('Farafra history runs from the name to the museum',()=>{
  assert.equal(a.history.items.length,5);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['farfar','fizzy spring','land of cattle','middle kingdom','oxyrhynchite','ain bishay','mud','badr abdel moghny','palm fibre'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>350,'Arabic history lead is thin');
});

test('the Farafra leads carry no years, so the items own the timeline',()=>{
  for(const s of[a.history.en,a.history.ar,a.see.en,a.see.ar])assert.doesNotMatch(s,/\b1[6-9]\d\d\b|\b20\d\d\b/);
});

test('the history lead does not retell the item facts',()=>{
  assert.doesNotMatch(a.history.en,/Farfar|Badr|Bir Sitta|Ain Bishay|Oxyrhynchite|White Desert/i);
});

test('every Farafra history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      assert.ok(i.text.en&&i.text.ar&&i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
});

test('Farafra is pitched as a working oasis and an overnight stop',()=>{
  const see=itemTexts('see');
  assert.match(a.see.en,/stop between two deserts/);
  assert.match(see,/full tank, water/);
  assert.match(see,/Check the current position|check the current position/);
  assert.match(see,/ask before you use one/i);
  assert.doesNotMatch(see,/EGP|ticket price|opening hours|entrance fee|per person/i);
  assert.match(arAll('see'),/محطة بين صحراوين/);
});

test('the two distances to the White Desert are both printed without a verdict',()=>{
  const see=itemTexts('see');
  assert.match(see,/45 kilometres/);
  assert.match(see,/38 kilometres/);
  assert.match(see,/Both figures are printed here/);
  assert.doesNotMatch(see,/sources disagree|the sources disagree|experts disagree/i);
});

test('the wells are described as irrigation first',()=>{
  const see=itemTexts('see');
  assert.match(see,/Bir Sitta/);
  assert.match(see,/irrigation wells first/);
  assert.match(see,/Abu Nus/);
});

test('Farafra Arabic copy is clean of Latin, hyphen ranges, tatweel and foreign letters',()=>{
  const all=[arAll('history'),arAll('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/[\u06a9\u06cc\u06af]/);
  assert.doesNotMatch(all,/[٠-٩]/);
});

test('the atlas and the New Valley profile carry the Farafra see lead and keep their sources',()=>{
  const p=atlas.find((x:any)=>x.id==='farafra-egypt');
  assert.ok(p);
  for(const lang of['en','ar']as const){
    assert.ok(p.description[lang].length>=90);
    assert.ok(a.see[lang].includes(p.description[lang]));
  }
  const kp=(profiles as any)['new-valley'].key_places.find((x:any)=>x.place_id==='farafra-egypt');
  assert.ok(kp);
  for(const lang of['en','ar']as const)assert.equal(kp.summary[lang],p.description[lang]);
  assert.ok(kp.summary.sources.length>=1);
});

test('Farafra reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-28');
  assert.equal(a.numberAudit,'2026-12-28');
});
