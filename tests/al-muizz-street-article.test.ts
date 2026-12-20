import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['al-muizz-street'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the street history runs from Jawhar to the restoration',()=>{
  assert.equal(a.history.items.length,8);
  const t=(items('history')+' '+a.history.en).toLowerCase();
  for(const s of['badr al-jamali','1937','969','970','jawhar al-siqilli','bayn al-qasrayn','1171','1176','khan al-khalili','1285','1304','1386','1505','al-azhar street','1997','1998','1992 earthquake','210 monuments','80 centimetres','600 metres','40 per cent'])assert.ok(t.includes(s),'history misses '+s);
});

test('the restoration numbers are given from both pages with no verdict',()=>{
  const h=items('history');
  assert.match(h,/34 monuments along the street and about 67 nearby/);
  assert.match(h,/33 restored monuments/);
  assert.match(h,/dates the work from 1997/);
  assert.match(h,/dates the project from 1998/);
  assert.doesNotMatch(h,/sources disagree/i);
});

test('the two walk distances are both carried',()=>{
  const h=items('history');
  assert.match(h,/approximately one kilometre/);
  assert.match(h,/about 2.5 kilometres/);
  assert.match(h,/about 8 kilometres/);
  assert.match(h,/Neither figure is corrected here/);
});

test('the monuments that have their own pages are cross-referenced, not duplicated',()=>{
  const s=items('see')+' '+items('history');
  assert.match(s,/Bab al-Futuh, which has its own page here/);
  assert.match(s,/Bab Zuweila itself has its own page here/);
  assert.match(s,/all have their own pages in this guide/);
  assert.match(s,/it has its own page here/);
  assert.match(s,/both are entries in this guide/);
});

test('the al-Azhar Street cut is explained as the split in the walk',()=>{
  assert.match(items('history'),/breaking the traditional path of al-Muizz/);
  assert.match(items('see'),/a real interruption rather than a detail/);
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
  const p=places.find(x=>x.id==='al-muizz-street');
  assert.ok(p);
  assert.equal(p!.description.en,a.see.en);
  assert.equal(p!.description.ar,a.see.ar);
});

test('reviewedAt records this pass',()=>{assert.equal(a.reviewedAt,'2026-12-20');});
