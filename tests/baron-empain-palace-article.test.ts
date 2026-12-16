import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
const a=(articles as any)['baron-empain-palace'];
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Baron Empain history runs from the suburb to the reopening',()=>{
  assert.equal(a.history.items.length,6);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['heliopolis','alexandre marcel','angkor wat','odisha','georges-louis claude','reinforced concrete','billiar','elevator','helipolis basilica'.replace('helipolis','heliopolis'),'1952','2005','2007','2012','29 june 2020','arab contractors'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>350,'Arabic history lead is thin');
});

test('the Baron Empain leads carry no years, so the items own the timeline',()=>{
  for(const s of[a.history.en,a.history.ar,a.see.en,a.see.ar])assert.doesNotMatch(s,/\b1[6-9]\d\d\b|\b20\d\d\b/);
});

test('the history lead does not retell the item facts',()=>{
  assert.doesNotMatch(a.history.en,/Angkor|Marcel|Claude|Shiva|1929|1952|2020|tram/i);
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

test('the conflicting start dates are stated, not resolved',()=>{
  const h=itemTexts('history');
  assert.match(h,/The dates do not line up across the references/);
  assert.match(h,/1907 to 1911/);
  assert.match(h,/starts it in 1906/);
  assert.doesNotMatch(h,/sources disagree/i);
});

test('the legends are marked as legends',()=>{
  const h=itemTexts('history');
  assert.match(h,/The widely repeated stories say/);
  assert.match(h,/haunted reputation/);
});

test('the two restoration budgets are both attributed',()=>{
  const h=itemTexts('history');
  assert.match(h,/more than a hundred million pounds/);
  assert.match(h,/175 million/);
  assert.match(h,/sixteen million from Belgium/);
});

test('the see copy reads the garden, the carving and the roof',()=>{
  const see=itemTexts('see');
  for(const s of['Stand in the garden first','Shiva on a naga','spiral stair','Finish on the roof','tram car'])assert.ok(see.includes(s),'see copy misses '+s);
  assert.match(see,/check the current position/i);
  assert.match(a.see.en,/small for a palace/);
  assert.match(arAll('see'),/جنية/);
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

test('reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-16');
});
