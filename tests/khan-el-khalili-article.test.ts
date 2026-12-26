import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['khan-el-khalili'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arItems=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Khan el-Khalili history runs from the Fatimid tomb to the attacks',()=>{
  assert.equal(a.history.items.length,10);
  const t=(items('history')+' '+items('see')+' '+a.history.en).toLowerCase();
  for(const s of['turbat al-za\'faran'.replace("\\'","'"),'al-muizz street','al-muski','al-hussein','1382','1389','784 ah','al-maqrizi','barquq','jaharkas','hebron','1511','al-ghuri','khan al-fisqiya','wikala al-qutn','bab al-badistan','bab al-ghuri','bedesten','21 khans','39','1837','1930s','shawikar','fishawy','1769','1773','7 april 2005','22 february 2009','mahfouz','midaq alley'])assert.ok(t.includes(s),'history misses '+s);
});

test('the boundaries and the living neighbourhood are stated first',()=>{
  const h=items('history');
  assert.match(h,/bounded by al-Muizz Street on the west/);
  assert.match(h,/working neighbourhood in the middle of the old city/);
});

test('the founding date is carried four ways with no verdict',()=>{
  const h=items('history');
  assert.match(h,/both date the khan to 1382, the year 784 AH/);
  assert.match(h,/between 1382 and 1389/);
  assert.match(h,/quotes al-Maqrizi giving 1400/);
  assert.match(h,/the exact year is not settled here/);
  assert.doesNotMatch(h,/sources disagree/i);
});

test('the first khan is gone and both accounts of why are carried',()=>{
  const h=items('history');
  assert.match(h,/demolished al-Khalili's original khan and rebuilt it in 1511/);
  assert.match(h,/al-Khalili was killed in Damascus/);
  assert.match(h,/the building in the name is gone/);
});

test('the coffeehouse date disagrees and both years stay',()=>{
  const s=items('see');
  assert.match(s,/1769 in the Arabic one, 1773 in the English one/);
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

test('reviewedAt records this pass',()=>{assert.equal(a.reviewedAt,'2026-12-26');});
