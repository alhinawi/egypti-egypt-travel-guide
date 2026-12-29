import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['khan-el-khalili'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arItems=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Khan el-Khalili history runs from the Fatimid tomb to the attacks',()=>{
  assert.equal(a.history.items.length,10);
  const t=(items('history')+' '+items('see')+' '+a.history.en).toLowerCase();
  for(const s of['al-muizz street','al-muski','al-hussein','al-maqrizi','barquq','jaharkas','al-ghuri','khan al-fisqiya','wikala al-qutn','bab al-badistan','fishawy','mahfouz','discover islamic art'])assert.ok(t.includes(s),'page misses '+s);
});

test('the boundaries and the living neighbourhood are stated first',()=>{
  const h=items('history');
  assert.match(h,/bounded by al-Muizz Street on the west/);
  assert.match(h,/working neighbourhood in the middle of the old city/);
});

test('the founding date is carried four ways with no verdict',()=>{
  const h=items('history');
  assert.match(h,/prints no year for it/);
  assert.match(h,/late fourteenth century/);
  assert.doesNotMatch(h,/\b1(3|4)\d\d\b/,'a founding year is printed again');
  assert.match(h,/quotes al-Maqrizi giving a later date again for the naming/);
  assert.match(h,/What the sources agree on is the man, the dynasty and the century/);
  assert.doesNotMatch(h,/sources disagree/i);
});

test('the first khan is gone and both accounts of why are carried',()=>{
  const h=items('history');
  assert.match(h,/rebuilt it in the early sixteenth century/);
  assert.match(h,/al-Khalili was killed in Damascus/);
  assert.match(h,/the building in the name is gone/);
});

test('the coffeehouse date disagrees, so no year is printed',()=>{
  const s=items('see');
  assert.match(s,/the two references date it differently, a few years apart/);
  assert.doesNotMatch(s,/\b1[78]\d\d\b/,'a coffeehouse year with one publisher is back');
});

test('the attacks are recorded without claims about what followed',()=>{
  const h=items('history');
  assert.match(h,/7 April 2005/);
  assert.match(h,/four dead by 11 April/);
  assert.doesNotMatch(h,/killed 21 people/);
  assert.match(h,/22 February 2009/);
  assert.match(h,/what happened to visitor numbers afterwards is not claimed here/);
});

test('every history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      assert.ok(i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=2);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
});

test('no prices, no clock times, no money of any kind',()=>{
  const all=items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en;
  assert.doesNotMatch(all,/EGP|\bLE\b|£|\$|entrance fee|ticket price|\d\d:\d\d|\b\d+ ?(?:am|pm)\b|dirham|dinar|pounds/i);
});

test('the Arabic copy is clean of Latin, tatweel, lam-digit, Arabic-Indic digits and question marks',()=>{
  const all=arItems('history')+' '+arItems('see');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/[\u0400-\u04FF]/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/ل\d/);
  assert.doesNotMatch(all,/[٠-٩]/);
  assert.doesNotMatch(all,/؟/);
});

test('the hero blurb matches the see lead in the catalogue',()=>{
  const p=places.find(x=>x.id==='khan-el-khalili');
  assert.ok(p);
  assert.equal(p!.description.en,a.see.en);
  assert.equal(p!.description.ar,a.see.ar);
});

test('reviewedAt records this pass',()=>{assert.equal(a.reviewedAt,'2026-12-28');assert.equal(a.numberAudit,'2026-12-28');});
