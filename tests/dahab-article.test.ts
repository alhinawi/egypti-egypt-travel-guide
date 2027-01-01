import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
const a=(articles as any)['dahab'];
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Dahab history runs from the name to the distance problem',()=>{
  assert.equal(a.history.items.length,7);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['gold','deuteronomy','nabataean','1990s','1982','masbat','mashraba','medina'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.doesNotMatch(t,/3,169|4,479|1,083|80 kilometres|21 metres/,'the town figures and distances rest on one publisher');
  assert.ok(a.history.ar.length>350,'Arabic history lead is thin');
});

test('the Dahab leads carry no years, so the items own the timeline',()=>{
  for(const s of[a.history.en,a.history.ar,a.see.en,a.see.ar])assert.doesNotMatch(s,/\b1[6-9]\d\d\b|\b20\d\d\b/);
});

test('the history lead does not retell the item facts',()=>{
  assert.doesNotMatch(a.history.en,/1982|Nabataean|1990s|Blue Hole|Asala|Asalah/i);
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

test('the Nabataean port is attributed to the Arabic reference alone',()=>{
  const h=itemTexts('history');
  assert.match(h,/Nabataean/);
  assert.match(h,/The English reference does not mention the Nabataean phase at all/);
});

test('the district conflict is reported rather than smoothed',()=>{
  const h=itemTexts('history');
  assert.match(h,/in the north/);
  assert.match(h,/in the south/);
  assert.match(h,/is two things side by side/);
  assert.doesNotMatch(h,/sources disagree/i);
});

test('the distances are reported as a disagreement without figures',()=>{
  const h=itemTexts('history');
  assert.match(h,/the distance to Sharm el-Sheikh comes out differently/);
  assert.doesNotMatch(h,/80 kilometres|81 in the state|90 in the tourism|100 in the Arabic/,'the four distances are not published');
});

test('the Blue Hole is described with its numbers and its two reputations',()=>{
  const see=itemTexts('see');
  assert.match(see,/The depth figures are not printed here/);
  assert.match(see,/most diver fatalities in the world/);
  assert.match(see,/more than a hundred deaths/);
  assert.match(see,/no more dangerous than any other site in the Red Sea/);
});

test('the Bedouin side is given with its share of the population',()=>{
  assert.match(itemTexts('see'),/al-Asala holds most of the town's residents/);
  assert.match(arAll('see'),/العسلة/);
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
  const kp=prof['south-sinai'].key_places.find((p:any)=>p.place_id==='dahab');
  assert.equal(kp.summary.en,a.see.en);
  assert.equal(kp.summary.ar,a.see.ar);
});

test('reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-26');
});
