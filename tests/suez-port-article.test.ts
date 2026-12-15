import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';import atlasRaw from'../src/lib/atlas-places.json';import profiles from'../src/lib/encyclopedia/governorate-profiles.json';
const a=(articles as any)['suez-port'];
const atlas:any[]=atlasRaw as any;
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('Suez Port history runs from the company town to the memorial that left',()=>{
  assert.equal(a.history.items.length,6);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['port tewfik','1867','french architects','port said','ismailia','clysma','1869','general authority of red sea ports','suez canal authority','1956','ras masalla','158 million','ibrahim dock','adabiya','el mira-el gedda','1967','1973','heliopolis','jagger','4,000'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>350,'Arabic history lead is thin');
});

test('the Suez Port leads carry no years, so the items own the timeline',()=>{
  for(const s of[a.history.en,a.history.ar,a.see.en,a.see.ar])assert.doesNotMatch(s,/\b1[6-9]\d\d\b|\b20\d\d\b/);
});

test('the history lead does not retell the item facts',()=>{
  assert.doesNotMatch(a.history.en,/Tewfik|1867|Clysma|Ibrahim Dock|Heliopolis|memorial|refiner/i);
});

test('every Suez Port history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      assert.ok(i.text.en&&i.text.ar&&i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
});

test('the port is pitched as a working quarter and not a sight',()=>{
  const see=itemTexts('see');
  assert.match(a.see.en,/working port quarter, not a sight/);
  assert.match(see,/Check the current position/);
  assert.match(see,/no visitor centre/);
  assert.doesNotMatch(see,/EGP|ticket price|opening hours|entrance fee|per person/i);
  assert.match(arAll('see'),/حي مينا شغال مش مزار/);
});

test('the quarter is placed inside Suez rather than outside it',()=>{
  const see=itemTexts('see');
  assert.match(see,/neighbourhood of Suez on the canal side/);
  assert.match(see,/eastern edge of it/);
  assert.match(see,/Ahmed Hamdi road tunnel/);
});

test('the two authorities are kept apart',()=>{
  const h=itemTexts('history');
  assert.match(h,/General Authority of Red Sea Ports/);
  assert.match(h,/Suez Canal Authority/);
  assert.match(h,/nationalised in 1956/);
});

test('the memorial is sent to Cairo instead of being promised at the port',()=>{
  const h=itemTexts('history')+' '+itemTexts('see');
  assert.match(h,/Heliopolis War Cemetery/);
  assert.match(h,/destroyed after the 1967 war/);
  assert.match(h,/it is in Cairo/);
});

test('Suez Port Arabic copy is clean of Latin, hyphen ranges, tatweel and foreign letters',()=>{
  const all=[arAll('history'),arAll('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/[\u06a9\u06cc\u06af]/);
  assert.doesNotMatch(all,/[٠-٩]/);
});

test('the atlas and the Suez profile carry the port see lead and keep their sources',()=>{
  const p=atlas.find((x:any)=>x.id==='suez-port');
  assert.ok(p);
  for(const lang of['en','ar']as const){
    assert.ok(p.description[lang].length>=90);
    assert.ok(a.see[lang].includes(p.description[lang]));
  }
  const kp=(profiles as any)['suez'].key_places.find((x:any)=>x.place_id==='suez-port');
  assert.ok(kp);
  for(const lang of['en','ar']as const)assert.equal(kp.summary[lang],p.description[lang]);
  assert.ok(kp.summary.sources.length>=1);
});

test('Suez Port keeps its regional nearby note pointing at the city',()=>{
  assert.equal(a.nearby.scope,'regional');
  assert.match(a.nearby.items[0].text.en,/Suez/);
});

test('Suez Port reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-15');
});
