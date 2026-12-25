import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['port-said-lighthouse'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arItems=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the lighthouse history runs from the wooden light to the monument register',()=>{
  assert.equal(a.history.items.length,8);
  const t=(items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en).toLowerCase();
  for(const s of['1859','1869','1870','coignet','reinforced concrete','290 steps','2010','2011','check the current position'])assert.ok(t.includes(s),'article misses '+s);
});

test('the wooden light, the four lighthouses and the time ball are carried as facts',()=>{
  const h=items('history');
  assert.match(h,/wooden posts with a lantern on top, 20 metres high/);
  assert.match(h,/Rosetta, Burullus, near the tower of al-Izba at the Damietta mouth and at Port Said/);
  assert.match(h,/every three seconds/);
  assert.match(h,/at 8 in the morning, at midday and at 4 in the afternoon/);
});

test('the two opening dates are kept apart instead of merged',()=>{
  const h=items('history');
  assert.match(h,/completed in 1869, one week before the inauguration of the Suez Canal/);
  assert.match(h,/actually worked from February 1870/);
  assert.match(h,/A building finished and a light working are two different events/);
});

test('the height disagreement names both pages and both figures',()=>{
  const s=items('see');
  assert.match(s,/56 metres to the end of the lantern room and 65 metres including the glass lantern/);
  assert.match(s,/the English page records the tower at 56 metres/);
  assert.match(s,/the pages do not agree on/);
  assert.doesNotMatch(s,/sources disagree/i);
});

test('the construction is described by method, not as a claim of entry',()=>{
  const h=items('history');
  assert.match(h,/layers of 20 to 25 centimetres with iron wall ties/);
  assert.match(h,/first lighthouse in the world made of reinforced concrete/);
  const s=items('see');
  assert.match(s,/a monument you look at from the street, not an attraction with opening hours/);
});

test('every history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    assert.equal(a[k].items.length,8);
    for(const i of a[k].items){
      assert.ok(i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
});

test('every count in the English copy reads as a number in the Arabic copy',()=>{
  const en=(items('history')+' '+items('see')).toLowerCase();
  const ar=arItems('history')+' '+arItems('see');
  const pairs:[string,string][]=[
    ['1859','1859'],['1869','1869'],['1870','1870'],['20 metres','20 متر'],['25 miles','25 ميل'],
    ['2010','2010'],['2011','2011'],['56','56'],['65','65'],['290','290'],['4.40','4.40'],
    ['16.80','16.80'],['10.40','10.40'],['180','180'],['32','32'],['21','21'],
  ];
  for(const [e,arx] of pairs){
    assert.ok(en.includes(e),'English misses '+e);
    assert.ok(ar.includes(arx),'Arabic misses '+arx);
  }
});

test('no prices, no clock times, no money of any kind',()=>{
  const all=items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en;
  assert.doesNotMatch(all,/EGP|\bLE\b|£|\$|\bcost|\bprice|entrance fee|ticket|\d\d:\d\d|\b\d+ ?(?:am|pm)\b|\bdirham|\bdinar|\bpounds\b|\bmillion\b(?! years)|\+20-/i);
});

test('the Arabic copy is clean of Latin, tatweel, lam-digit, Arabic-Indic digits and question marks',()=>{
  const all=arItems('history')+' '+arItems('see');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/[\u0400-\u04FF]/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/لـ?\d/);
  assert.doesNotMatch(all,/[\u0660-\u0669]/);
  assert.doesNotMatch(all,/؟/);
});

test('the hero blurb matches the see lead in the catalogue',()=>{
  const p=places.find(x=>x.id==='port-said-lighthouse');
  assert.ok(p);
  assert.equal(p!.description.en,a.see.en);
  assert.equal(p!.description.ar,a.see.ar);
});
