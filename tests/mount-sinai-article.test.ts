import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
const a=(articles as any)['mount-sinai'];
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Mount Sinai history runs from the names to the monastery at the foot',()=>{
  assert.equal(a.history.items.length,6);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['horeb','calvin','ibn ezra','shavuot','tur sina','wadi tuwa','sixteenth-century church',"moses' cave",'arabian-nubian shield','2,285','548','565','ninth century'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>350,'Arabic history lead is thin');
});

test('the Mount Sinai leads carry no years, so the items own the timeline',()=>{
  for(const s of[a.history.en,a.history.ar,a.see.en,a.see.ar])assert.doesNotMatch(s,/\b1[6-9]\d\d\b|\b20\d\d\b/);
});

test('the history lead does not retell the item facts',()=>{
  assert.doesNotMatch(a.history.en,/1934|Justinian|Calvin|Ibn Ezra|Shavuot|Horeb/i);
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

test('the identification is kept as tradition, not proof',()=>{
  const h=itemTexts('history');
  assert.match(h,/one of several locations claimed/);
  assert.match(h,/location of Horeb is disputed/);
  assert.match(h,/religious tradition rather than an archaeological proof/);
});

test('the etymology is given as suggestions',()=>{
  assert.match(itemTexts('history'),/Those are suggestions and are given as such/);
});

test('the three faiths are each given their own account',()=>{
  const h=itemTexts('history');
  assert.match(h,/Shavuot/);
  assert.match(h,/Moses' cave|summit chapel/);
  assert.match(h,/Tur Sinin/);
  assert.match(h,/Wadi Tuwa/);
});

test('the two routes and the timing are given with no prices',()=>{
  const see=itemTexts('see');
  assert.match(see,/Siket El Bashait/);
  assert.match(see,/3,750 steps of penitence/);
  assert.match(see,/about two and a half hours/);
  assert.match(see,/after midnight/);
  assert.match(see,/no prices/);
});

test('the height is the one two publishers carry, and the rest is gone',()=>{
  const h=itemTexts('history');
  assert.match(h,/2,285 metres/);
  assert.doesNotMatch(h,/2,287/,'the two-metre variant disappears on rounding and is not published');
  assert.doesNotMatch(h,/2,629/,'Mount Catherine is named without a height no second publisher carries');
  assert.doesNotMatch(h,/1934/,'the chapel year rests on one publisher');
});

test('the weather warning is sourced, not invented',()=>{
  const see=itemTexts('see');
  assert.match(see,/snow falling on the mountain in winter/);
  assert.match(see,/little year-round rain/);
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
  const kp=prof['south-sinai'].key_places.find((p:any)=>p.place_id==='mount-sinai');
  assert.equal(kp.summary.en,a.see.en);
  assert.equal(kp.summary.ar,a.see.ar);
  const atlas=JSON.parse(await fs.readFile(new URL('../src/lib/atlas-places.json',import.meta.url),'utf8'));
  assert.equal(atlas.find((p:any)=>p.id==='mount-sinai'),undefined);
});

test('reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-18');
});
