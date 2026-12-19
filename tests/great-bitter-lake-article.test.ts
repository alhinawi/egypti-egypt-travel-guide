import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import atlas from'../src/lib/atlas-places.json';
const a=(articles as any)['great-bitter-lake'];
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Great Bitter Lake history runs from the water to the Yellow Fleet',()=>{
  assert.equal(a.history.items.length,7);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['194 square kilometres','250 square kilometres','24 kilometres','23.2','4.1 percent','4.9 percent','pikrai limnai','lacus mori','pyramid texts','darius','chalouf stele','trajan','amr ibn al-as','767','1800','wadi tumilat','1859','1862','november 1869','yellow fleet','quincy','14 february 1945'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>300,'Arabic history lead is thin');
});

test('the Great Bitter Lake leads carry no years, so the items own the timeline',()=>{
  for(const s of[a.history.en,a.history.ar,a.see.en,a.see.ar])assert.doesNotMatch(s,/\b1[6-9]\d\d\b|\b20\d\d\b/);
});

test('the history lead does not retell the item facts',()=>{
  assert.doesNotMatch(a.history.en,/Darius|Trajan|Yellow Fleet|4\.1|Pyramid Texts|Quincy/i);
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

test('the areas are given for the single lake and the pair, with no verdict',()=>{
  const h=itemTexts('history');
  assert.match(h,/194 square kilometres for the Great Bitter Lake alone/);
  assert.match(h,/about 250 square kilometres in the Arabic reference/);
  assert.doesNotMatch(h+/ /+itemTexts('see'),/sources disagree/i);
});

test('the salinity is given with its history and its comparisons',()=>{
  const h=itemTexts('history');
  assert.match(h,/4\.1 percent/);
  assert.match(h,/4\.9 percent measured in the early twentieth century/);
  assert.match(h,/Dead Sea at about 34/);
});

test('the lake is described as recreated twice',()=>{
  assert.match(itemTexts('history'),/it has been recreated twice, once by a flood and once by engineers/);
});

test('the two modern dates are carried with their detail',()=>{
  const s=itemTexts('see');
  assert.match(s,/Quincy meeting of 14 February 1945/);
  assert.match(s,/fourteen ships held from 1967 to 1975/);
  assert.match(s,/Yellow Fleet/);
});

test('the lake is framed as part of the canal, not a beach',()=>{
  const s=itemTexts('see')+' '+a.see.en;
  assert.match(s,/there is no beach and no reserve here/);
  assert.match(s,/part of the canal rather than as a lake you visit on its own/);
});

test('the Lessepsian migration is given as the quiet story',()=>{
  const s=itemTexts('see');
  assert.match(s,/Lessepsian migration/);
  assert.match(s,/first recorded anti-Lessepsian mollusc/);
});

test('no prices or hours are stated as current',()=>{
  const all=itemTexts('history')+' '+itemTexts('see')+' '+a.see.en;
  assert.doesNotMatch(all,/EGP|ticket price|opening hours|entrance fee|per person|\d\d:\d\d/i);
});

test('the Arabic copy is clean of Latin, Cyrillic, question marks, hyphen ranges and tatweel',()=>{
  const all=[arAll('history'),arAll('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/[\u0400-\u04FF]/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/[٠-٩]/);
});

test('the hero blurb matches the see lead in the ismailia profile and the atlas entry',async()=>{
  const fs=await import('node:fs/promises');
  const prof=JSON.parse(await fs.readFile(new URL('../src/lib/encyclopedia/governorate-profiles.json',import.meta.url),'utf8'));
  const kp=prof['ismailia'].key_places.find((p:any)=>p.place_id==='great-bitter-lake');
  assert.equal(kp.summary.en,a.see.en);
  assert.equal(kp.summary.ar,a.see.ar);
  const at=(atlas as any[]).find((p:any)=>p.id==='great-bitter-lake');
  assert.equal(at.description.en,a.see.en);
  assert.equal(at.description.ar,a.see.ar);
});

test('reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-19');
});
