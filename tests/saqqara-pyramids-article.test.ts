import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
const A=articles as any;
const ids=['djoser-step-pyramid','bent-pyramid','red-pyramid'] as const;
const items=(id:string)=>A[id].see.items.map((i:any)=>i.text.en).join(' ');
const arItems=(id:string)=>A[id].see.items.map((i:any)=>i.text.ar).join(' ');

test('the Saqqara and Dahshur pyramid pages carry prose and four items each',()=>{
  for(const id of ids){
    assert.ok(A[id].see.items.length>=4,id+' is still a stub');
    assert.ok(A[id].see.en.length>180,id+' English lead is thin');
    assert.ok(A[id].see.ar.length>120,id+' Arabic lead is thin');
  }
});

test('each pyramid page states its own facts with a source under every item',()=>{
  for(const id of ids){
    for(const i of A[id].see.items){
      assert.ok(i.text.en&&i.text.ar&&i.text.en.length>80&&i.text.ar.length>80,id+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
  const dj=items('djoser-step-pyramid').toLowerCase();
  for(const s of['62 metres','imhotep','gisr el-mudir','2020','sed-festival'])assert.ok(dj.includes(s),'djoser misses '+s);
  assert.doesNotMatch(dj,/109 by 121|2006|2011/,'the base dimensions and the restoration start and pause rest on one publisher');
  const bp=items('bent-pyramid').toLowerCase();
  for(const s of['104.7','189.4','54 degrees','43 degrees','instability'])assert.ok(bp.includes(s),'bent misses '+s);
  const rp=items('red-pyramid').toLowerCase();
  for(const s of['el-heram el-watwaat','one of the largest pyramids at dahshur'])assert.ok(rp.includes(s),'red misses '+s);
  assert.doesNotMatch(rp,/\b(105|220|43-degree)\b/,'a Red Pyramid measurement with one publisher is back');
});

test('the pyramid pages state no prices, fees or opening hours',()=>{
  for(const id of ids){
    const joined=items(id)+' '+A[id].see.en;
    assert.doesNotMatch(joined,/EGP|ticket|opening hours|entrance fee|\bcost\b|\bprice\b|\bmillion\b/i,id+' leaks money or hours');
    assert.doesNotMatch(arItems(id)+A[id].see.ar,/جنيه|تذكرة|سعر/,id+' leaks money in Arabic');
  }
});

test('the pyramid pages tell the reader to check the current position on access',()=>{
  for(const id of ids)assert.match(A[id].see.items.map((i:any)=>i.text.en).join(' '),/check the current position/,id);
});

test('the pyramid Arabic copy is clean of Latin and Arabic-Indic digits',()=>{
  for(const id of ids){
    const all=[A[id].see.ar,arItems(id)].join(' ');
    assert.doesNotMatch(all,/[A-Za-z]{1,}/,id+' has Latin');
    assert.doesNotMatch(all,/[٠-٩۰-۹]/,id+' has Arabic-Indic digits');
    assert.doesNotMatch(all,/ـ/,id+' has tatweel');
  }
});
