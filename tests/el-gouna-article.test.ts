import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
const a=(articles as any)['el-gouna'];
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the El Gouna history runs from the founding to the marinas',()=>{
  assert.equal(a.history.items.length,7);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['1990','orascom','samih sawiris','10 kilometres','20 islands','36.8','alfredo freda','michael graves','nubian','hospital','bibliotheca alexandrina','naguib sawiris','2017','2022','fanadir','680'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>350,'Arabic history lead is thin');
});

test('the El Gouna leads carry no years, so the items own the timeline',()=>{
  for(const s of[a.history.en,a.history.ar,a.see.en,a.see.ar])assert.doesNotMatch(s,/\b1[6-9]\d\d\b|\b20\d\d\b/);
});

test('the history lead does not retell the item facts',()=>{
  assert.doesNotMatch(a.history.en,/Orascom|Sawiris|Nubian|Wikipedia|marina|festival|hospital/i);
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

test('the town is described as planned rather than grown',()=>{
  assert.match(a.history.en,/designed rather than grown/);
  assert.match(itemTexts('history'),/made to look like the Egyptian countryside and Nubian villages/);
});

test('the distances are given as each source states them, with no verdict',()=>{
  const see=itemTexts('see');
  for(const s of['20 kilometres','25 kilometres','22 kilometres','470'])assert.ok(see.includes(s),'see copy misses '+s);
  assert.doesNotMatch(see,/sources disagree|the correct figure/i);
});

test('the festival is dated and its broken calendar is flagged',()=>{
  const h=itemTexts('history');
  assert.match(h,/founded in 2017/);
  assert.match(h,/2022 edition cancelled/);
  assert.match(h,/checking before planning a trip around it/);
});

test('the see copy reads the town as a plan',()=>{
  const see=itemTexts('see');
  for(const s of['Abu Tig Marina','Tamr Henna Square','Downtown','kiting stations','Zeytuna Beach','Church of St. Mary and the Archangels'])assert.ok(see.includes(s),'see copy misses '+s);
  assert.match(a.see.en,/walk it as a plan/);
  assert.match(arAll('see'),/شبكة البحيرات/);
});

test('no prices or hours are stated as current',()=>{
  const see=itemTexts('see');
  assert.doesNotMatch(see,/EGP|ticket price|opening hours|entrance fee|per person|\d\d:\d\d/i);
});

test('the Arabic copy is clean of Latin, hyphen ranges, tatweel and foreign letters',()=>{
  const all=[arAll('history'),arAll('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/[\u06a9\u06cc\u06af]/);
  assert.doesNotMatch(all,/[٠-٩]/);
});

test('the hero blurb matches the see lead in the governorate profile',async()=>{
  const fs=await import('node:fs/promises');
  const prof=JSON.parse(await fs.readFile(new URL('../src/lib/encyclopedia/governorate-profiles.json',import.meta.url),'utf8'));
  const kp=prof['red-sea'].key_places.find((p:any)=>p.place_id==='el-gouna');
  assert.equal(kp.summary.en,a.see.en);
  assert.equal(kp.summary.ar,a.see.ar);
});

test('el-gouna has no atlas-places entry, so the atlas keeps its own places',async()=>{
  const fs=await import('node:fs/promises');
  const atlas=JSON.parse(await fs.readFile(new URL('../src/lib/atlas-places.json',import.meta.url),'utf8'));
  assert.equal(atlas.find((p:any)=>p.id==='el-gouna'),undefined);
});

test('reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-17');
});
