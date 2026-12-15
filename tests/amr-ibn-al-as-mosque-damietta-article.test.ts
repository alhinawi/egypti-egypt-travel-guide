import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';import atlasRaw from'../src/lib/atlas-places.json';import profiles from'../src/lib/encyclopedia/governorate-profiles.json';
const a=(articles as any)['amr-ibn-al-as-mosque-damietta'];
const atlas:any[]=atlasRaw as any;
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Damietta mosque history runs from Miqdad to the reconstruction',()=>{
  assert.equal(a.history.items.length,6);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['miqdad ibn aswad','amr ibn al-as','21 ah','o\u0027kane','second mosque','fustat','byzantine','1106','1219','pelagius','cathedral of the holy virgin','1221','1249','john tristan','fariskur','aybak','1251','minbar','1369','al jabana','2004','arab contractors','8 may 2009'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>350,'Arabic history lead is thin');
});

test('the Damietta mosque leads carry no years, so the items own the timeline',()=>{
  for(const s of[a.history.en,a.history.ar,a.see.en,a.see.ar])assert.doesNotMatch(s,/\b1[6-9]\d\d\b|\b20\d\d\b/);
});

test('the history lead does not retell the item facts',()=>{
  assert.doesNotMatch(a.history.en,/Miqdad|Fustat|Pelagius|Tristan|Aybak|minbar|2009/i);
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

test('the mosque is pitched as a working building rather than a monument',()=>{
  const see=itemTexts('see');
  assert.match(a.see.en,/working mosque rather than a monument with a ticket/);
  assert.match(see,/check the current position/i);
  assert.doesNotMatch(see,/EGP|ticket price|opening hours|entrance fee|per person/i);
  assert.match(arAll('see'),/جامع شغال مش أثر بتذكرة/);
});

test('the second-mosque claim is attributed rather than asserted',()=>{
  const h=itemTexts('history');
  assert.match(h,/states flatly that it is the second mosque built in Egypt/);
  assert.match(h,/that is what some local sources say/);
  assert.match(h,/carries the claim with its owners rather than as settled fact/);
  assert.doesNotMatch(h,/is the second oldest mosque in Egypt\./i);
});

test('the present building is called a reconstruction',()=>{
  const h=itemTexts('history');
  assert.match(h,/has said he doubts the present building corresponds/);
  assert.match(h,/What you stand in is a reconstruction/);
});

test('the size disagreement is kept with all three figures',()=>{
  const see=itemTexts('see');
  for(const s of['3,420','4,600','60 metres by 54'])assert.ok(see.includes(s),'see copy misses '+s);
  assert.doesNotMatch(see,/sources disagree/i);
});

test('the national-day date conflict is reported, not smoothed',()=>{
  const see=itemTexts('see');
  assert.match(see,/dates that defeat to 1125/);
  assert.match(see,/does not fit the campaign/);
});

test('the Arabic copy is clean of Latin, hyphen ranges, tatweel and foreign letters',()=>{
  const all=[arAll('history'),arAll('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/[\u06a9\u06cc\u06af]/);
  assert.doesNotMatch(all,/[٠-٩]/);
});

test('the atlas and the Damietta profile carry the see lead and keep their sources',()=>{
  const p=atlas.find((x:any)=>x.id==='amr-ibn-al-as-mosque-damietta');
  assert.ok(p);
  for(const lang of ['en','ar'] as const){
    assert.ok(p.description[lang].length>=90);
    assert.ok(a.see[lang].includes(p.description[lang]));
  }
  const kp=(profiles as any)['damietta'].key_places.find((x:any)=>x.place_id==='amr-ibn-al-as-mosque-damietta');
  assert.ok(kp);
  for(const lang of ['en','ar'] as const)assert.equal(kp.summary[lang],p.description[lang]);
  assert.ok(kp.summary.sources.length>=1);
});

test('the Damietta mosque keeps its regional nearby and its eat block',()=>{
  assert.equal(a.nearby.scope,'regional');
  assert.ok(a.eat.length>=1);
});

test('reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-15');
});
