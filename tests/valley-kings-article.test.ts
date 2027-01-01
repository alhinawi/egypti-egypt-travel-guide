import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
const a=(articles as any)['valley-kings'];
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Valley of the Kings history runs from the peak to the visitor centre',()=>{
  assert.equal(a.history.items.length,7);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['al-qurn','medjay','thutmose i','ineni','1539','1075','ta-sekhet-ma','twenty of the tombs','65','63','kv54','kv5','120 chambers','setnakhte','amenmesse','tutankhamun','1922','1979'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>350,'Arabic history lead is thin');
});

test('the Valley of the Kings leads carry no years, so the items own the timeline',()=>{
  for(const s of[a.history.en,a.history.ar,a.see.en,a.see.ar])assert.doesNotMatch(s,/\b1[6-9]\d\d\b|\b20\d\d\b/);
});

test('the history lead does not retell the item facts',()=>{
  assert.doesNotMatch(a.history.en,/1922|Tutankhamun|KV5|Setnakhte|UNESCO|Thutmose/i);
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

test('the tomb count is given as each reference has it, with no verdict',()=>{
  const h=itemTexts('history');
  assert.match(h,/65 tombs and chambers/);
  assert.match(h,/at least 63/);
  assert.match(h,/63/);
  assert.match(h,/each is given as it stands/);
  assert.doesNotMatch(h,/sources disagree/i);
});

test('the valley is explained as a chosen landscape, not an accident',()=>{
  const h=itemTexts('history');
  assert.match(h,/sun dies in the west/);
  assert.match(h,/Medjay/);
  assert.match(itemTexts('see'),/Mistress of the West/);
});

test('the rock is given as a reason the plans changed',()=>{
  const h=itemTexts('history');
  assert.match(h,/shale/);
  assert.match(h,/KV11/);
  assert.match(h,/bent-axis/);
});

test('the curse is labelled as a story about the find',()=>{
  const h=itemTexts('history');
  assert.match(h,/belong to the reception of the find rather than to the find/);
  assert.match(itemTexts('see'),/a story people told about the excavation/);
});

test('the see copy reads the two valleys, the peak, the walls and the emptiness',()=>{
  const see=itemTexts('see');
  for(const s of['East Valley','Valley of the Monkeys','Mistress of the West','KV5','robbed in antiquity','bent axis'])assert.ok(see.includes(s),'see copy misses '+s);
  assert.match(a.see.en,/The landscape is the first thing to read/);
  assert.match(arAll('see'),/الوادي الشرقي/);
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

test('the hero blurb matches the see lead in the profile entry filed under the longer id',async()=>{
  const fs=await import('node:fs/promises');
  const prof=JSON.parse(await fs.readFile(new URL('../src/lib/encyclopedia/governorate-profiles.json',import.meta.url),'utf8'));
  const kp=prof['luxor'].key_places.find((p:any)=>p.place_id==='valley-of-the-kings');
  assert.equal(kp.summary.en,a.see.en);
  assert.equal(kp.summary.ar,a.see.ar);
  const atlas=JSON.parse(await fs.readFile(new URL('../src/lib/atlas-places.json',import.meta.url),'utf8'));
  assert.equal(atlas.find((p:any)=>p.id==='valley-kings'),undefined);
});

test('reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-28');assert.equal(a.numberAudit,'2027-01-01');
});
