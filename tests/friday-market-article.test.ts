import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
const a=(articles as any)['friday-market'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arItems=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ');

test('the Friday Market reads as a community market, not an archaeological bazaar',()=>{
  assert.match(a.see.en,/contemporary community market rather than an archaeological bazaar/);
  const t=items('see').toLowerCase();
  for(const s of['bedouin fishing village','artisan','home-cooked','promenade','friday','confirm the current location'])assert.ok(t.includes(s),'see copy misses '+s);
  assert.ok(a.see.items.length>=4);
});

test('every Friday Market item is bilingual and sourced to https',()=>{
  for(const i of a.see.items){
    assert.ok(i.text.en&&i.text.ar&&i.text.en.length>80&&i.text.ar.length>80,'item is thin');
    assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
    assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
  }
});

test('the buy section survives the see rewrite',()=>{
  assert.ok(Array.isArray(a.buy)&&a.buy.length>=2);
  for(const b of a.buy){assert.ok(b.name.en&&b.name.ar&&b.note.en&&b.note.ar);assert.ok(b.source_urls.length>=1)}
});

test('the Friday Market states no prices or opening hours',()=>{
  const joined=items('see')+' '+a.see.en;
  assert.doesNotMatch(joined,/EGP|ticket price|opening hours|entrance fee|\bcost\b|\bprice\b|\bmillion\b/i);
});

test('Friday Market Arabic copy is clean of Latin and Arabic-Indic digits',()=>{
  const all=[a.see.ar,arItems('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/[٠-٩۰-۹]/);
  assert.doesNotMatch(all,/ـ/);
});
