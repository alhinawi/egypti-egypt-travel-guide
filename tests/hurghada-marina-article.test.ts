import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['hurghada-marina'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arItems=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the marina history runs from the decree to the opening and the district it promised',()=>{
  assert.equal(a.history.items.length,8);
  const t=(items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en).toLowerCase();
  for(const s of['141 of 2003','sogreah','2008','150,000','30 yachts a year','check the current position'])assert.ok(t.includes(s),'article misses '+s);
});

test('the traffic figure is carried and the capacity figures are left unprinted',()=>{
  const h=items('history');
  assert.match(h,/about 30 yachts a year/);
  assert.match(h,/no single capacity is printed here/);
  assert.match(h,/Capacity is what the berths can hold; traffic is how many came/);
  assert.doesNotMatch(h,/\b188\b/,'a capacity figure the second publisher does not carry is back');
});

test('the state figures and the opening report are named for what they are',()=>{
  const h=items('history');
  assert.match(h,/61,497 square metres are water and 88,504 square metres are land/);
  assert.match(h,/the Daily News Egypt report of June 2008/);
  assert.match(h,/a project ten years in the making/);
  assert.match(h,/Republican Decree 141 of 2003/);
});

test('the place is described by its edges, not as a promenade alone',()=>{
  const s=items('see');
  assert.match(s,/the Red Sea is its eastern boundary, the fishing port and the fish auction its northern one/);
  assert.match(s,/the governorate's public beach its southern one/);
  assert.match(s,/It is a working marina, not a display/);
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
    ['141','141'],['2003','2003'],['2008','2008'],['2000','2000'],['150,000','150,000'],
    ['61,497','61,497'],['88,504','88,504'],['30','30'],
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
  const p=places.find(x=>x.id==='hurghada-marina');
  assert.ok(p);
  assert.equal(p!.description.en,a.see.en);
  assert.equal(p!.description.ar,a.see.ar);
});

test('the marina pass is recorded and the figures are audited',()=>{
  assert.equal(a.reviewedAt,'2026-12-28');
  assert.equal(a.numberAudit,'2026-12-28');
});
