import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';import profiles from'../src/lib/encyclopedia/governorate-profiles.json';
const a=(articles as any)['qaitbay'];
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Qaitbay history runs from the lighthouse to the restorations',()=>{
  assert.equal(a.history.items.length,6);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['882 ah','1477','1479','1303','qagmas al-eshaqy','hundred thousand gold dinars','qansuh al-ghuri','1798','1805','1882','cassas','dozens of buildings','rosetta'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>350,'Arabic history lead is thin');
});

test('the Qaitbay leads carry no years, so the items own the timeline',()=>{
  for(const s of[a.history.en,a.history.ar,a.see.en,a.see.ar])assert.doesNotMatch(s,/\b1[6-9]\d\d\b|\b20\d\d\b/);
});

test('the history lead does not retell the item facts',()=>{
  assert.doesNotMatch(a.history.en,/Memphis|Qagmas|Qansuh|Napoleon|Muhammad Ali|Cassas|Timonium|Antirhodos/i);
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

test('the fort is described by its measurements and its rooms',()=>{
  const see=itemTexts('see');
  for(const s of['17 metres high','bread oven','grain mill'])assert.ok(see.includes(s),'see copy misses '+s);
  assert.ok(see.includes("sultan\u2019s seat".replace("\u2019","'")),'see copy misses the sultan seat');
  assert.match(a.see.en,/best place in Alexandria/);
  assert.match(arAll('see'),/قلعة مملوكية/);
});

test('the visitor centre and the harbour are both in the see copy',()=>{
  const see=itemTexts('see');
  for(const s of['Études Alexandrines','visitor centre','Timonium','Antirhodos','shipyards','eastern harbour'])assert.ok(see.includes(s),'see copy misses '+s);
});

test('no prices or hours are stated as current',()=>{
  const see=itemTexts('see');
  assert.match(see,/Check the current position/i);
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

test('the Alexandria profile carries the see lead for the citadel',()=>{
  const kp=(profiles as any)['alexandria'].key_places.find((x:any)=>x.place_id==='citadel-of-qaitbay');
  assert.ok(kp);
  for(const lang of ['en','ar'] as const){
    assert.ok(kp.summary[lang].length>=90);
    assert.ok(a.see[lang].includes(kp.summary[lang]));
  }
  assert.ok(kp.summary.sources.length>=1);
  assert.ok(kp.summary.sources.every((u:string)=>u.startsWith('https://')));
});

test('reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-16');
});

test('figures that lost their second publisher are not on the page',()=>{const all=(itemTexts('history')+' '+itemTexts('see')).toLowerCase();for(const bad of['17,550','30 metre side','4.5 metre','11 july 1882','seventy buildings'])assert.ok(!all.includes(bad),'an unsourced figure came back: '+bad);const ar=(a.history.items.map((i:any)=>i.text.ar).join(' ')+' '+a.see.items.map((i:any)=>i.text.ar).join(' '));assert.ok(!ar.includes('17,550')&&!ar.includes('4.5'),'an unsourced figure came back in Arabic')});

test('the completion year is given in both calendars, like the visit year',()=>{const h=a.history.items[0].text;assert.match(h.en,/884 AH, which is 1479/);assert.match(h.ar,/884 هجري، يعني 1479/);assert.ok(a.history.items[0].numberSources['1479'],'the Gregorian year needs its own declaration')});
