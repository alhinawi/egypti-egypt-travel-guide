import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
const a=(articles as any).giftun;
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arItems=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ');

test('Giftun carries see items, not a lead alone',()=>{
  assert.ok(a.see.items.length>=5);
  const t=items('see').toLowerCase();
  for(const s of['196','800 marine species','40 per cent','green turtles','protectorate','36','dolphin','snorkelling','landing arrangements'])assert.ok(t.includes(s),'see copy misses '+s);
});

test('every Giftun see item is bilingual and sourced to https',()=>{
  for(const i of a.see.items){
    assert.ok(i.text.en&&i.text.ar&&i.text.en.length>80&&i.text.ar.length>80,'item is thin');
    assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
    assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
  }
});

test('the Giftun history lead keeps the 2004 campaign and stays sourced',()=>{
  assert.match(a.history.en,/2004 conservation campaign/);
  assert.ok(Array.isArray(a.history.source_urls)&&a.history.source_urls.length>=1);
});

test('Giftun states no prices or hours and sends the reader to check the current position',()=>{
  const joined=items('see')+' '+a.see.en;
  assert.match(joined,/check the current position/);
  assert.doesNotMatch(joined,/EGP|ticket price|opening hours|entrance fee|\bcost\b|\bprice\b|\bmillion\b|\bfee\b/i);
});

test('Giftun Arabic copy is clean of Latin and Arabic-Indic digits',()=>{
  const all=[a.see.ar,arItems('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/[٠-٩۰-۹]/);
  assert.doesNotMatch(all,/ـ/);
});
