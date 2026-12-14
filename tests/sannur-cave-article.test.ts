import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';import atlasRaw from'../src/lib/atlas-places.json';import profiles from'../src/lib/encyclopedia/governorate-profiles.json';
const a=(articles as any)['sannur-cave'];
const atlas:any[]=atlasRaw as any;
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('Sannur history runs from the quarry blast to what the cave is for now',()=>{
  assert.equal(a.history.items.length,6);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['blasting','alabaster','middle eocene','1980s','1991','decree 1204','1992','1983 law','environmental affairs agency','tutankhamun','rimstone basin','gour','forty million years','700 metres','275 metres','geopark'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>350,'Arabic history lead is thin');
});

test('the Sannur leads carry no years, so the items own the timeline',()=>{
  for(const s of[a.history.en,a.history.ar,a.see.en,a.see.ar])assert.doesNotMatch(s,/\b1[6-9]\d\d\b|\b20\d\d\b/);
});

test('the history lead does not retell the item facts',()=>{
  assert.doesNotMatch(a.history.en,/alabaster|Eocene|decree|quarrymen|Tutankhamun|rimstone|700|275/i);
});

test('every Sannur history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      assert.ok(i.text.en&&i.text.ar&&i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
});

test('Sannur is pitched as a geosite, not an attraction',()=>{
  const see=itemTexts('see');
  assert.match(a.see.en,/geology stop rather than a day out/);
  assert.match(see,/Check the current position/);
  assert.match(see,/a geosite and not an attraction/);
  assert.doesNotMatch(see,/EGP|ticket price|opening hours|entrance fee|per person/i);
  assert.match(arAll('see'),/وقفة جيولوجيا مش يوم كامل/);
});

test('the distances are given with their claimants and no verdict',()=>{
  const see=itemTexts('see');
  for(const s of['10 km','40 km','70 km'])assert.ok(see.includes(s),'see copy misses '+s);
  assert.doesNotMatch(see,/sources disagree/i);
});

test('the cave length is given as a disagreement, not tidied to one figure',()=>{
  const h=itemTexts('history');
  assert.match(h,/700 metres long/);
  assert.match(h,/275 metres long/);
  assert.match(h,/shape as settled and the tape measure as not/);
});

test('the cave is described as a spring deposit rather than a dissolved cavity',()=>{
  const h=itemTexts('history');
  assert.match(h,/Water did not dissolve this space out of the rock/);
  assert.match(h,/isolated from the surface for more than forty million years/);
});

test('the protectorate decree is named with its number and the 1998 discrepancy kept',()=>{
  const h=itemTexts('history');
  assert.match(h,/Decree 1204 of 1992/);
  assert.match(h,/dates the protected area to 1998 instead/);
});

test('Sannur Arabic copy is clean of Latin, hyphen ranges, tatweel and foreign letters',()=>{
  const all=[arAll('history'),arAll('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/[\u06a9\u06cc\u06af]/);
  assert.doesNotMatch(all,/[٠-٩]/);
});

test('the atlas and the Beni Suef profile carry the Sannur see lead and keep their sources',()=>{
  const p=atlas.find((x:any)=>x.id==='sannur-cave');
  assert.ok(p);
  for(const lang of['en','ar']as const){
    assert.ok(p.description[lang].length>=90);
    assert.ok(a.see[lang].includes(p.description[lang]));
  }
  const kp=(profiles as any)['beni-suef'].key_places.find((x:any)=>x.place_id==='sannur-cave');
  assert.ok(kp);
  for(const lang of['en','ar']as const)assert.equal(kp.summary[lang],p.description[lang]);
  assert.ok(kp.summary.sources.length>=1);
});

test('Sannur keeps the Beni Suef eat block and its regional nearby note',()=>{
  assert.ok(a.eat.length>=2);
  assert.equal(a.nearby.scope,'regional');
  for(const x of a.eat)assert.ok(x.source_urls.every((u:string)=>u.startsWith('https://')));
});

test('Sannur reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-15');
});
