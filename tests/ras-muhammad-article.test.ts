import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import atlas from'../src/lib/atlas-places.json';
const a=(articles as any)['ras-muhammad-national-park'];
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Ras Muhammad history runs from the name to the fault lines',()=>{
  assert.equal(a.history.items.length,6);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['cape of muhammad','bearded','poseidion','dynamite','1983','environmental affairs agency','480','135','345','143','337','tiran','sanafir','arabian plate','cracks in the land near the mangrove'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>300,'Arabic history lead is thin');
});

test('the Ras Muhammad leads carry no years, so the items own the timeline',()=>{
  for(const s of[a.history.en,a.history.ar,a.see.en,a.see.ar])assert.doesNotMatch(s,/\b1[6-9]\d\d\b|\b20\d\d\b/);
});

test('the history lead does not retell the item facts',()=>{
  assert.doesNotMatch(a.history.en,/1983|Poseidion|Tiran|dynamite|EEAA/i);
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

test('the mangrove channel is carried without the single-publisher measurements',()=>{
  const s=itemTexts('see');
  assert.match(s,/stand of mangrove forest over a shallow channel/);
  assert.match(s,/island of al-Ba'ira/);
  assert.match(s,/so the copy carries the channel and not a length/);
});

test('figures with one publisher are gone from the reader text',()=>{
  const all=itemTexts('history')+' '+itemTexts('see')+' '+a.history.en+' '+a.see.en;
  for(const f of['0.9 hectares','1.16 kilometres','about 250 metres','8 to 9 kilometres','150 metres inland','roughly 40 metres long','0.2 to 1.5 metres','deeper than 14 metres'])assert.ok(!all.includes(f),'reader text still carries the single-publisher figure '+f);
});

test('the coral count is a rounded figure with each publisher named',()=>{
  const s=itemTexts('see');
  assert.match(s,/more than 200 coral species, about 120 of them soft coral/);
  assert.match(s,/the state information service gives 200 species with 125 soft corals/);
  assert.match(s,/the agency's own report gives about 205 hard and about 120 soft/);
});

test('the species counts carry a second publisher, not only the reference',()=>{
  const s=itemTexts('see');
  assert.match(s,/the state information service gives the same five figures/);
  assert.deepEqual(a.see.items[4].numberSources['40'].urls.length,2);
});

test('the land and water split is stated as a named disagreement',()=>{
  const h=itemTexts('history');
  assert.match(h,/splits it 143 and 337 instead/);
  assert.match(h,/both are shown here rather than one being chosen/);
});

test('the 1983 declaration is declared with both publishers',()=>{
  const ns=a.history.items[2].numberSources;
  assert.deepEqual(ns['1983'].urls.length,2);
  assert.ok(ns['1983'].urls.some((u:string)=>u.includes('sis.gov.eg')));
});

test('the boundary line the state information service gives is reported as its own',()=>{
  assert.match(itemTexts('history'),/Qad Ibn Haddan lighthouse/);
  assert.match(itemTexts('history'),/naming the Gulf of Suez at both ends of that line/);
});

test('the distance from Sharm is stated plainly and the town facts stay separate',()=>{
  const s=itemTexts('see');
  assert.match(s,/about 12 kilometres from Sharm el-Sheikh/);
  assert.match(s,/Nobody lives in the park/);
});

test('the park is described as reduced by the cession of the two islands',()=>{
  assert.match(itemTexts('history'),/Tiran and Sanafir were part of it/);
});

test('the dive sites are named and not merged',()=>{
  const s=itemTexts('see');
  for(const n of['Shark Reef','Yolanda Reef','South Bereika','Marsa Ghozlani','Old Quay','Shark Observatory','Thistlegorm'])assert.ok(s.includes(n),'see copy misses '+n);
});

test('the birds are given as a seasonal bottleneck',()=>{
  const s=itemTexts('see');
  assert.match(s,/bottleneck for migratory soaring birds/);
  assert.match(s,/white stork/);
});

test('no prices or hours are stated as current',()=>{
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

test('the hero blurb matches the see lead in the south-sinai profile',async()=>{
  const fs=await import('node:fs/promises');
  const prof=JSON.parse(await fs.readFile(new URL('../src/lib/encyclopedia/governorate-profiles.json',import.meta.url),'utf8'));
  const kp=prof['south-sinai'].key_places.find((p:any)=>p.place_id==='ras-muhammad-national-park');
  assert.equal(kp.summary.en,a.see.en);
  assert.equal(kp.summary.ar,a.see.ar);
});

test('there is no atlas entry, and the article carries its own point',()=>{
  assert.equal((atlas as any[]).some((p:any)=>p.id==='ras-muhammad-national-park'),false);
  assert.equal(a.map.source,'https://en.wikipedia.org/wiki/Ras_Muhammad_National_Park');
});

test('reviewedAt records the editorial pass and does not move for the number audit',()=>{
  assert.equal(a.reviewedAt,'2026-12-26');
});

test('numberAudit records this pass',()=>{assert.equal(a.numberAudit,'2027-01-01');});
