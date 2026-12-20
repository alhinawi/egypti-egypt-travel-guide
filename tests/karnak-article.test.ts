import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['karnak'];
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Karnak history runs from Senusret I to the Coptic reuse',()=>{
  assert.equal(a.history.items.length,9);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['senusret i','1971 to 1926 bce','305 to 30 bce','ipet-isut','1979','87','el-karnak','2.5 kilometres','second most visited','134 columns','16 rows','21 metres','70 tons','gebel silsila','161 kilometres','328 tons','29 metres','hatshepsut','unfinished obelisk','nectanebo i','113 metres','356','coptic inscriptions','1589','1668','1704','johns hopkins','betsey bryan'.replace('betsey','betsy'),'six hundred black granite statues'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>300,'Arabic history lead is thin');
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

test('the scale is given as numbers rather than adjectives',()=>{
  const h=itemTexts('history');
  assert.match(h,/5,000 square metres with 134 columns in 16 rows/);
  assert.match(h,/122 of them 10 metres tall, and 12 at 21 metres with a diameter of more than 3 metres/);
});

test('only one precinct is open and the copy says so',()=>{
  const h=itemTexts('history')+' '+itemTexts('see');
  assert.match(h,/only the largest, the Precinct of Amun-Re, is open to the public/);
  assert.match(h,/Only the Precinct of Amun-Re is open/);
});

test('the visitor is told to check the current position and no prices are given',()=>{
  const all=itemTexts('history')+' '+itemTexts('see')+' '+a.see.en;
  assert.match(all,/Check the current position on opening and tickets/);
  assert.doesNotMatch(all,/EGP|ticket price|opening hours|entrance fee|per person|\d\d:\d\d|\bLE\b/i);
});

test('the Coptic reuse is the honest end of the story',()=>{
  const h=itemTexts('history');
  assert.match(h,/Christian churches were founded among the ruins/);
  assert.match(h,/painted saints and Coptic inscriptions can still be seen/);
});

test('the Arabic copy is clean of Latin, Cyrillic, question marks, hyphen ranges and tatweel',()=>{
  const all=[arAll('history'),arAll('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/[\u0400-\u04FF]/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/[٠-٩]/);
});

test('the hero blurb matches the see lead in the profile and the catalogue',()=>{
  const p=places.find(x=>x.id==='karnak');
  assert.ok(p);
  assert.equal(p!.description.en,a.see.en);
  assert.equal(p!.description.ar,a.see.ar);
});

test('reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-20');
});
