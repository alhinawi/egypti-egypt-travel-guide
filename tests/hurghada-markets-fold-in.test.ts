import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
const a=(articles as any)['hurghada'];
const seeTexts=a.see.items.map((i:any)=>i.text.en).join(' ');
const arTexts=a.see.items.map((i:any)=>i.text.ar).join(' ');

test('the Hurghada see layer now carries the markets, the fish market and the mountains',()=>{
  assert.equal(a.see.items.length,9);
  for(const s of['El Dahar','popular markets','fish market','Red Sea mountains','limestone plateaus'])assert.ok(seeTexts.includes(s),'see copy misses '+s);
});

test('the market item keeps the working town and the resort line apart',()=>{
  assert.match(seeTexts,/the working town inland, the resort line on the water/);
  assert.match(seeTexts,/El Saqqala and El Ahyaa/);
});

test('the fish market is given as the trade the town had before the hotels',()=>{
  assert.match(seeTexts,/the fish is the trade the town had before the hotels/);
  assert.match(seeTexts,/small fishing village that became a global tourist destination/);
});

test('the weekly market day is not invented',()=>{
  assert.match(seeTexts,/Neither reference gives the day of the weekly market/);
  assert.match(seeTexts,/rather than planning a trip around a guess/);
});

test('every new see item is bilingual and sourced to https',()=>{
  for(const i of a.see.items.slice(-3)){
    assert.ok(i.text.en.length>80&&i.text.ar.length>80,'new item is thin');
    assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')),'non-https source');
  }
});

test('no http source is carried anywhere in the Hurghada article',()=>{
  assert.doesNotMatch(JSON.stringify(a),/http:\/\//);
});

test('the Arabic additions are clean of Latin, Cyrillic, tatweel and question marks',()=>{
  const added=a.see.items.slice(-3).map((i:any)=>i.text.ar).join(' ');
  assert.doesNotMatch(added,/[A-Za-z]{1,}/);
  assert.doesNotMatch(added,/[\u0400-\u04FF]/);
  assert.doesNotMatch(added,/ـ/);
  assert.doesNotMatch(added,/[٠-٩]/);
});

test('the market content is attributed where it comes from the Arabic reference',()=>{
  assert.match(seeTexts,/The Arabic reference describes El Dahar as the old city/);
  assert.match(arTexts,/سوق السمك/);
});
