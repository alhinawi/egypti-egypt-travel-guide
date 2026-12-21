import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['manial-palace'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Manial history runs from the land to the restoration',()=>{
  assert.equal(a.history.items.length,12);
  const t=(items('history')+' '+items('see')+' '+a.history.en).toLowerCase();
  for(const s of['roda island','qasr al-aini','61,711','5,000','mustafa fadl pasha','1888','jean claude arshid','1319 to 1348 ah','1900 to 1929','1901','1902','1875','9 november 1875','17 march 1954','qubbat afandina','mohamed afifi','1963','1,180','180 double rooms','1991','2005','2015','34,000','golden hall','aubusson','mahmal','abdulmejid'])assert.ok(t.includes(s),'history misses '+s);
});

test('the location relative to the living island is stated first',()=>{
  const h=items('history');
  assert.match(h,/northern end of Roda Island/);
  assert.match(h,/working island with streets and neighbours around it/);
  assert.match(h,/Sayyida Zeinab/);
});

test('the building dates conflict three ways and all are carried',()=>{
  const h=items('history');
  assert.match(h,/1319 to 1348 AH, which it gives as 1900 to 1929/);
  assert.match(h,/building began in 1901 and that the prince bought the land in 1902/);
  assert.match(h,/English infobox on the same page gives 1875/);
  assert.match(h,/Nobody is corrected here/);
  assert.doesNotMatch(h,/sources disagree/i);
});

test('the private museum count contradicts itself and both figures stay',()=>{
  const h=items('history');
  assert.match(h,/fifteen halls around a courtyard/);
  assert.match(h,/Fifteen against fourteen is carried as the references give it/);
});

test('the prince is his own architect with the inscription as evidence',()=>{
  const h=items('history');
  assert.match(h,/He was his own architect/);
  assert.match(h,/dated 1348 AH, names both of them/);
});

test('the hotel in the garden and its removal are told',()=>{
  const h=items('history');
  assert.match(h,/Manial Palace Hotel inside the garden/);
  assert.match(h,/demolishing the chalets/);
});

test('the visit is rooms and stairs with the garden out of the tour',()=>{
  const s=items('see');
  assert.match(s,/garden is not included in the tour/);
  assert.match(s,/rooms-and-stairs visit/);
  assert.match(s,/check the current position/);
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

test('no prices, no clock times, no money of any kind',()=>{
  const all=items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en;
  assert.doesNotMatch(all,/EGP|\bLE\b|£|\$|entrance fee|ticket price|\d\d:\d\d|\b\d+ ?(?:am|pm)\b|dirham|dinar|pounds|free of charge|free entry/i);
});

test('the Arabic copy is clean of Latin, tatweel, lam-digit, Arabic-Indic digits and question marks',()=>{
  const all=arAll('history')+' '+arAll('see');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/[\u0400-\u04FF]/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/ل\d/);
  assert.doesNotMatch(all,/[٠-٩]/);
  assert.doesNotMatch(all,/؟/);
});

test('the hero blurb matches the see lead in the catalogue',()=>{
  const p=places.find(x=>x.id==='manial-palace');
  assert.ok(p);
  assert.equal(p!.description.en,a.see.en);
  assert.equal(p!.description.ar,a.see.ar);
});

test('reviewedAt records this pass',()=>{assert.equal(a.reviewedAt,'2026-12-22');});
