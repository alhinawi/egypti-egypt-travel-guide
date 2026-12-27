import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['unfinished-obelisk'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arItems=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the obelisk history runs from the quarry to the granite that went north',()=>{
  assert.equal(a.history.items.length,7);
  const t=(items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en).toLowerCase();
  for(const s of['aswan','engelbach','1922','hatshepsut','karnak','41.75 metres','4.2 metres','1168 tonnes','dolerite','thutmose iii','khufu','bes','ostriches','dolphins','hatmehit'])assert.ok(t.includes(s),'history misses '+s);
});

test('the figures that rested on one publisher are gone and the sentences stayed',()=>{
  const t=items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en;
  for(const gone of['1,090','1090','2.4 by 2.4','75 centimetres','4.1 to 6.8','20 to 33','17,000','15,000','100,000','45,000','280-ton','1979','UNESCO','41.7 metres'])assert.ok(!t.includes(gone),'still carries '+gone);
});

test('the attribution is carried as consensus on one page and belief on the others',()=>{
  const h=items('history');
  assert.match(h,/is a consensus on one page and a belief on the others/);
  assert.match(h,/calls the commission by Hatshepsut for Karnak a belief rather than a certainty/);
  assert.match(h,/states all four positions and settles none of them/);
  assert.match(h,/found nothing giving any real clue to the date/);
  assert.match(a.history.en,/belief rather than a certainty/);
  assert.match(a.history.ar,/مش حقيقة محسومة/);
});

test('the measurements rest on the excavation report and the ministry',()=>{
  const h=items('history');
  assert.match(h,/The measurements come from the man who cleared it/);
  assert.match(h,/the order of magnitude rather than a figure to quote/);
  const study=a.history.items[2].numberSources;
  assert.deepEqual(Object.keys(study),['1922']);
  const ns=a.history.items[3].numberSources;
  assert.deepEqual(Object.keys(ns).sort(),['1168 tonnes','4.2 metres','41.75 metres']);
  for(const key of[...Object.keys(study),...Object.keys(ns)]){
    const urls=Array.isArray(ns[key]||study[key])?ns[key]||study[key]:(ns[key]||study[key]).urls;
    assert.ok(urls.length>=2,key+' has one publisher');
  }
});

test('the visit is framed around the working site, not a monument',()=>{
  const s=items('see');
  assert.match(s,/The shape reads from the rim of the trench/);
  assert.match(s,/The tool marks are the closest you get to the people who cut it/);
  assert.match(s,/the current position needs checking/);
});

test('every history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    assert.equal(a[k].items.length,k==='history'?7:6);
    for(const i of a[k].items){
      assert.ok(i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=2);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
});

test('no prices, no clock times, no money of any kind',()=>{
  const all=items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en;
  assert.doesNotMatch(all,/EGP|\bLE\b|£|\$|entrance fee|ticket price|\d\d:\d\d|\b\d+ ?(?:am|pm)\b|dirham|dinar|pounds|dirhems/i);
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
  const p=places.find(x=>x.id==='unfinished-obelisk');
  assert.ok(p);
  assert.equal(p!.description.en,a.see.en);
  assert.equal(p!.description.ar,a.see.ar);
});

test('the page carries the number audit for this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-27');
  assert.equal(a.numberAudit,'2026-12-27');
  assert.equal(a.sources_verified,true);
});
