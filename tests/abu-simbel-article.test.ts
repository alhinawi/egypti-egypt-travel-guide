import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['abu-simbel'];
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Abu Simbel history runs from Ramesses to the rescue',()=>{
  assert.equal(a.history.items.length,8);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['230 kilometres','300 by road','290 kilometres','1979','88','second cataract','nefertari','1264 to 1244','1274','20 metres','35 metres','22 baboons','kadesh','1813','burckhardt','1817','belzoni','1959','60 metres','june 1963','30 tons','65 metres','200 metres','1968'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>250,'Arabic history lead is thin');
});

test('the history leads carry no years, so the items own the timeline',()=>{
  for(const s of[a.history.en,a.history.ar])assert.doesNotMatch(s,/\b1[6-9]\d\d\b|\b20\d\d\b/);
});

test('every history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      assert.ok(i.text.en&&i.text.ar&&i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
  for(const u of a.history.sources)assert.ok(u.startsWith('https://'));
  for(const u of a.see.sources)assert.ok(u.startsWith('https://'));
});

test('the distance and the date conflicts are carried with both figures and no verdict',()=>{
  const h=itemTexts('history');
  assert.match(h,/about 230 kilometres to the south-west/);
  assert.match(h,/about 290 kilometres south-west of the city/);
  assert.match(h,/infobox gives 1274 BCE/);
  assert.match(h,/copy carries the range and the single earlier figure side by side and resolves nothing/);
  assert.doesNotMatch(h,/sources disagree/i);
});

test('the sun dates are given with both sources named, and the birthday reading is not asserted',()=>{
  const all=itemTexts('history')+' '+itemTexts('see');
  assert.match(all,/22 February and 22 October/);
  assert.match(all,/equinoxes/);
  assert.match(all,/UNESCO/);
  assert.match(all,/neither of those pages says it/);
});

test('the rescue is given with its scheme and its numbers',()=>{
  const h=itemTexts('history');
  assert.match(h,/the choice of the Swedish VBB proposal in June 1963/);
  assert.match(h,/cut the temples into blocks, lift them and rebuild them/);
});

test('the visitor is told to check the current position and no prices are given',()=>{
  const all=itemTexts('history')+' '+itemTexts('see')+' '+a.see.en;
  assert.match(all,/check the current position/);
  assert.doesNotMatch(all,/EGP|ticket price|opening hours|entrance fee|per person|\d\d:\d\d|\bLE\b/i);
});

test('the Arabic copy is clean of Latin, Cyrillic, question marks, hyphen ranges and tatweel',()=>{
  const all=[arAll('history'),arAll('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/[\u0400-\u04FF]/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/ل\d/);
  assert.doesNotMatch(all,/[٠-٩]/);
  assert.doesNotMatch(all,/ل\d/,'no lam glued to a number');
  assert.doesNotMatch(all,/يصل 20/,'no bare yasil 20');
});

test('the hero blurb matches the see lead in the profile and the catalogue',()=>{
  const p=places.find(x=>x.id==='abu-simbel');
  assert.ok(p);
  assert.equal(p!.description.en,a.see.en);
  assert.equal(p!.description.ar,a.see.ar);
});

test('reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-20');
});
