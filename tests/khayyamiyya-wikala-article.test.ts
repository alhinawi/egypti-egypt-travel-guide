import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
const A=articles as any;
const ids=['khayyamiyya','wikalat-al-ghuri'] as const;
const items=(id:string)=>A[id].see.items.map((i:any)=>i.text.en).join(' ')+' '+A[id].see.en;
const arItems=(id:string)=>A[id].see.items.map((i:any)=>i.text.ar).join(' ')+' '+A[id].see.ar;

test('the Tentmakers Street and the Wikala carry prose and four items each',()=>{
  for(const id of ids){
    assert.ok(A[id].see.items.length>=4,id+' is still a stub');
    assert.ok(A[id].see.en.length>170,id+' English lead is thin');
    assert.ok(A[id].see.ar.length>130,id+' Arabic lead is thin');
  }
});

test('every item on both pages carries two independent sources',()=>{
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

test('the dates and forms on both pages are the ones the sources give',()=>{
  const k=items('khayyamiyya').toLowerCase();
  for(const s of['1656','2004','1869','appliqué','goha'])assert.ok(k.includes(s),'khayyamiyya misses '+s);
  assert.doesNotMatch(k,/2003/,'khayyamiyya carries a restoration year only one publisher dates');
  const w=items('wikalat-al-ghuri').toLowerCase();
  for(const s of['1504','1505','caravanserai','courtyard','sufi'])assert.ok(w.includes(s),'wikala misses '+s);
  assert.doesNotMatch(w,/2004/,'wikala carries a restoration year no second publisher dates');
});

test('neither page states prices, fees or opening hours',()=>{
  for(const id of ids){
    const joined=items(id);
    assert.doesNotMatch(joined,/EGP|ticket|opening hours|entrance fee|\bcost\b|\bprice\b|\bmillion\b/i,id+' leaks money or hours');
    assert.doesNotMatch(arItems(id),/جنيه|تذكرة|سعر/,id+' leaks money in Arabic');
  }
});

test('the Wikala sends the reader to check the current position on performances',()=>{
  assert.match(items('wikalat-al-ghuri'),/check the current position/);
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
