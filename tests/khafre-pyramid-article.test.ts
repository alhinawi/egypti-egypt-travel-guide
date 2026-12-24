import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['khafre-pyramid'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arItems=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Khafre history runs from the size to the muon survey',()=>{
  assert.equal(a.history.items.length,8);
  const t=(items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en).toLowerCase();
  for(const s of['giza','2558 to 2532','ten metres higher','215.25 metres','411 cubits','215.5 metres','143.5 metres','136.4 metres','2,211,096','53 degrees 10 minutes','53 degrees 8 minutes','53 degrees 13 minutes','northwest corner','50 centimetres','tura limestone','pink granite','11.54 metres','12 metres','14.15 by 5 metres','ibn abd al-salam','1372','belzoni','2 march 1818','perring','1837','mariette','1858','ramses ii','heliopolis','494.6 metres','twenty-three statues','luis alvarez','1969','19 per cent'])assert.ok(t.includes(s),'history misses '+s);
});

test('the differing figures are all carried',()=>{
  const h=items('history');
  assert.match(h,/The numbers differ between the pages and inside one of them, so all of them are given/);
  assert.match(h,/The agreements are the heights/);
});

test('the two entrances are left unexplained',()=>{
  const h=items('history');
  assert.match(h,/There are two entrances, they are offset, and nobody is sure why/);
  assert.match(h,/the same two entrances and the same uncertainty/);
});

test('the casing is described with its two explanations',()=>{
  const h=items('history');
  assert.match(h,/staggered by a few millimetres/);
  assert.match(h,/settling from seismic activity/);
});

test('the visit is framed around the casing, the temple and the plateau',()=>{
  const s=items('see');
  assert.match(s,/Look up at the top before anything else/);
  assert.match(s,/check the current position/);
  assert.match(a.see.en,/the best-preserved valley temple at Giza/);
});

test('every history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    assert.equal(a[k].items.length,k==='history'?8:7);
    for(const i of a[k].items){
      assert.ok(i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=2);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
});

test('no prices, no clock times, no money of any kind',()=>{
  const all=items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en;
  assert.doesNotMatch(all,/EGP|\bLE\b|£|\$|entrance fee|ticket price|\d\d:\d\d|\b\d+ ?(?:am|pm)\b|dirham|dinar|pounds|dirhems|talents/i);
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
  const p=places.find(x=>x.id==='khafre-pyramid');
  assert.ok(p);
  assert.equal(p!.description.en,a.see.en);
  assert.equal(p!.description.ar,a.see.ar);
});

test('reviewedAt records this pass',()=>{assert.equal(a.reviewedAt,'2026-12-24');});
