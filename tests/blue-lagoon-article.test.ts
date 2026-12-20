import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['blue-lagoon'];
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Blue Lagoon is a sourced see section with no invented history',()=>{
  assert.equal('history' in a,false);
  assert.equal(a.see.items.length,5);
  assert.ok(a.see.en.length>300);
  assert.ok(a.see.ar.length>250);
  assert.ok(a.see.source_urls.length>=1);
});

test('the protectorate is carried with its decree, its size and its boundaries',()=>{
  const t=itemTexts('see').toLowerCase();
  for(const s of['1511 of 1992','33 of 1996','500 square kilometres','350 of them land','150 marine','wadi el-rasasa','165 plant species','44 are found only here','100 metres','unstable'])assert.ok(t.includes(s),'see copy misses '+s);
});

test('every see item is bilingual and sourced to https',()=>{
  for(const i of a.see.items){
    assert.ok(i.text.en&&i.text.ar&&i.text.en.length>80&&i.text.ar.length>80,'item is thin');
    assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
    assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
  }
  for(const u of a.see.sources)assert.ok(u.startsWith('https://'));
});

test('the lagoon is not sold as a resort beach and the three sites are kept apart',()=>{
  const s=itemTexts('see')+' '+a.see.en;
  assert.match(s,/Do not treat the three as one beach/);
  assert.match(s,/the Blue Hole is a different site with its own reputation/);
  assert.match(s,/a protectorate and a Bedouin coast rather than a facility/);
});

test('the diving is framed around the unstable cave system, with no promise',()=>{
  assert.match(itemTexts('see'),/cave system that is unstable/);
  assert.match(itemTexts('see'),/dive with people who know the site rather than to explore/);
});

test('the visitor is told to check the current position',()=>{
  assert.match(itemTexts('see')+' '+a.see.en,/check the current position on transport and access/);
  assert.match(itemTexts('see'),/travel advice for the area/);
});

test('no prices or hours are stated as current',()=>{
  const all=itemTexts('see')+' '+a.see.en;
  assert.doesNotMatch(all,/EGP|ticket price|opening hours|entrance fee|per person|\d\d:\d\d|\bLE\b/i);
});

test('the Arabic copy is clean of Latin, Cyrillic, question marks, hyphen ranges and tatweel',()=>{
  const all=[arAll('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/[\u0400-\u04FF]/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/[٠-٩]/);
});

test('the place blurb in the catalogue matches the see lead',()=>{
  const p=places.find(x=>x.id==='blue-lagoon');
  assert.ok(p);
  assert.equal(p!.description.en,a.see.en);
  assert.equal(p!.description.ar,a.see.ar);
});

test('reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-20');
});

test('the Arabic source is a per-place exception, not a general widening',()=>{
  const p=places.find(x=>x.id==='blue-lagoon');
  assert.ok(p);
  const ex=(p as any).sourceException;
  assert.ok(ex,'the place must declare its source exception');
  assert.equal(ex.url,p!.source);
  assert.match(ex.reason,/no English Wikipedia page/);
  const others=places.filter(x=>x.id!=='blue-lagoon'&&new URL(x.source).hostname==='ar.wikipedia.org');
  assert.deepEqual(others.map(x=>x.id),[],'no other place may cite Arabic Wikipedia through this exception');
});
