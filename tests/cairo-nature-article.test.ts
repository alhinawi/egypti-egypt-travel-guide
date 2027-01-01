import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
const A=articles as any;
const ids=['wadi-degla','petrified-forest-cairo'] as const;
const items=(id:string)=>A[id].see.items.map((i:any)=>i.text.en).join(' ')+' '+A[id].see.en;
const arItems=(id:string)=>A[id].see.items.map((i:any)=>i.text.ar).join(' ')+' '+A[id].see.ar;

test('Wadi Degla and the Petrified Forest carry prose and four items each',()=>{
  for(const id of ids){
    assert.ok(A[id].see.items.length>=4,id+' is still a stub');
    assert.ok(A[id].see.en.length>200,id+' English lead is thin');
    assert.ok(A[id].see.ar.length>150,id+' Arabic lead is thin');
  }
});

test('every item on both Cairo nature pages carries two independent sources',()=>{
  for(const id of ids){
    for(const i of A[id].see.items){
      assert.ok(i.text.en&&i.text.ar&&i.text.en.length>80&&i.text.ar.length>80,id+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=2,id+' item leans on one source');
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
      const hosts=new Set(i.source_urls.map((u:string)=>new URL(u).hostname));
      assert.ok(hosts.size>=2,id+' item has two links from one host');
    }
  }
});

test('the figures on both pages are the ones the sources give',()=>{
  const w=items('wadi-degla').toLowerCase();
  for(const s of['eocene','1999'])assert.ok(w.includes(s),'wadi degla misses '+s);
  assert.doesNotMatch(w,/30 kilometres|50 metres|60 million/,'the valley dimensions and age rest on one publisher');
  const f=items('petrified-forest-cairo').toLowerCase();
  for(const s of['70 and 100 metres','oligocene','1989','silica'])assert.ok(f.includes(s),'petrified forest misses '+s);
  assert.doesNotMatch(f,/28 metres/,'the trunk length rests on one publisher');
});

test('neither page states prices, fees or opening hours',()=>{
  for(const id of ids){
    const joined=items(id)+' '+A[id].see.en;
    assert.doesNotMatch(joined,/EGP|ticket|opening hours|entrance fee|\bcost\b|\bprice\b|\bmillion\b(?! years)/i,id+' leaks money or hours');
    assert.doesNotMatch(arItems(id)+A[id].see.ar,/جنيه|تذكرة|سعر/,id+' leaks money in Arabic');
  }
});

test('both pages send the reader to check the current position on access',()=>{
  for(const id of ids)assert.match(items(id),/check the current position/,id);
});

test('the Arabic copy is clean of Latin, Arabic-Indic digits, tatweel and lam-digit',()=>{
  for(const id of ids){
    const all=[A[id].see.ar,arItems(id)].join(' ');
    assert.doesNotMatch(all,/[A-Za-z]{1,}/,id+' has Latin');
    assert.doesNotMatch(all,/[٠-٩۰-۹]/,id+' has Arabic-Indic digits');
    assert.doesNotMatch(all,/ـ/,id+' has tatweel');
    assert.doesNotMatch(all,/ل[٠-٩0-9]/,id+' has lam joined to a digit');
  }
});
