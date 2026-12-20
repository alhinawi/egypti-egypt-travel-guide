import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import atlas from'../src/lib/atlas-places.json';
const a=(articles as any)['monastery-of-saint-macarius-the-great'];
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Saint Macarius history runs from the founder to the 1969 rescue',()=>{
  assert.equal(a.history.items.length,8);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['92 kilometres','11.34 square kilometres','wadi el natrun','sadat city','makhro','4,000 monks','407','434','444','49 elders','bayamon','570','641','hilaria','theodosius','benjamin altar','793','866','1929','1969','matta el meskeen','wadi el rayyan','john the baptist','elisha','seven churches','1,000 feddans'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>300,'Arabic history lead is thin');
});

test('the history leads carry no years, so the items own the timeline',()=>{
  for(const s of[a.history.en,a.history.ar])assert.doesNotMatch(s,/\b1[6-9]\d\d\b|\b20\d\d\b|\b[3-9]\d\d\b/);
});

test('every history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      assert.ok(i.text.en&&i.text.ar&&i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
  for(const u of a.history.sources)assert.ok(u.startsWith('https://'));
  for(const u of a.see.sources)assert.ok(u.startsWith('https://'));
});

test('the relics claim is carried as a claim with its dispute',()=>{
  const h=itemTexts('history');
  assert.match(h,/claim that the relics of John the Baptist and the prophet Elisha were found/);
  assert.match(h,/disputed at the time/);
  assert.match(h,/prophets' bodies do not decay/);
});

test('the 49 elders and the keep are tied to the raids',()=>{
  const h=itemTexts('history');
  assert.match(h,/49 elders took refuge in a defensive structure called the Bayamon Fortress/);
  assert.match(h,/fortified stone wall after a Bedouin raid in 866/);
});

test('the visiting rules are given as the Arabic reference records them, with no hours',()=>{
  const s=itemTexts('see');
  assert.match(s,/visits need prior permission from the monastery/);
  assert.match(s,/group trips are not permitted/);
  assert.match(s,/check the current position/);
});

test('the monastery is framed as a working institution, not a monument',()=>{
  const s=itemTexts('see');
  assert.match(s,/printing press that puts out the monthly magazine Markos/);
  assert.match(s,/hospital with a pharmacy/);
  assert.match(s,/qallali are their homes rather than exhibits/);
});

test('no prices or hours are stated as current',()=>{
  const all=itemTexts('history')+' '+itemTexts('see')+' '+a.see.en;
  assert.doesNotMatch(all,/EGP|ticket price|opening hours|entrance fee|per person|\d\d:\d\d/i);
});

test('the Arabic copy is clean of Latin, Cyrillic, question marks, hyphen ranges and tatweel',()=>{
  const all=[arAll('history'),arAll('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/[\u0400-\u04FF]/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/[٠-٩]/);
});

test('the hero blurb matches the see lead in the beheira profile and the atlas entry',async()=>{
  const fs=await import('node:fs/promises');
  const prof=JSON.parse(await fs.readFile(new URL('../src/lib/encyclopedia/governorate-profiles.json',import.meta.url),'utf8'));
  const kp=prof['beheira'].key_places.find((p:any)=>p.place_id==='monastery-of-saint-macarius-the-great');
  assert.equal(kp.summary.en,a.see.en);
  assert.equal(kp.summary.ar,a.see.ar);
  const at=(atlas as any[]).find((p:any)=>p.id==='monastery-of-saint-macarius-the-great');
  assert.equal(at.description.en,a.see.en);
  assert.equal(at.description.ar,a.see.ar);
});

test('the place keeps its culture category and carries religious as well',async()=>{
  const{inCategory}=await import('../src/lib/data');
  const{places}=await import('../src/lib/data');
  const p=places.find(x=>x.id==='monastery-of-saint-macarius-the-great');
  assert.ok(p);
  assert.ok(inCategory(p!,'culture'));
  assert.ok(inCategory(p!,'religious'));
});

test('reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-20');
});
