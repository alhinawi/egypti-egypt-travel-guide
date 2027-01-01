import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
const a=(articles as any)['bab-al-futuh'];
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Bab al-Futuh history runs from the brick walls to the Venetian painting',()=>{
  assert.equal(a.history.items.length,6);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['jawhar','969','badr al-jamali','1087','bab al-iqbal','machicoulis','ram','sidi zouk','vaulted chamber','carpaccio'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>350,'Arabic history lead is thin');
});

test('the Bab al-Futuh leads carry no years, so the items own the timeline',()=>{
  for(const s of[a.history.en,a.history.ar,a.see.en,a.see.ar])assert.doesNotMatch(s,/\b1[6-9]\d\d\b|\b20\d\d\b/);
});

test('the history lead does not retell the item facts',()=>{
  assert.doesNotMatch(a.history.en,/Jawhar|Badr|Iqbal|machicoulis|ram|Carpaccio/i);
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

test('the naming stories are labelled as stories',()=>{
  const h=itemTexts('history');
  assert.match(h,/gives the stories that grew around the name and marks them as stories/);
  assert.match(h,/Maghribi traders/);
  assert.doesNotMatch(h,/sources disagree/i);
});

test('the gate is dated to Badr al-Jamali, not to the tenth-century foundation',()=>{
  const h=itemTexts('history');
  assert.match(h,/rebuilt the walls and gates in stone/);
  assert.match(h,/completed in 1087 together with Bab al-Nasr/);
});

test('the see copy reads the face, the arch, the overhang and the passage',()=>{
  const see=itemTexts('see');
  for(const s of['rounded fronts','carved lattice of lozenges','rams\' heads','cushion-shaped voussoirs','boiling oil','Sidi Zouk','Bab Zuwayla','check'])assert.ok(see.includes(s),'see copy misses '+s);
  assert.match(a.see.en,/read the face/);
  assert.match(arAll('see'),/العقد/);
});

test('the see copy says where the gate stands relative to the living street',()=>{
  const see=itemTexts('see');
  assert.match(see,/northern doorway of Al-Muizz Street/);
  assert.match(see,/use it as a street rather than an exhibit/);
});

test('no prices or hours are stated as current',()=>{
  const see=itemTexts('see');
  assert.doesNotMatch(see,/EGP|ticket price|opening hours|entrance fee|per person|\d\d:\d\d|free of charge/i);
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
  assert.equal(a.reviewedAt,'2026-12-17');
});

test('the figures that lost their second publisher are gone',()=>{const all=[a.history.en,a.see.en,...a.history.items.map((i:any)=>i.text.en),...a.see.items.map((i:any)=>i.text.en)].join(' ');for(const bad of['twenty-two metres','twenty-three','1502'])assert.ok(!all.includes(bad),'an unsourced figure came back: '+bad);const ar=[a.history.ar,a.see.ar,...a.history.items.map((i:any)=>i.text.ar),...a.see.items.map((i:any)=>i.text.ar)].join(' ');assert.ok(!ar.includes('اتنين وعشرين متر')&&!ar.includes('1502'),'an unsourced figure came back in Arabic')});
test('the dated figures that stayed are the ones two publishers carry',()=>{const all=[a.history.en,...a.history.items.map((i:any)=>i.text.en)].join(' ');for(const good of['969','1087','1092'])assert.ok(all.includes(good),'missing '+good)});
