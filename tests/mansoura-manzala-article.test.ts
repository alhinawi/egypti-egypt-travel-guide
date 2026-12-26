import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
const A=articles as any;
const ids=['mansoura-egypt','lake-manzala'] as const;
const items=(id:string)=>A[id].see.items.map((i:any)=>i.text.en).join(' ')+' '+A[id].see.en;
const arItems=(id:string)=>A[id].see.items.map((i:any)=>i.text.ar).join(' ')+' '+A[id].see.ar;

test('Mansoura and Lake Manzala carry four items or more with a real lead',()=>{
  for(const id of ids){
    assert.ok(A[id].see.items.length>=4,id+' is still a stub');
    assert.ok(A[id].see.en.length>200,id+' English lead is thin');
    assert.ok(A[id].see.ar.length>150,id+' Arabic lead is thin');
    assert.ok(Array.isArray(A[id].see.source_urls)&&A[id].see.source_urls.length>=2,id+' lead has no sources');
  }
});

test('every item on both pages carries two independent sources',()=>{
  for(const id of ids){
    for(const i of A[id].see.items){
      assert.ok(i.text.en&&i.text.ar&&i.text.en.length>80&&i.text.ar.length>80,id+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=2,id+' item leans on one source');
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')||u.startsWith('http://')));
      const hosts=new Set(i.source_urls.map((u:string)=>new URL(u).hostname));
      assert.ok(hosts.size>=2,id+' item has two links from one host');
    }
  }
});

test('Mansoura names the battle and the house, Manzala stays a working lake',()=>{
  const m=items('mansoura-egypt');
  for(const s of['1250','louis ix','7 may','dar ibn lockman','national museum'])assert.ok(m.toLowerCase().includes(s),'mansoura misses '+s);
  const z=items('lake-manzala').toLowerCase();
  for(const s of['brackish','port said','tanis','saltmarsh','fishing'])assert.ok(z.includes(s),'manzala misses '+s);
  assert.doesNotMatch(m+z,/sources disagree|المصادر بتختلف|المصادر مختلفة/i);
});

test('neither page states prices, fees or opening hours',()=>{
  for(const id of ids){
    assert.doesNotMatch(items(id),/EGP|ticket|opening hours|entrance fee|\bcost\b|\bprice\b|\bmillion\b(?! years)/i,id+' leaks money or hours');
    assert.doesNotMatch(arItems(id),/جنيه|تذكرة|سعر/,id+' leaks money in Arabic');
  }
});

test('the Arabic copy is clean of Latin, Arabic-Indic digits, tatweel and lam-digit',()=>{
  for(const id of ids){
    const all=arItems(id);
    assert.doesNotMatch(all,/[A-Za-z]{1,}/,id+' has Latin');
    assert.doesNotMatch(all,/[٠-٩۰-۹]/,id+' has Arabic-Indic digits');
    assert.doesNotMatch(all,/ـ/,id+' has tatweel');
    assert.doesNotMatch(all,/ل[٠-٩0-9]/,id+' has lam joined to a digit');
  }
});
