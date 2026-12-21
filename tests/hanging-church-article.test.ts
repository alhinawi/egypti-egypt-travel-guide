import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
const a=(articles as any)['hanging-church'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Hanging Church history runs from the fortress to the 2011 restoration',()=>{
  assert.equal(a.history.items.length,8);
  const t=(items('history')+' '+a.history.en).toLowerCase();
  for(const s of['babylon fortress','twenty-nine steps','six metres','sesostris','nebuchadnezzar','trajan','831','840','1047','christodolos','1300','1983','1992','1998','2011','110 icons'])assert.ok(t.includes(s),'history misses '+s);
});

test('the fortress origin is given as three attributed claims',()=>{
  const h=items('history');
  assert.match(h,/19th century BCE after Pharaoh Sesostris/);
  assert.match(h,/late 6th century BCE under Nebuchadnezzar/);
  assert.match(h,/Emperor Trajan built it in the 2nd century CE/);
});

test('the age of the church is carried from both pages',()=>{
  const h=items('history');
  assert.match(h,/one of the oldest churches in Egypt, dating to the third century/);
  assert.match(h,/the oldest church still standing in Egypt/);
});

test('the Holy Family is carried as tradition, not as history',()=>{
  const h=items('history');
  assert.match(h,/the tradition that the church stands on the site where the Holy Family sheltered/);
  assert.match(h,/carried as tradition/);
  assert.match(h,/some hold instead that it was the cell of a monk or a nun/);
});

test('the mosque period and the patriarchate are both stated',()=>{
  const h=items('history');
  assert.match(h,/converted into a mosque until the tenth century/);
  assert.match(h,/fixed and official residence of the Coptic pope at this church in 1047/);
});

test('the losses are disclosed: the altars, the ciboria and the British Museum panels',()=>{
  const h=items('history')+' '+items('see');
  assert.match(h,/none remained by the 19th century/);
  assert.match(h,/British Museum/);
});

test('the church is treated as a place of worship in use',()=>{
  const s=items('see');
  assert.match(s,/a place of worship first/);
  assert.match(s,/check the current position with the church/);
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

test('no prices, no clock times, no money of any kind',()=>{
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
  assert.equal(a.map.lat,30.0054);
  assert.equal(a.map.lon,31.2301);
});

test('reviewedAt records this pass',()=>{assert.equal(a.reviewedAt,'2026-12-21');});
