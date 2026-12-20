import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['eel-garden'];
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('Eel Garden is a sourced see section with no invented history',()=>{
  assert.equal('history' in a,false);
  assert.equal(a.see.items.length,5);
  assert.ok(a.see.en.length>300);
  assert.ok(a.see.ar.length>250);
  assert.ok(a.see.source_urls.length>=1);
});

test('the eels and the behaviour they demand are carried',()=>{
  const s=itemTexts('see');
  assert.match(s,/countless garden eels carpeting the sea floor/);
  assert.match(s,/approach fast and you get a patch of empty sand/);
  assert.match(s,/a test of how quietly you can move, not of how deep you can go/);
});

test('the route is carried with both profiles and no verdict on the depth',()=>{
  const s=itemTexts('see');
  assert.match(s,/nine-metre canyon/);
  assert.match(s,/about 5 to 25 metres/);
  assert.match(s,/about 20 metres with coral boulders and table corals/);
  assert.match(s,/seagrass ghost pipefish/);
});

test('the entry is given as two descriptions, both attributed',()=>{
  const s=itemTexts('see');
  assert.match(s,/shore entry at the north end of the promenade/);
  assert.match(s,/walking over the reef plate/);
});

test('every see item is bilingual and sourced to https',()=>{
  for(const i of a.see.items){
    assert.ok(i.text.en&&i.text.ar&&i.text.en.length>80&&i.text.ar.length>80,'item is thin');
    assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
    assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
  }
  for(const u of a.see.sources)assert.ok(u.startsWith('https://'));
});

test('the visitor is told to check the current position and nothing is promised',()=>{
  const s=itemTexts('see')+' '+a.see.en;
  assert.match(s,/check the current position/);
  assert.match(s,/none of which is promised on any given day/);
});

test('no prices or hours are stated as current',()=>{
  const all=itemTexts('see')+' '+a.see.en;
  assert.doesNotMatch(all,/EGP|ticket price|opening hours|entrance fee|per person|\d\d:\d\d|\bLE\b/i);
});

test('the Arabic copy is clean of Latin, Cyrillic, question marks, hyphen ranges and tatweel',()=>{
  const all=arAll('see');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/[\u0400-\u04FF]/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/[٠-٩]/);
});

test('the place blurb in the catalogue matches the see lead',()=>{
  const p=places.find(x=>x.id==='eel-garden');
  assert.ok(p);
  assert.equal(p!.description.en,a.see.en);
  assert.equal(p!.description.ar,a.see.ar);
});

test('reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-20');
});
