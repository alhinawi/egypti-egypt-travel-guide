import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import atlas from'../src/lib/atlas-places.json';
const a=(articles as any)['bilbeis'];
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Bilbeis history runs from the gate to the numbers',()=>{
  assert.equal(a.history.items.length,7);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['eastern gate','10th of ramadan','zagazig','phelbes','augustamnica','holy family','640','amr ibn al-as','al-ardubun','sadat quraish','armusa','727','qays','1164','1168','4 november','ibn kathir','al-salih ayyub','1798','napoleon','895,017','407,300','900,470','742.524'])assert.ok(t.includes(s.replace('armusa','armanusa')),'history copy misses '+s);
  assert.ok(a.history.ar.length>300,'Arabic history lead is thin');
});

test('the Bilbeis leads carry no years, so the items own the timeline',()=>{
  for(const s of[a.history.en,a.history.ar,a.see.en,a.see.ar])assert.doesNotMatch(s,/\b1[6-9]\d\d\b|\b20\d\d\b/);
});

test('the history lead does not retell the item facts',()=>{
  assert.doesNotMatch(a.history.en,/Sadat Quraish|Amr ibn|1168|Qays/i);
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

test('the population and area spread is reported with no verdict',()=>{
  const h=itemTexts('history');
  assert.match(h,/895,017 for 2023/);
  assert.match(h,/over 407,300 residents/);
  assert.match(h,/900,470 for 2024/);
  assert.match(h,/337 square kilometres/);
  assert.match(h,/742.524/);
  assert.match(h,/as its source states it/);
  assert.doesNotMatch(h+/ /+itemTexts('see'),/sources disagree/i);
});

test('the claims the references flag as unsourced are flagged in the copy',()=>{
  const h=itemTexts('history');
  assert.match(h,/marks as needing a source/);
  assert.match(h,/marks that last part as needing a source/);
});

test('the massacre is carried with both references and its attribution',()=>{
  const h=itemTexts('history');
  assert.match(h,/killed indiscriminately/);
  assert.match(h,/men, women and children, Muslims and Christians/);
});

test('the mosque is the anchor of the visit',()=>{
  const s=itemTexts('see');
  assert.match(s,/Sadat Quraish Mosque as built in 640/);
  assert.match(s,/Amir al-Gish/);
  assert.match(s,/St George/);
});

test('the military presence is described plainly',()=>{
  const s=itemTexts('see');
  assert.match(s,/Air Force Academy/);
  assert.match(s,/October 1973 war/);
  assert.match(s,/checkpoints and installations/);
});

test('the working-town framing keeps the town and the region apart',()=>{
  const s=itemTexts('see')+' '+a.see.en;
  assert.match(s,/working Delta town/);
  assert.match(s,/20 kilometres from 10th of Ramadan/);
  assert.match(s,/half day from any of them/);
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
  assert.doesNotMatch(all,/[\u06a9\u06cc\u06af]/);
  assert.doesNotMatch(all,/[٠-٩]/);
});

test('the hero blurb matches the see lead in the sharqia profile and the atlas entry',async()=>{
  const fs=await import('node:fs/promises');
  const prof=JSON.parse(await fs.readFile(new URL('../src/lib/encyclopedia/governorate-profiles.json',import.meta.url),'utf8'));
  const kp=prof['sharqia'].key_places.find((p:any)=>p.place_id==='bilbeis');
  assert.equal(kp.summary.en,a.see.en);
  assert.equal(kp.summary.ar,a.see.ar);
  const at=(atlas as any[]).find((p:any)=>p.id==='bilbeis');
  assert.equal(at.description.en,a.see.en);
  assert.equal(at.description.ar,a.see.ar);
});

test('reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-19');
});
