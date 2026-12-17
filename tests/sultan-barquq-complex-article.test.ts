import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
const a=(articles as any)['sultan-barquq-complex'];
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Barquq history runs from the mamluk to the repaired fabric',()=>{
  assert.equal(a.history.items.length,6);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['yalbugha','burji','1382','baghdad khatun','khan al-zakat','1384','paid workers','125 students','sixty sufi','al-tuluni','jarkas al-khalili','fatima','1399','1893','jaqmaq','1970s'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>350,'Arabic history lead is thin');
});

test('the Barquq leads carry no years, so the items own the timeline',()=>{
  for(const s of[a.history.en,a.history.ar,a.see.en,a.see.ar])assert.doesNotMatch(s,/\b1[6-9]\d\d\b|\b20\d\d\b/);
});

test('the history lead does not retell the item facts',()=>{
  assert.doesNotMatch(a.history.en,/Barquq|Burji|Qalawun|Tuluni|Khalili|mihrab|1386/i);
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

test('the burial is given as the references have it, not tidied into the dome',()=>{
  const h=itemTexts('history');
  assert.match(h,/The dome was meant for the sultan and it did not get him/);
  assert.match(h,/holds the tomb of one of his daughters, Fatima/);
  assert.match(h,/died in 1399 and was buried elsewhere/);
  assert.doesNotMatch(h,/sources disagree/i);
});

test('the replacement dome, fountain and pulpit are attributed to the committee work',()=>{
  const h=itemTexts('history');
  assert.match(h,/rebuilding the dome in 1893/);
  assert.match(h,/courtyard fountain's dome in 1896/);
  assert.match(h,/added by Sultan Jaqmaq/);
});

test('the see copy reads the facade, the door, the courtyard and the tomb',()=>{
  const see=itemTexts('see');
  for(const s of['wall in a competition','eighteen- and twelve-pointed stars','square vestibule','granite columns','largest single wooden roof','mihrab-shaped marble mosaics','four parallel blocks of Sufi cells','check the current position'])assert.ok(see.includes(s),'see copy misses '+s);
  assert.match(a.see.en,/The decoration is the argument/);
  assert.match(arAll('see'),/الواجهة/);
});

test('the see copy says where the complex sits relative to living Cairo',()=>{
  const see=itemTexts('see');
  assert.match(see,/al-Nahhasin, the coppersmiths/);
  assert.match(see,/still a working market rather than a museum corridor/);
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
  assert.equal(a.reviewedAt,'2026-12-17');
});
