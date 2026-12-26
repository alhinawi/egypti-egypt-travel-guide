import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['unfinished-obelisk'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arItems=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the obelisk history runs from the cutting to the quarry numbers',()=>{
  assert.equal(a.history.items.length,7);
  const t=(items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en).toLowerCase();
  for(const s of['aswan','engelbach','1922','hatshepsut','1479 to 1458','karnak','41.75 metres','1,090 metric tons','41.7 metres','2.4 by 2.4','1,168 tons','about 42 metres','75 centimetres','4.1 to 6.8 kilograms','20 to 33 centimetres','cubit rods','thutmose iii','khufu','17,000 cubic metres','15,000','100,000 cubic metres','45,000','1979','abu simbel to philae','bes','ostriches','dolphins','hatmehit'])assert.ok(t.includes(s),'history misses '+s);
});

test('the attribution is carried as consensus on one page and belief on the others',()=>{
  const h=items('history');
  assert.match(h,/is a consensus on one page and a belief on the others/);
  assert.match(h,/calls the commission a belief rather than a certainty/);
  assert.match(h,/states all three positions and settles none of them/);
  assert.match(a.history.en,/belief rather than a certainty/);
  assert.match(a.history.ar,/مش حقيقة محسومة/);
});

test('the measurements disagree and every figure is carried',()=>{
  const h=items('history');
  assert.match(h,/The measurements disagree and every figure is carried/);
  assert.match(h,/read the tonnage as a range of estimates/);
});

test('the visit is framed around the working site, not a monument',()=>{
  const s=items('see');
  assert.match(s,/The shape reads from the rim of the trench/);
  assert.match(s,/The tool marks are the closest you get to the people who cut it/);
  assert.match(s,/the current position needs checking/);
});

test('the UNESCO listing note keeps the English page caveat',()=>{
  const h=items('history');
  assert.match(h,/neither Nubian nor between those two places/);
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

test('reviewedAt records this pass',()=>{assert.equal(a.reviewedAt,'2026-12-23');});
