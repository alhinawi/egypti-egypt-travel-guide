import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
const a=(articles as any)['luxor-temple'];
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Luxor Temple history runs from the name to the excavation',()=>{
  assert.equal(a.history.items.length,7);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['ipet-resyt','royal ka','hatshepsut','amenhotep iii','amenhotep son of hapu','divine birth','great colonnade','ramesses ii','1836','opet festival','diocletian','maspero','1884','mosque','reference 87'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>350,'Arabic history lead is thin');
});

test('the Luxor Temple leads carry no years, so the items own the timeline',()=>{
  for(const s of[a.history.en,a.history.ar,a.see.en,a.see.ar])assert.doesNotMatch(s,/\b1[6-9]\d\d\b|\b20\d\d\b/);
});

test('the history lead does not retell the item facts',()=>{
  assert.doesNotMatch(a.history.en,/1836|Ramesses|mosque|Maspero|UNESCO|Opet|Hatshepsut/i);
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

test('the purpose of the temple is given with the Epigraphic Survey reading attributed',()=>{
  const h=itemTexts('history');
  assert.match(h,/renewal of kingship/);
  assert.match(h,/Epigraphic Survey/);
  assert.match(h,/royal ka/);
  assert.match(h,/The two readings are given as they stand|given as they stand/);
});

test('the obelisks and the pylon are dated and the Paris obelisk is placed',()=>{
  const h=itemTexts('history');
  assert.match(h,/Place de la Concorde/);
  assert.match(h,/since 1836/);
  assert.match(h,/Britannica/);
  assert.doesNotMatch(h,/25 metres|24 metres/);
});

test('the burial and the excavation are given with their numbers',()=>{
  const h=itemTexts('history');
  assert.match(h,/three quarters/);
  assert.match(h,/after 1884/);
  assert.match(h,/from the 1880s to the 1950s/);
  assert.match(h,/reference 87/);
  assert.match(h,/never removed and is still working/);
});

test('the see copy reads the axis, the pylon, the colonnade, the dark rooms and the mosque',()=>{
  const see=itemTexts('see');
  for(const s of['three kilometres south of Karnak','Place de la Concorde','seven colossal columns','Divine Birth','working mosque','Diocletian'])assert.ok(see.includes(s),'see copy misses '+s);
  assert.match(a.see.en,/runs along its axis/);
  assert.match(arAll('see'),/ممر الأساطين/);
});

test('the town context is stated: the temple stands inside the living city',()=>{
  assert.match(a.history.en,/still part of the town around it/);
  assert.match(itemTexts('see'),/continuous use by the neighbourhood/);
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

test('the hero blurb matches the see lead in the luxor profile and the atlas has no entry',async()=>{
  const fs=await import('node:fs/promises');
  const prof=JSON.parse(await fs.readFile(new URL('../src/lib/encyclopedia/governorate-profiles.json',import.meta.url),'utf8'));
  const kp=prof['luxor'].key_places.find((p:any)=>p.place_id==='luxor-temple');
  assert.equal(kp.summary.en,a.see.en);
  assert.equal(kp.summary.ar,a.see.ar);
  const atlas=JSON.parse(await fs.readFile(new URL('../src/lib/atlas-places.json',import.meta.url),'utf8'));
  assert.equal(atlas.find((p:any)=>p.id==='luxor-temple'),undefined);
});

test('reviewedAt records this pass and the number audit is on',()=>{
  assert.equal(a.reviewedAt,'2026-12-28');
  assert.equal(a.numberAudit,'2026-12-28');
});
