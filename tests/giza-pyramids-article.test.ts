import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['giza-pyramids'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arItems=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Giza history runs from the plateau to the present-day fights',()=>{
  assert.equal(a.history.items.length,10);
  const t=(items('history')+' '+items('see')+' '+a.history.en).toLowerCase();
  for(const s of['nazlet el-samman','2613','2494','khufu','khafre','menkaure','djoser','sneferu','dahshur','akhet khufu','146 metres','137','230 metres','tura','aswan','hetepheres','hemiunu','seneb','wadi el-jarf','merer','lehner','herodotus','100,000','20,000','unesco','britannica','tura'])assert.ok(t.includes(s),'history misses '+s);
});

test('the location and the city around it are stated first',()=>{
  const h=items('history');
  assert.match(h,/at the edge of the Western Desert in Giza/);
  assert.match(h,/Khufu's valley temple is buried under the village of Nazlet el-Samman/);
  assert.match(h,/urban encroachment/);
});

test('only the height figures two publishers agree on are printed',()=>{
  const h=items('history');
  assert.match(h,/base side is 230 metres and the height now about 137 metres/);
  assert.match(h,/agree on 146 metres/);
  assert.match(h,/no single original height is stated here/);
  assert.doesNotMatch(h,/\b(138\.8|136\.4|65\.5)\b/,'a one-publisher height is back');
  assert.doesNotMatch(h,/sources disagree/i);
});

test('the labour numbers are carried only where two publishers agree',()=>{
  const h=items('history');
  assert.match(h,/100,000 men working in three-month shifts/);
  assert.match(h,/about 20,000, which Britannica also gives/);
  assert.match(h,/are not printed here/);
  assert.doesNotMatch(h,/\b(400,000|30,000|10,000)\b/,'a one-publisher workforce figure is back');
});

test('the Sphinx attribution is the consensus and nothing more is claimed',()=>{
  const h=items('history');
  assert.match(h,/the head is Khafre's/);
  assert.match(h,/is not settled here/);
});

test('the visit is framed as a cemetery inside a city',()=>{
  const s=items('see');
  assert.match(s,/The plateau is not open desert/);
  assert.match(s,/check the current position/);
  assert.match(s,/Grand Egyptian Museum and Saqqara as separate pages/);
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
  assert.doesNotMatch(all,/EGP|\bLE\b|£|\$|entrance fee|ticket price|\d\d:\d\d|\b\d+ ?(?:am|pm)\b|dirham|dinar|pounds|sound and light/i);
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
  const p=places.find(x=>x.id==='giza-pyramids');
  assert.ok(p);
  assert.equal(p!.description.en,a.see.en);
  assert.equal(p!.description.ar,a.see.ar);
});

test('reviewedAt records this pass',()=>{assert.equal(a.reviewedAt,'2026-12-28');
  assert.equal(a.numberAudit,'2026-12-28');});
