import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['nubian-museum'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arItems=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Nubian Museum history runs from the salvage campaign to the awards',()=>{
  assert.equal(a.history.items.length,6);
  const t=(items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en).toLowerCase();
  for(const s of['aswan','1960','1980','high dam','mahmoud el-hakim','23 november 1997','1997','aga khan','2001','pedro ramirez vazquez','50,000 square metres','7,000 square metres','3,000 pieces','5,000 artefacts','90 rare monumental pieces','68 unique pieces','503','140 nubian','360','25th dynasty','nubian language','edkobatya','200,000 years'])assert.ok(t.includes(s),'history misses '+s);
});

test('the museum is framed as the last chapter of the salvage campaign',()=>{
  const h=items('history');
  assert.match(h,/Read the museum as the last chapter of that campaign/);
  assert.match(h,/the temples were moved, and the objects and the record were kept here/);
});

test('the counts disagree and both totals stay',()=>{
  const h=items('history');
  assert.match(h,/The counts disagree and both totals stay/);
  assert.match(h,/both are carried here and neither is corrected/);
});

test('the design carries both readings of what it quotes',()=>{
  const h=items('history');
  assert.match(h,/draw on ancient temples, fortresses and the domestic architecture/);
  assert.match(h,/inspired by Pharaonic tombs/);
  assert.match(h,/Both readings of the design are carried/);
});

test('the reconstructed house is marked as an explanation, not an ancient building',()=>{
  const s=items('see');
  assert.match(s,/reconstructed Nubian house/);
  assert.match(s,/not an ancient building moved from a village/);
});

test('the visit is framed around sequence and labels',()=>{
  const s=items('see');
  assert.match(s,/The building is organised by depth/);
  assert.match(s,/The labels do the work the objects cannot/);
  assert.match(s,/the current position needs checking/);
});

test('every history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    assert.equal(a[k].items.length,6);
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
  const p=places.find(x=>x.id==='nubian-museum');
  assert.ok(p);
  assert.equal(p!.description.en,a.see.en);
  assert.equal(p!.description.ar,a.see.ar);
});

test('reviewedAt records this pass',()=>{assert.equal(a.reviewedAt,'2026-12-23');});
