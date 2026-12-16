import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
const a=(articles as any)['bayt-al-suhaymi'];
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Suhaymi history runs from the lane to the creativity centre',()=>{
  assert.equal(a.history.items.length,6);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['darb al-asfar','al-tablawi','1648','shalaby','1796','al-suhaymi','1931','six thousand pounds','arab fund for economic development','asaad nadim','cultural development fund','aragouz','shadow play'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>350,'Arabic history lead is thin');
});

test('the Suhaymi leads carry no years, so the items own the timeline',()=>{
  for(const s of[a.history.en,a.history.ar,a.see.en,a.see.ar])assert.doesNotMatch(s,/\b1[6-9]\d\d\b|\b20\d\d\b/);
});

test('the history lead does not retell the item facts',()=>{
  assert.doesNotMatch(a.history.en,/Tablawi|Shalaby|Suhaymi|1931|1996|mashrabiyya|takhtabush|olive/i);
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

test('the 1796 and 1797 dating is stated, not resolved',()=>{
  const h=itemTexts('history');
  assert.match(h,/1211 AH, 1796 AD/);
  assert.match(h,/the Arabic reference gives 1797/);
  assert.doesNotMatch(h,/sources disagree/i);
});

test('both Suhaymi names are given rather than one being picked',()=>{
  const h=itemTexts('history');
  assert.match(h,/Muhammad Amin al-Suhaymi/);
  assert.match(h,/Shihab al-Din Ahmad al-Suhaymi/);
  assert.match(h,/1228 AH, 1813 AD/);
  assert.match(h,/rather than one being picked/);
});

test('the see copy reads the courtyard, the screens, the halls and the service side',()=>{
  const see=itemTexts('see');
  for(const s of['Come in through the passage','mashrabiyya','takhtabush','maq\'ad','qa\'a','shukhsheikha','malqaf','saqiya','birthing chair','blue tiles'])assert.ok(see.includes(s),'see copy misses '+s);
  assert.match(see,/check the current position/i);
  assert.match(a.see.en,/answers to heat/);
  assert.match(arAll('see'),/الصحن/);
});

test('the see copy says where the house sits relative to the living quarter',()=>{
  const see=itemTexts('see');
  assert.match(see,/working street in al-Gamaliyya/);
  assert.match(see,/packed residential quarter/);
  assert.match(see,/Bab al-Nasr/);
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

test('reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-16');
});
