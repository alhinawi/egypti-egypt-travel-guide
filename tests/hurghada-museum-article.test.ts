import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['hurghada-museum'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arItems=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the museum history runs from the partnership to the sections it holds',()=>{
  assert.equal(a.history.items.length,8);
  const t=(items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en).toLowerCase();
  for(const s of['29 february 2020','mostafa madbouli','khaled el-enany','meret-amon','the other world','resting heracles','sadana','check the current position'])assert.ok(t.includes(s),'article misses '+s);
});

test('the size figure is carried only where two publishers agree on it',()=>{
  const h=items('history');
  assert.match(h,/about 3,000 square metres in the display halls/);
  assert.match(h,/Ahram Weekly gives the same figure for the building/);
  assert.match(h,/no site area is printed here/);
  assert.doesNotMatch(h,/\b(10,000|22,000|100,000)\b/,'a site figure with one publisher is back');
});

test('the collection count is dated rather than fixed',()=>{
  const s=items('see');
  assert.match(s,/close to 2,000 pieces/);
  assert.match(s,/gave a smaller figure/);
  assert.match(s,/what a reinstallation does to a number/);
  assert.doesNotMatch(s,/1,392/,'a count with one publisher is back');
});

test('the maritime section is tied to the wreck and its published tonnage',()=>{
  const h=items('history');
  assert.match(h,/pieces from the wreck of the Sadana/);
  assert.match(h,/Institute of Nautical Archaeology/);
  assert.match(h,/900 tons/);
  assert.doesNotMatch(h,/5.3 kilometres|27 to 45 metres|24 pieces/,'a wreck measurement with one publisher is back');
});

test('every history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    assert.equal(a[k].items.length,8);
    for(const i of a[k].items){
      assert.ok(i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
});

test('every count in the English copy reads as a number in the Arabic copy',()=>{
  const en=(items('history')+' '+items('see')).toLowerCase();
  const ar=arItems('history')+' '+arItems('see');
  const pairs:[string,string][]=[
    ['2020','2020'],['3,000','3,000'],['2,000','2,000'],['900','900'],
  ];
  for(const [e,arx] of pairs){
    assert.ok(en.includes(e),'English misses '+e);
    assert.ok(ar.includes(arx),'Arabic misses '+arx);
  }
});

test('no prices, no clock times, no money of any kind',()=>{
  const all=items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en;
  assert.doesNotMatch(all,/EGP|\bLE\b|£|\$|\bcost|\bprice|entrance fee|ticket|\d\d:\d\d|\b\d+ ?(?:am|pm)\b|\bdirham|\bdinar|\bpounds\b|\bmillion\b(?! years)|\+20-/i);
});

test('the Arabic copy is clean of Latin, tatweel, lam-digit, Arabic-Indic digits and question marks',()=>{
  const all=arItems('history')+' '+arItems('see');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/[\u0400-\u04FF]/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/لـ?\d/);
  assert.doesNotMatch(all,/[\u0660-\u0669]/);
  assert.doesNotMatch(all,/؟/);
});

test('the hero blurb matches the see lead in the catalogue',()=>{
  const p=places.find(x=>x.id==='hurghada-museum');
  assert.ok(p);
  assert.equal(p!.description.en,a.see.en);
  assert.equal(p!.description.ar,a.see.ar);
});

test('the museum pass is recorded and the figures are audited',()=>{
  assert.equal(a.reviewedAt,'2026-12-28');
  assert.equal(a.numberAudit,'2026-12-28');
});
