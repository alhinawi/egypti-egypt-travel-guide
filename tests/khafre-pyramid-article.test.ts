import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['khafre-pyramid'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arItems=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Khafre history runs from the size to the muon survey',()=>{
  assert.equal(a.history.items.length,8);
  const t=(items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en).toLowerCase();
  for(const s of['giza','2558 to 2532','slightly higher ground','215.25 metres','215.5 metres','216 metres','143.5 metres','136.4 metres','53 degrees','northwest corner','tura limestone','pink granite','ibn abd al-salam','belzoni','perring','mariette','ramses ii','heliopolis','luis alvarez','first intermediate period'])assert.ok(t.includes(s),'history misses '+s);
});

test('the differing figures are all carried',()=>{
  const h=items('history');
  assert.match(h,/The measurements are given differently by different sources, so the rounded figures are used here and the disagreements are named/);
  assert.match(h,/So the copy says about 215 metres of base, 143.5 of original height, about 136 today and 53 degrees/);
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
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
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


test('figures with a single publisher are gone from the reader text',()=>{
  const all=items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en;
  for(const f of['411 cubits','274 cubits','2,211,096','50 centimetres','11.54 metres','12 metres east','30 metres','14.15 by 5 metres','1372','1646','1818','1837','1853','1858','494.6','1969','19 per cent','100 tonnes','400 tonnes','twenty-three statues','23 statues'])assert.ok(!all.includes(f),'reader text still carries the single-publisher figure '+f);
});

test('the dimensions and the reign dates are declared with two publishers',()=>{
  assert.deepEqual(a.history.items[0].numberSources['2558'].urls.length,2);
  assert.deepEqual(a.history.items[1].numberSources['143.5 metres'].urls.length,3);
  assert.deepEqual(a.history.items[1].numberSources['53 degrees'].urls.length,2);
});

test('numberAudit records this pass and reviewedAt does not move',()=>{
  assert.equal(a.numberAudit,'2027-01-01');
  assert.equal(a.reviewedAt,'2026-12-24');
});

test('reviewedAt records this pass',()=>{assert.equal(a.reviewedAt,'2026-12-24');});
