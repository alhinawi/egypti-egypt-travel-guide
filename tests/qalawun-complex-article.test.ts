import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
const a=(articles as any)['qalawun-complex'];
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Qalawun history runs from the palace site to the modern dome',()=>{
  assert.equal(a.history.items.length,6);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['bayn al-qasrayn','sitt al-mulk','thirteen months','sanjar al-shuja','maqrizi','mongol prisoners','roda','1302','katkhuda','pascal coste','max herz','1903','al-ashraf khalil','1279','1382'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>350,'Arabic history lead is thin');
});

test('the Qalawun leads carry no years, so the items own the timeline',()=>{
  for(const s of[a.history.en,a.history.ar,a.see.en,a.see.ar])assert.doesNotMatch(s,/\b1[6-9]\d\d\b|\b20\d\d\b/);
});

test('the history lead does not retell the item facts',()=>{
  assert.doesNotMatch(a.history.en,/Maqrizi|Sanjar|Coste|Herz|Taj Mahal|Sitt al-Mulk|Roda|1302/i);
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

test('the forced-labour account is stated rather than softened',()=>{
  const h=itemTexts('history');
  assert.match(h,/used forced labour/);
  assert.match(h,/evicted the people living on it/);
  assert.match(h,/boycotted/);
});

test('the see copy reads the wall, the dome and the hospital',()=>{
  const see=itemTexts('see');
  for(const s of['67 metres','35 metres','mother-of-pearl','qibla iwan','Nur al-Din','eye and dentistry','check the current position'])assert.ok(see.includes(s),'see copy misses '+s);
  assert.match(a.see.en,/the payoff is the dome chamber/);
  assert.match(arAll('see'),/بيمارستان/);
});

test('the replacement dome is not passed off as medieval',()=>{
  const h=itemTexts('history');
  assert.match(h,/The dome you see is a twentieth-century replacement/);
  assert.match(h,/max herz bey/i);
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
  assert.doesNotMatch(all,/[٠-٩]/);
});

test('reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-16');
});
