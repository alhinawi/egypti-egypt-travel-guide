import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
const a=(articles as any)['dahab-mountains'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arItems=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ');

test('Dahab mountains stay a landscape and never become one named summit',()=>{
  assert.match(a.see.en,/rather than one specifically named summit/);
  const t=items('see').toLowerCase();
  for(const s of['wadi gnai','90 kilometres','87','rock-climbing','stargazing','desert safari','licensed local guide','canyon'])assert.ok(t.includes(s),'see copy misses '+s);
  assert.ok(a.see.items.length>=5);
});

test('every Dahab mountains item is bilingual and sourced to https',()=>{
  for(const i of a.see.items){
    assert.ok(i.text.en&&i.text.ar&&i.text.en.length>80&&i.text.ar.length>80,'item is thin');
    assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
    assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
  }
});

test('Dahab mountains states no prices or opening hours and sends the reader for permits',()=>{
  const joined=items('see')+' '+a.see.en;
  assert.match(joined,/check the current position/);
  assert.doesNotMatch(joined,/EGP|ticket price|opening hours|entrance fee|\bcost\b|\bprice\b|\bmillion\b/i);
});

test('Dahab mountains Arabic copy is clean of Latin and Arabic-Indic digits',()=>{
  const all=[a.see.ar,arItems('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/[٠-٩۰-۹]/);
  assert.doesNotMatch(all,/ـ/);
});
