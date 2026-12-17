import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
const a=(articles as any)['shubra-el-kheima'];
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Shubra history runs from the village name to the reopened palace',()=>{
  assert.equal(a.history.items.length,6);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['shubru','al-maqdisi','al-idrisi','maqrizi','1808','1821','fifty acres','seventy feddans','galloway','1871','1.24 million','2005','2018'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>350,'Arabic history lead is thin');
});

test('the Shubra leads carry no years, so the items own the timeline',()=>{
  for(const s of[a.history.en,a.history.ar,a.see.en,a.see.ar])assert.doesNotMatch(s,/\b1[6-9]\d\d\b|\b20\d\d\b/);
});

test('the history lead does not retell the item facts',()=>{
  assert.doesNotMatch(a.history.en,/Muhammad Ali|Maqdisi|Maqrizi|Galloway|1811|1821/i);
});

test('every history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      assert.ok(i.text.en&&i.text.ar&&i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
});

test('the two estate sizes are both attributed',()=>{
  const h=itemTexts('history');
  assert.match(h,/fifty acres/);
  assert.match(h,/seventy feddans/);
  assert.doesNotMatch(h,/sources disagree/i);
});

test('the name etymology is given as Maqrizi account, not as settled fact',()=>{
  const h=itemTexts('history');
  assert.match(h,/quotes Maqrizi explaining/);
  assert.match(h,/not as the settled etymology/);
});

test('the see copy reads the wall, the fountain, the water and the light',()=>{
  const see=itemTexts('see');
  for(const s of['Start with the wall','fountain palace','saqiyas','Galloway','Shubra stables','check the current opening arrangements'])assert.ok(see.includes(s),'see copy misses '+s);
  assert.match(a.see.en,/read it as a garden/);
  assert.match(arAll('see'),/السور/);
});

test('the see copy says where the palace sits relative to the living city',()=>{
  const see=itemTexts('see');
  assert.match(see,/inside Shubra al-Kheima, a city of over a million people/);
  assert.match(see,/green island inside a dense working city/);
});

test('no prices or hours are stated as current',()=>{
  const see=itemTexts('see');
  assert.doesNotMatch(see,/EGP|ticket price|opening hours|entrance fee|per person|\d\d:\d\d/i);
});

test('the Arabic copy is clean of Latin, hyphen ranges, tatweel and foreign letters',()=>{
  const all=[arAll('history'),arAll('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/[\u06a9\u06cc\u06af]/);
  assert.doesNotMatch(all,/[٠-٩]/);
});

test('the hero blurb matches the see lead in the atlas entry',async()=>{
  const atlas=JSON.parse(await (await import('node:fs/promises')).readFile(new URL('../src/lib/atlas-places.json',import.meta.url),'utf8'));
  const entry=atlas.find((p:any)=>p.id==='shubra-el-kheima');
  assert.equal(entry.description.en,a.see.en);
  assert.equal(entry.description.ar,a.see.ar);
});

test('reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-17');
});
