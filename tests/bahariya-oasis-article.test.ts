import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['bahariya-oasis'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arItems=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the page keeps only what two publishers carry',()=>{
  assert.equal(a.history.items.length,8);
  const t=(items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en).toLowerCase();
  for(const s of['370 kilometres','spinosaurus','paralititan','miroslav barta','alexander the great','check the current position','ten thousand'])assert.ok(t.includes(s),'page misses '+s);
  // figures that stood on one publisher were dropped, not moved
  for(const gone of['94 kilometres','42 kilometres','2,000 square kilometres','365 kilometres','34 tombs','32,815','400 springs','ten kilometres','50 kilometres','100 to 95 million','1912','45 ce']){
    assert.ok(!t.includes(gone),'single-publisher figure still on the page: '+gone);
  }
});

test('the distance is the one figure two publishers agree on, and the disagreement is named',()=>{
  const h=items('history');
  assert.match(h,/about 370 kilometres from Cairo/);
  assert.match(h,/does not survive rounding/);
  assert.ok(!/365 kilometres south-west/.test(h),'the second distance was dropped, not carried');
});

test('the mummy find is given as an estimate and without a year',()=>{
  const h=items('history');
  assert.match(h,/about ten thousand mummies/);
  assert.match(h,/estimate/);
  assert.match(h,/Nothing like ten thousand has been dug up/);
  assert.ok(!/1995|1999|2000/.test(h.replace(/dates the discovery to 2000|to 1995 with digging from 1999/g,'')),'a single year is asserted');
});

test('every history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    assert.equal(a[k].items.length,8);
    for(const i of a[k].items){
      assert.ok(i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=2);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
      const en=i.source_urls.some((u:string)=>u.includes('en.wikipedia'));
      const ar=i.source_urls.some((u:string)=>u.includes('ar.wikipedia'));
      assert.ok(en&&ar,k+' item is missing an English or an Arabic source');
    }
  }
});

test('every count in the English copy reads as a number in the Arabic copy',()=>{
  const en=(items('history')+' '+items('see')).toLowerCase();
  const ar=arItems('history')+' '+arItems('see');
  const pairs:[string,string][]=[
    ['370 kilometres','370 كيلومتر'],
    ['ten thousand','عشرة آلاف'],
    ['twenty-fifth dynasty','الأسرة الخامسة والعشرين'],
  ];
  for(const [e,arx] of pairs){
    assert.ok(en.includes(e),'English misses '+e);
    assert.ok(ar.includes(arx),'Arabic misses '+arx);
  }
});

test('no prices, no clock times, no money of any kind',()=>{
  const all=items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en;
  assert.doesNotMatch(all,/EGP|\bLE\b|£|\$|\bcost|\bprice|entrance fee|ticket|\d\d:\d\d|\b\d+ ?(?:am|pm)\b|\bdirham|\bdinar|\bpounds\b|\btalents\b|\\bmillion\\b(?! years)|\+20-/i);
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
  const p=places.find(x=>x.id==='bahariya-oasis');
  assert.ok(p);
  assert.equal(p!.description.en,a.see.en);
  assert.equal(p!.description.ar,a.see.ar);
});
