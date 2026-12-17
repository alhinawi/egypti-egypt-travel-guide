import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
const a=(articles as any)['menouf'];
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Menouf history runs from the name to the move of the capital',()=>{
  assert.equal(a.history.items.length,7);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['panouf','good island','minuf al-ulyah','mahallat menouf','bir nub','manoufis','thirtieth dynasty','362','joseph','heraclean','ibn hawqal','evliya','320 villages','1826','shibin el kom','french expedition'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>350,'Arabic history lead is thin');
});

test('the Menouf leads carry no years, so the items own the timeline',()=>{
  for(const s of[a.history.en,a.history.ar,a.see.en,a.see.ar])assert.doesNotMatch(s,/\b1[6-9]\d\d\b|\b20\d\d\b/);
});

test('the history lead does not retell the item facts',()=>{
  assert.doesNotMatch(a.history.en,/1826|Evliya|Ibn Hawqal|bishopric|railway|Panouf/i);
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

test('the name is given in both readings without a verdict',()=>{
  const h=itemTexts('history');
  assert.match(h,/the good island/);
  assert.match(h,/the good land/);
  assert.match(h,/as their sources have them/);
  assert.doesNotMatch(h,/sources disagree|the correct meaning/i);
});

test('the capital move is dated and the three administrative shapes are named',()=>{
  const h=itemTexts('history');
  assert.match(h,/1826/);
  assert.match(h,/Shibin El Kom/);
  assert.match(h,/al-Munufiyyatayn/);
  assert.match(h,/more centrally/);
});

test('the population figures are a series with the boundary problem named',()=>{
  const see=itemTexts('see');
  for(const s of['16,293','112,423','133,015','211,635','125,707'])assert.ok(see.includes(s),'see copy misses '+s);
  assert.match(see,/different boundaries/);
});

test('the see copy reads the canal, the rails, the mosques and the reused stone',()=>{
  const see=itemTexts('see');
  for(const s of['Bahr al-Fara','27 kilometre','Zawin Zayn al-Din','al-Jayyar mosque','al-Gindi street','398 furniture and iron workshops'])assert.ok(see.includes(s),'see copy misses '+s);
  assert.match(a.see.en,/no single sight to queue for/);
  assert.match(arAll('see'),/مجرى الترعة القديمة/);
});

test('the town is described as a working town, not a monument town',()=>{
  assert.match(a.history.en,/not a monument/);
  assert.match(a.see.en,/working Delta town/);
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

test('the hero blurb matches the see lead in the atlas and the governorate profile',async()=>{
  const fs=await import('node:fs/promises');
  const atlas=JSON.parse(await fs.readFile(new URL('../src/lib/atlas-places.json',import.meta.url),'utf8'));
  const entry=atlas.find((p:any)=>p.id==='menouf');
  assert.equal(entry.description.en,a.see.en);
  assert.equal(entry.description.ar,a.see.ar);
  const prof=JSON.parse(await fs.readFile(new URL('../src/lib/encyclopedia/governorate-profiles.json',import.meta.url),'utf8'));
  const kp=prof['monufia'].key_places.find((p:any)=>p.place_id==='menouf');
  assert.equal(kp.summary.en,a.see.en);
  assert.equal(kp.summary.ar,a.see.ar);
});

test('reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-18');
});
