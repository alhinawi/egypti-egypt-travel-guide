import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
const a=(articles as any)['bab-al-nasr'];
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Bab al-Nasr history runs from Jawhar to Napoleon',()=>{
  assert.equal(a.history.items.length,6);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['jawhar al-siqilli','bab al-\'izz','480','muharram','shahada','helicoidal','baybars','qalawun','tour courbin','tour julien','thomas-prosper julien','bab al-futuh','1087'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>350,'Arabic history lead is thin');
});

test('the gate leads carry no years, so the items own the timeline',()=>{
  for(const s of[a.history.en,a.history.ar,a.see.en,a.see.ar])assert.doesNotMatch(s,/\b1[6-9]\d\d\b|\b20\d\d\b/);
});

test('the history lead does not retell the item facts',()=>{
  assert.doesNotMatch(a.history.en,/Jawhar|Badr|Napoleon|Baybars|1087|helicoidal|shahada/i);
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

test('the rival attribution of the stone gate is stated, not resolved',()=>{
  const h=itemTexts('history');
  assert.match(h,/The Arabic reference's opening line gives the stone gate to Jawhar/);
  assert.match(h,/both give the present gate to Badr in 1087/);
  assert.doesNotMatch(h,/sources disagree/i);
});

test('the see copy reads the gate outside, inside and in its street',()=>{
  const see=itemTexts('see');
  for(const s of['semicircular arch','carved in raised relief','foundation inscription','guard rooms','Bab al-Futuh','check the current position'])assert.ok(see.includes(s),'see copy misses '+s);
  assert.match(a.see.en,/Read the gate from the outside first/);
  assert.match(arAll('see'),/باب النصر|برجين مربعين/);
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
  assert.doesNotMatch(all,/[٠-٩]/);
});

test('the see lead is long enough to serve as a blurb if this place is added to the atlas',()=>{
  assert.ok(a.see.en.length>=90);
  assert.ok(a.see.ar.length>=90);
});

test('reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-28');assert.equal(a.numberAudit,'2026-12-28');
});
