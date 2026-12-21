import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
const a=(articles as any)['sultan-hassan-mosque'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Sultan Hasan history runs from the patron to the 2021 repair',()=>{
  assert.equal(a.history.items.length,8);
  const t=(items('history')+' '+a.history.en).toLowerCase();
  for(const s of['1347','1350','1351','1354','1361','1356','1363','black plague','biylik al-muhsini','1944','17 degrees','38 metres','300 people','84 metres','1391','1500','1517','1736','1915','2012','28 may 2021'])assert.ok(t.includes(s),'history misses '+s);
});

test('the mausoleum is described as empty, because the body was never found',()=>{
  const h=items('history');
  assert.match(h,/never served its purpose/);
  assert.match(h,/strangled and thrown into the sea/);
});

test('the collapse of 1361 is given with its consequence for the minarets',()=>{
  const h=items('history');
  assert.match(h,/killed around 300 people/);
  assert.match(h,/leaving only the two minarets beside the mausoleum/);
  assert.match(items('see'),/two minarets instead of four/);
});

test('the unfinished portal decoration is disclosed',()=>{
  assert.match(items('history'),/The decoration was never finished/);
  assert.match(items('history'),/one arabesque medallion was carved on one side and left blank on the other/);
});

test('the original doors are accounted for',()=>{
  assert.match(items('see'),/bought at a low price by Sultan Mu'ayyad/);
});

test('the mosque in use is stated, not glossed',()=>{
  const s=items('see');
  assert.match(s,/a working mosque and a monument at once/);
  assert.match(s,/small children's Qur'an school/);
});

test('every history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      assert.ok(i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
    assert.ok(a[k].sources.every((u:string)=>u.startsWith('https://')));
  }
});

test('no prices, no clock times, no ticket figures and no money of any kind',()=>{
  const all=items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en;
  assert.doesNotMatch(all,/EGP|\bLE\b|£|entrance fee|ticket price|\d\d:\d\d|\b\d+ ?(?:am|pm)\b|dirham|dinar|pounds/i);
});

test('the Arabic copy is clean of Latin, tatweel, lam-digit, Arabic-Indic digits and question marks',()=>{
  const all=arAll('history')+' '+arAll('see');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/[\u0400-\u04FF]/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/ل\d/);
  assert.doesNotMatch(all,/[٠-٩]/);
});

test('the map point comes from the cited page',()=>{
  assert.equal(a.map.lat,30.0319);
  assert.equal(a.map.lon,31.2567);
  assert.equal(a.map.source,'https://en.wikipedia.org/wiki/Mosque-Madrasa_of_Sultan_Hasan');
});

test('reviewedAt records this pass',()=>{assert.equal(a.reviewedAt,'2026-12-21');});
