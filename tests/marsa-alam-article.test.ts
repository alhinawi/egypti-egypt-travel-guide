import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import atlas from'../src/lib/atlas-places.json';
const a=(articles as any)['marsa-alam'];
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Marsa Alam history runs from the name to the villages',()=>{
  assert.equal(a.history.items.length,6);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['anchorage mountain','red sea governorate','al-kharafi','ababda','bishariya','sukari','emerald','seti i','bernice','abu ghosoun'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.doesNotMatch(t,/14,184|38,433|9,001|11,497|5,583|1995|2003/,'the area and population figures rest on one publisher or conflict');
  assert.ok(a.history.ar.length>300,'Arabic history lead is thin');
});

test('the Marsa Alam leads carry no years, so the items own the timeline',()=>{
  for(const s of[a.history.en,a.history.ar,a.see.en,a.see.ar])assert.doesNotMatch(s,/\b1[6-9]\d\d\b|\b20\d\d\b/);
});

test('the history lead does not retell the item facts',()=>{
  assert.doesNotMatch(a.history.en,/Sukari|Ababda|Kharafi|Bernice/i);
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

test('the area and population figures are all reported, none resolved',()=>{
  const h=itemTexts('history');
  assert.match(h,/None of those figures is printed here/);
  assert.doesNotMatch(h,/14,184|38,433|5,583|11,497|9,001/,'the area and population figures are not published');
  assert.match(h,/the English page contradicts itself between its infobox and its text/);
  assert.doesNotMatch(h+/ /+itemTexts('see'),/sources disagree/i);
});

test('the elevation disagreement is noted without figures',()=>{
  const h=itemTexts('history');
  assert.match(h,/disagree on the town's elevation/);
  assert.doesNotMatch(h,/18 metres|about 60/,'the elevation figures are not published');
});

test('the Bedouin population is attributed to the Arabic reference alone',()=>{
  const h=itemTexts('history');
  assert.match(h,/The English reference does not carry that section at all/);
});

test('the park area is the one two publishers give, and the split is gone',()=>{
  const s=itemTexts('see');
  assert.match(s,/7,450 square kilometres/);
  assert.match(s,/the state information service gives the same area/);
  assert.doesNotMatch(s,/4,770|2,100/,'the land and marine split rests on one publisher');
});

test('the dugong and the turtles are reports, not promises',()=>{
  const s=itemTexts('see');
  assert.match(s,/dugong/);
  assert.match(s,/turtles, dolphins, sharks/);
  assert.match(s,/not a promise of what you will/);
});

test('the coast is taken by bay and the desert park as its own day',()=>{
  const s=itemTexts('see')+' '+a.see.en;
  assert.match(s,/south of Hurghada and Qusayr on the same coast/);
  assert.match(s,/desert park behind the coast is a separate day/);
  assert.doesNotMatch(s,/274 kilometres|134 south|34 nautical/,'the coast distances rest on one publisher');
});

test('no prices or hours are stated as current',()=>{
  const all=itemTexts('history')+' '+itemTexts('see')+' '+a.see.en;
  assert.doesNotMatch(all,/EGP|ticket price|opening hours|entrance fee|per person|\d\d:\d\d/i);
});

test('the Arabic copy is clean of Latin, hyphen ranges, tatweel and foreign letters',()=>{
  const all=[arAll('history'),arAll('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/[\u06a9\u06cc\u06af]/);
  assert.doesNotMatch(all,/[٠-٩]/);
});

test('the hero blurb matches the see lead in the red-sea profile',async()=>{
  const fs=await import('node:fs/promises');
  const prof=JSON.parse(await fs.readFile(new URL('../src/lib/encyclopedia/governorate-profiles.json',import.meta.url),'utf8'));
  const kp=prof['red-sea'].key_places.find((p:any)=>p.place_id==='marsa-alam');
  assert.equal(kp.summary.en,a.see.en);
  assert.equal(kp.summary.ar,a.see.ar);
});

test('there is no atlas entry for this place',()=>{
  assert.equal((atlas as any[]).some((p:any)=>p.id==='marsa-alam'),false);
});

test('reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-26');
});
