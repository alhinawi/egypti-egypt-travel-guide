import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['antoniadis'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arItems=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the garden history runs from Eleusis to the 1918 donation',()=>{
  assert.equal(a.history.items.length,8);
  const t=(items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en).toLowerCase();
  for(const s of['168 bce','640 ce','1860','paul richard','versailles','1895','1918','1936','1944','check the current position'])assert.ok(t.includes(s),'history misses '+s);
});

test('the two dates of the ground and the two names of the tomb are carried',()=>{
  const h=items('history');
  assert.match(h,/Gaius Popillius Laenas/);
  assert.match(h,/some historians date the gardens themselves to the Ptolemaic period/);
  assert.match(h,/Tomb of Adam and Eve/);
  assert.match(h,/second half of the second century BC/);
});

test('the villa is described by measurement, not as a promise of entry',()=>{
  const s=items('see');
  assert.match(s,/2,859 square metres/);
  assert.match(s,/15 rooms on each of the two main floors/);
  assert.match(s,/What it does not record is any arrangement for visitors inside/);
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
    ['168','168'],['640','640'],['1860','1860'],['1895','1895'],['1918','1918'],
    ['1936','1936'],['1944','1944'],['48 hectares','48 هكتار'],['120 acres','120 فدان'],
    ['2,859','2,859'],['15 rooms','15 أوضة'],['5 feddans','5 فدادين'],
  ];
  for(const [e,arx] of pairs){
    assert.ok(en.includes(e),'English misses '+e);
    assert.ok(ar.includes(arx),'Arabic misses '+arx);
  }
});

test('no prices, no clock times, no money of any kind',()=>{
  const all=items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en;
  assert.doesNotMatch(all,/EGP|\bLE\b|£|\$|\bcost|\bprice|entrance fee|ticket|\d\d:\d\d|\b\d+ ?(?:am|pm)\b|\bdirham|\bdinar|\bpounds\b|\btalents\b|\bmillion\b(?! years)|\+20-/i);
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
  const p=places.find(x=>x.id==='antoniadis');
  assert.ok(p);
  assert.equal(p!.description.en,a.see.en);
  assert.equal(p!.description.ar,a.see.ar);
});
