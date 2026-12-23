import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['great-pyramid-khufu'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arItems=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Khufu history runs from the dimensions to the classical travellers',()=>{
  assert.equal(a.history.items.length,8);
  const t=(items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en).toLowerCase();
  for(const s of['giza plateau','fourth dynasty','146.6 metres','280 royal cubits','138.5 metres','230.33 metres','2.6 million cubic metres','six million tonnes','5.9 million tonnes','2.5 million cubic metres','2.3 million blocks','51 degrees 50 minutes 40 seconds','203 courses','hemiunu','tura','aswan','akhet khufu','1837','relieving chambers','wadi al-jarf','2013','petrie','1880 to 1882','21 millimetres','2 pi','al-ma','820','al-masudi','al-maqrizi','surid','herodotus','100,000 labourers','diodorus siculus','360,000'])assert.ok(t.includes(s),'history misses '+s);
});

test('the Khufu attribution rests on the worker graffiti',()=>{
  const h=items('history');
  assert.match(h,/The name on the inside is the evidence, and it is worker writing rather than royal inscription/);
  assert.match(h,/Khufu spelled out more than a dozen times/);
});

test('the dimensions disagree slightly and both sets stay',()=>{
  const h=items('history');
  assert.match(h,/the two pages still differ, so both sets are here/);
  assert.match(h,/Both pages agree on 2.3 million blocks/);
});

test('the construction method is left without a consensus',()=>{
  const h=items('history');
  assert.match(h,/many hypotheses attempt to explain the techniques and there is no definite consensus/);
});

test('the visit is framed around the core, the tunnel and the plateau',()=>{
  const s=items('see');
  assert.match(s,/Start outside, because the outside is the evidence/);
  assert.match(s,/The entrance you use is not the one the Egyptians made/);
  assert.match(s,/check the current position/);
});

test('every history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    assert.equal(a[k].items.length,k==='history'?8:6);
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
  const p=places.find(x=>x.id==='great-pyramid-khufu');
  assert.ok(p);
  assert.equal(p!.description.en,a.see.en);
  assert.equal(p!.description.ar,a.see.ar);
});

test('reviewedAt records this pass',()=>{assert.equal(a.reviewedAt,'2026-12-23');});
