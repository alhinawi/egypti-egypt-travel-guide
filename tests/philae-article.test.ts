import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
const a=(articles as any)['philae'];
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Philae history runs from the first shrine to the rescue',()=>{
  assert.equal(a.history.items.length,7);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['boundary','bilak','anas al-wujud','taharqa','psamtik ii','nectanebo i','ptolemy ii philadelphus','anatolia','arqamani','adikhalamani','diocletian','394','justinian','1902','unesco','agilkia','1979'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>350,'Arabic history lead is thin');
});

test('the Philae leads carry no years, so the items own the timeline',()=>{
  for(const s of[a.history.en,a.history.ar,a.see.en,a.see.ar])assert.doesNotMatch(s,/\b1[6-9]\d\d\b|\b20\d\d\b/);
});

test('the history lead does not retell the item facts',()=>{
  assert.doesNotMatch(a.history.en,/394|UNESCO|Justinian|Taharqa|Trajan|Agilkia|Psamtik/i);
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

test('the name is given in three readings, with the Nights story labelled as a story',()=>{
  const h=itemTexts('history');
  assert.match(h,/meaning 'boundary'/);
  assert.match(h,/the beloved/);
  assert.match(h,/Anas al-Wujud/);
  assert.match(h,/a story about the name rather than an etymology/);
  assert.doesNotMatch(h,/sources disagree/i);
});

test('the earliest building is given from both references without a verdict',()=>{
  const h=itemTexts('history');
  assert.match(h,/Taharqa/);
  assert.match(h,/Thutmose III/);
  assert.match(h,/both are given/);
});

test('the Nubian additions carry the two readings of the scholars',()=>{
  const h=itemTexts('history');
  assert.match(h,/two ways/);
  assert.match(h,/collaboration/);
  assert.match(h,/occupation/);
});

test('the rescue is given with its dates and the UNESCO listing',()=>{
  const h=itemTexts('history');
  assert.match(h,/UNESCO's campaign from 1960/);
  assert.match(h,/dismantling into numbered blocks/);
  assert.match(h,/inscribed in 1979/);
  assert.match(h,/the Nubian Monuments/);
  assert.doesNotMatch(h,/40,000 units|2 to 25 tons|site 88/);
});

test('the see copy reads the water, the pylon, the sanctuary, the kiosk and the church',()=>{
  const see=itemTexts('see');
  for(const s of['Agilkia','mammisi','Kiosk of Trajan','Hathor','Christian altar','levelled to match the old contours'])assert.ok(see.includes(s),'see copy misses '+s);
  assert.match(see,/the original Philae island is a few hundred metres away under the same water/);
  assert.match(arAll('see'),/قدس أقداس إيزيس/);
});

test('no prices or hours are stated as current, though the ministry page carries both',()=>{
  const all=itemTexts('history')+' '+itemTexts('see')+' '+a.see.en;
  assert.doesNotMatch(all,/EGP|ticket price|opening hours|entrance fee|per person|\d\d:\d\d/i);
});

test('the Arabic copy is clean of Latin, hyphen ranges, tatweel and foreign letters',()=>{
  const all=[arAll('history'),arAll('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/[\u06a9\u06cc\u06af]/);
  assert.doesNotMatch(all,/[٠-٩]/);
});

test('the hero blurb matches the see lead in the aswan profile and philae has no atlas entry',async()=>{
  const fs=await import('node:fs/promises');
  const prof=JSON.parse(await fs.readFile(new URL('../src/lib/encyclopedia/governorate-profiles.json',import.meta.url),'utf8'));
  const kp=prof['aswan'].key_places.find((p:any)=>p.place_id==='philae');
  assert.equal(kp.summary.en,a.see.en);
  assert.equal(kp.summary.ar,a.see.ar);
  const atlas=JSON.parse(await fs.readFile(new URL('../src/lib/atlas-places.json',import.meta.url),'utf8'));
  assert.equal(atlas.find((p:any)=>p.id==='philae'),undefined);
});

test('reviewedAt records this pass and the number audit is on',()=>{
  assert.equal(a.reviewedAt,'2026-12-28');
  assert.equal(a.numberAudit,'2026-12-28');
});
