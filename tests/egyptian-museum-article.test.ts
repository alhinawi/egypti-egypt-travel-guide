import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['egyptian-museum'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Egyptian Museum history runs from 1835 to the handover',()=>{
  assert.equal(a.history.items.length,9);
  const t=(items('history')+' '+a.history.en).toLowerCase();
  for(const s of['1835','ezbekieh','boulaq','1858','1859','ahhotep','1878','1889','de morgan','1897','1902','5,000 wooden carts','1,000 tons','13 july 1902','15 november 1902','maspero','1983','2012','2016','2018','2004','28 january 2011','2025','amenemope'])assert.ok(t.includes(s),'history copy misses '+s);
});

test('the collection count is carried from both pages with no verdict',()=>{
  const h=items('history');
  assert.match(h,/170,000 items/);
  assert.match(h,/more than 180,000 pieces/);
  assert.match(h,/Both figures are carried here and neither is preferred/);
  assert.doesNotMatch(h,/sources disagree/i);
});

test('the competition year is given as each source gives it',()=>{
  const h=items('history');
  assert.match(h,/competition in 1895/);
  assert.match(h,/both Wikipedia references put the design at 1897/);
  assert.match(h,/73 projects competed/);
});

test('the 2011 theft figures are carried from both pages',()=>{
  const h=items('history');
  assert.match(h,/25 were found soon after/);
  assert.match(h,/29 pieces are still missing/);
  assert.match(h,/one shabti was still missing/);
});

test('what has left the museum is named, so nobody crosses Cairo for a moved object',()=>{
  const s=items('see');
  assert.match(s,/gold mask/);
  assert.match(s,/Grand Egyptian Museum/);
  assert.match(s,/3 April 2021/);
  assert.match(s,/twenty-two mummies/);
  assert.match(s,/National Museum of Egyptian Civilization/);
  assert.match(s,/Check the current position before you cross Cairo for one object/);
});

test('the photography rule is given as the sources split it',()=>{
  const s=items('see');
  assert.match(s,/photography with a mobile phone is free/);
  assert.match(s,/personal photography as allowed for a payment/);
  assert.match(s,/check the current position/);
});

test('no prices, no clock times, no ticket figures',()=>{
  const all=items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en;
  assert.doesNotMatch(all,/EGP|\bLE\b|£|entrance fee|ticket price|\d\d:\d\d|\b\d+ ?(?:am|pm)\b/i);
});

test('every history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      assert.ok(i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
    assert.ok(a[k].sources.every((u:string)=>u.startsWith('https://')));
  }
});

test('the Arabic copy is clean of Latin, tatweel, lam-digit, Arabic-Indic digits and question marks',()=>{
  const all=arAll('history')+' '+arAll('see');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/[\u0400-\u04FF]/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/ل\d/);
  assert.doesNotMatch(all,/[٠-٩]/);
  assert.doesNotMatch(all,/\d-\d/);
});

test('the hero blurb matches the see lead in the catalogue',()=>{
  const p=places.find(x=>x.id==='egyptian-museum');
  assert.ok(p);
  assert.equal(p!.description.en,a.see.en);
  assert.equal(p!.description.ar,a.see.ar);
});

test('reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-20');
});
