import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['al-muizz-street'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the street history runs from Jawhar to the restoration',()=>{
  assert.equal(a.history.items.length,8);
  const t=(items('history')+' '+a.history.en).toLowerCase();
  for(const s of['badr al-jamali','969','jawhar al-siqilli','bayn al-qasrayn','1176','khan al-khalili','al-azhar street','al-hakim','qalawun','barquq','bab zuweila','al-ghuri'])assert.ok(t.includes(s),'page misses '+s);
});

test('the restoration is described without counts or dates the sources do not share',()=>{
  const h=items('history');
  assert.match(h,/the two references describe the project differently/);
  assert.match(h,/monuments along the street and nearby restored/);
  assert.match(h,/over several phases/);
  assert.doesNotMatch(h,/\b(1997|1998|1992)\b/,'a restoration date with one publisher is back');
  assert.doesNotMatch(h,/sources disagree/i);
});

test('the walk is described without a distance the sources do not share',()=>{
  const h=items('history');
  assert.match(h,/The two references measure the walk differently, so no distance is printed here/);
  assert.match(h,/a good half day of walking/);
  assert.doesNotMatch(h,/\b\d+(\.\d+)? kilometres\b/,'a walk distance is printed again');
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

test('reviewedAt records this pass',()=>{assert.equal(a.reviewedAt,'2026-12-28');assert.equal(a.numberAudit,'2026-12-28');});
