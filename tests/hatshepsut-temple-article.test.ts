import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any).hatshepsut;
const hEn:string=a.history.en,hAr:string=a.history.ar,seeEn:string=a.see.en,seeAr:string=a.see.ar;
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arItems=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ');

test('the Hatshepsut history is an item list that builds the story',()=>{
  assert.equal(a.history.items.length,11);
  const t=(items('history')+' '+items('see')+' '+hEn).toLowerCase();
  for(const s of['djeser-djeseru','senenmut','hapuseneb','mentuhotep ii','37 metres','eighth pylon','punt','divine birth','amenhotep ii','naville','polish centre','po cocke'.replace('po cocke','pococke'),'1970 bce','1479','1458','24.5 metres','97 feet','273.5 metres'])assert.ok(t.includes(s),'history misses '+s);
});

test('the history keeps its unknowns as unknowns',()=>{
  const h=items('history');
  assert.match(h,/Who designed it is not settled on the English page and is settled on the Arabic one/);
  assert.match(h,/a personal grudge is the least likely one/);
  assert.match(arItems('history'),/مش محسوم/);
  assert.match(arItems('history'),/أقل الاحتمالات/);
  assert.doesNotMatch(h,/the architect was Senenmut\b/);
});

test('the height conflict is carried from both pages',()=>{
  const h=items('history');
  assert.match(h,/gives the height as 24.5 metres/);
  assert.match(h,/gives the height as 97 feet, about 30 metres/);
  assert.match(h,/The measurements are close but the height is not/);
});

test('the see section carries six items with their own sources',()=>{
  assert.equal(a.see.items.length,6);
  for(const i of a.see.items){
    assert.ok(i.name.en&&i.name.ar&&i.text.en&&i.text.ar);
    assert.ok(i.source_urls.length>=2);
    assert.ok(i.source_urls.every((s:string)=>s.startsWith('https://')));
  }
  assert.match(seeEn,/three terraces/);
  assert.match(a.see.items[0].text.en,/closed by porticoes/);
  assert.match(a.see.items[1].text.en,/never finished/);
  assert.match(a.see.items[2].text.en,/Osiride statues of the queen/);
});

test('the location relative to the living town and the west bank is stated first',()=>{
  const h=items('history');
  assert.match(h,/west bank of the Nile opposite Luxor/);
  assert.match(h,/a separate day from the town and the east bank/);
});

test('no visit logistics are claimed',()=>{
  const all=[hEn,seeEn,...a.see.items.map((i:any)=>i.text.en)].join(' ');
  assert.doesNotMatch(all,/ticket|opening hours|entrance fee|EGP|guided tour|opened to the public|price/i);
});

test('the Arabic copy is Egyptian, Latin free and tatweel free',()=>{
  const all=[hAr,seeAr,...a.see.items.map((i:any)=>i.text.ar+' '+i.name.ar)].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{2,}/);
  assert.ok(!all.includes('\u0640'));
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/ل\d/);
  assert.doesNotMatch(all,/[٠-٩]/);
  for(const bad of['بغرضه','بوظيفته','في إطار','بشكل متعمد','بصورة'])assert.ok(!all.includes(bad),'calque: '+bad);
});

test('the hero blurb matches the see lead in the catalogue',()=>{
  const p=places.find(x=>x.id==='hatshepsut');
  assert.ok(p);
  assert.equal(p!.description.en,a.see.en);
  assert.equal(p!.description.ar,a.see.ar);
});

test('no see item or description number rests on one publisher',()=>{
  const nums=/\b(?:120|75|22|26|5\.2|7\.8)\b/;
  const text=[a.see.en,...a.see.items.map((i:any)=>i.text.en)].join(' ');
  assert.doesNotMatch(text,nums,'a single-publisher measurement is still in the see copy');
});

test('every source is https and the article records its review date',()=>{
  for(const k of['history','see']){
    assert.ok(a[k].source_urls.every((s:string)=>s.startsWith('https://')));
    for(const i of a[k].items)assert.ok(i.source_urls.every((s:string)=>s.startsWith('https://')));
  }
  assert.equal(a.reviewedAt,'2026-12-28');assert.equal(a.numberAudit,'2026-12-28');
  assert.equal(a.sources_verified,true);
});

test('the Egyptian temple name is transliterated, not left as the word for bridge',()=>{
  const h=a.history.ar+' '+arItems('history');
  assert.ok(h.includes('دجسر دجسرو'),'the Arabic must carry the temple name');
  assert.ok(!h.includes('جسر جسرو'),'جسر جسرو reads as bridge bridge, not the temple name');
  assert.doesNotMatch(h,/سموه جسر/);
});

test('the re-verified history items each carry a publisher outside Wikipedia',()=>{
  for(const n of [0,1,2,4,5,8,9,10]){
    const fams=new Set(a.history.items[n].source_urls.map((u:string)=>new URL(u).hostname.replace(/^www\./,'')));
    const outside=[...fams].filter(f=>!/wikipedia\.org$/.test(f as string));
    assert.ok(outside.length>0,`history item ${n+1} rests on Wikipedia alone`);
  }
});

test('the three published reign spans are all named',()=>{
  const h=items('history');
  assert.match(h,/coregency of about 1479 to 1473 and a sole reign of about 1473 to 1458/);
  assert.match(h,/the Ministry dates her to about 1473 to 1458/);
});
