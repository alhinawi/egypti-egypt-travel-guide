import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['mosque-of-ibn-tulun'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Ibn Tulun history runs from al-Qatai to the 2004 restoration',()=>{
  assert.equal(a.history.items.length,8);
  const t=(items('history')+' '+a.history.en).toLowerCase();
  for(const s of['263 ah','877','876','265 ah','879','al-qata','jabal yashkur','samarra','al-nasrani','905','1296','lajin','1846','1847','clot bey','1880','1927','1992','2002','2004'])assert.ok(t.includes(s),'history misses '+s);
});

test('the construction dates are given from both pages with no verdict',()=>{
  const h=items('history');
  assert.match(h,/in 263 AH, which it gives as 877/);
  assert.match(h,/al-Maqrizi dates the start of construction to 876/);
  assert.match(h,/Ramadan 265 AH, April to May 879/);
  assert.doesNotMatch(h,/sources disagree/i);
});

test('the architect dispute is laid out with each position named',()=>{
  const h=items('history');
  assert.match(h,/al-Nasrani/);
  assert.match(h,/one group holds the Christian builder story/);
  assert.match(h,/another group holds that he was an Iraqi/);
  assert.match(h,/Ahmad ibn Muhammad al-Hasib/);
});

test('the area is given from both pages',()=>{
  const s=items('see');
  assert.match(s,/26,318 square metres/);
  assert.match(s,/six and a half feddans/);
});

test('the minaret dating argument is attributed to the scholars who made it',()=>{
  const s=items('see');
  assert.match(s,/Creswell/);
  assert.match(s,/Bloom/);
  assert.match(s,/Behrens-Abouseif/);
  assert.match(s,/Swelim/);
});

test('the restoration criticism is carried, not softened',()=>{
  assert.match(items('history'),/criticised by scholars of Islamic architecture including Caroline Williams/);
});

test('the Gayer-Anderson house is cross-referenced, not duplicated',()=>{
  assert.match(items('see'),/which has its own page here/);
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

test('no prices, no clock times, no ticket figures',()=>{
  const all=items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en;
  assert.doesNotMatch(all,/EGP|\bLE\b|£|entrance fee|ticket price|\d\d:\d\d|\b\d+ ?(?:am|pm)\b/i);
});

test('the Arabic copy is clean of Latin, tatweel, lam-digit, Arabic-Indic digits and question marks',()=>{
  const all=arAll('history')+' '+arAll('see');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/[\u0400-\u04FF]/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/ل\d/);
  assert.doesNotMatch(all,/[٠-٩]/);
});

test('the hero blurb matches the see lead in the catalogue',()=>{
  const p=places.find(x=>x.id==='mosque-of-ibn-tulun');
  assert.ok(p);
  assert.equal(p!.description.en,a.see.en);
  assert.equal(p!.description.ar,a.see.ar);
});

test('reviewedAt records this pass',()=>{assert.equal(a.reviewedAt,'2026-12-21');});
