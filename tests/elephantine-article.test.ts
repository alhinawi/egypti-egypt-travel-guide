import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import atlas from'../src/lib/atlas-places.json';
const a=(articles as any)['elephantine'];
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Elephantine history runs from the name to the mound and the museum',()=>{
  assert.equal(a.history.items.length,7);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['elephant','ivory','first cataract','3000 bc','first dynasty','granite','satet','khnum','anuket','1893 and 1910','410 bc','berlin','nilometer','strabo','excavation museum'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>320,'Arabic history lead is thin');
});

test('the Elephantine leads carry no years, so the items own the timeline',()=>{
  for(const s of[a.history.en,a.history.ar,a.see.en,a.see.ar])assert.doesNotMatch(s,/\b1[6-9]\d\d\b|\b20\d\d\b/);
});

test('the history lead does not retell the item facts',()=>{
  assert.doesNotMatch(a.history.en,/1822|Aramaic|Satet|Khnum|nilometer|Strabo/i);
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

test('the island size is given as each reference has it, with no verdict',()=>{
  const t=itemTexts('see');
  assert.match(t,/1\.6 kilometres/);
  assert.match(t,/450 metres/);
  assert.match(t,/1,500 metres by 500/);
  assert.match(t,/The size is given as each reference has it/);
  assert.doesNotMatch(itemTexts('history')+' '+t,/sources disagree/i);
});

test('the Eratosthenes well is placed where Strabo placed it',()=>{
  const h=itemTexts('history');
  assert.match(h,/Well of Eratosthenes/);
  assert.match(h,/was at Aswan, not Elephantine/);
  assert.match(h,/neither nilometer on the island would serve the purpose/);
});

test('the mound and the excavation museum are carried from the two institutes',()=>{
  const h=itemTexts('history');
  assert.match(h,/raised the settlement mound above twenty metres/);
  assert.match(h,/abandonment to the tenth or eleventh century AD/);
  assert.match(h,/excavation museum in 1998/);
});

test('the living villages are separate from the ruins',()=>{
  const s=itemTexts('see');
  assert.match(s,/two villages in the middle of it, Siyu and Kuti/);
  assert.match(s,/Siyu and Kuti/);
  assert.match(s,/sandy streets and coloured houses/);
  assert.match(arAll('see'),/سيو وكوتي/);
});

test('the triad debate is reported and not resolved',()=>{
  const h=itemTexts('history');
  assert.match(h,/daughter of Khnum and Satet or the sister of Satet/);
  assert.match(h,/it is debated/);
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

test('the hero blurb matches the see lead in the aswan profile',async()=>{
  const fs=await import('node:fs/promises');
  const prof=JSON.parse(await fs.readFile(new URL('../src/lib/encyclopedia/governorate-profiles.json',import.meta.url),'utf8'));
  const kp=prof['aswan'].key_places.find((p:any)=>p.place_id==='elephantine');
  assert.equal(kp.summary.en,a.see.en);
  assert.equal(kp.summary.ar,a.see.ar);
});

test('there is no atlas entry for this place, and the article carries its own point',()=>{
  assert.equal((atlas as any[]).some((p:any)=>p.id==='elephantine'),false);
  assert.equal(a.map.source,'https://en.wikipedia.org/wiki/Elephantine');
});

test('reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-27');
  assert.equal(a.sources_verified,true);
});
