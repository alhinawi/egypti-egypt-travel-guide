import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['bahariya-oasis'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arItems=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the oasis history runs from the Neolithic to the dinosaurs',()=>{
  assert.equal(a.history.items.length,8);
  const t=(items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en).toLowerCase();
  for(const s of['370 kilometres','94 kilometres','42 kilometres','2,000 square kilometres','45 ce','miroslav barta','alexander the great','1995','1999','34 tombs','early seventies','2010','2019','2021','august 2026','100 to 95 million','spinosaurus','paralititan','32,815','2006','check the current position'])assert.ok(t.includes(s),'history misses '+s);
});

test('the two distance and area figures are both carried',()=>{
  const h=items('history');
  assert.match(h,/370 kilometres from Cairo/);
  assert.match(h,/365 kilometres south-west of Giza/);
  assert.match(h,/neither is corrected/);
});

test('the mummy find claims only what has been dug',()=>{
  const h=items('history');
  assert.match(h,/approximately 34 tombs have been excavated/);
  assert.match(h,/does not claim a total number of mummies in the ground/);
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
    ['365 kilometres','365 كيلومتر'],
    ['94 kilometres','94 كيلومتر'],
    ['42 kilometres','42 كيلومتر'],
    ['2,000 square kilometres','2,000 كيلومتر مربع'],
    ['45 ce','45 ميلادية'],
    ['1995','1995'],
    ['1999','1999'],
    ['34 tombs','34 مقبرة'],
    ['2010','2010'],
    ['14 greco-roman tombs','14 مقبرة'],
    ['2019','2019'],
    ['19 structures','19 مبنى'],
    ['2021','2021'],
    ['2026','2026'],
    ['100 to 95 million','100 لحد 95 مليون'],
    ['1912','1912'],
    ['32,815','32,815'],
    ['2006','2006'],
    ['400 springs','400 عين'],
    ['ten kilometres','عشرة كيلومتر'],
    ['50 kilometres','50 كيلومتر'],
    ['26th dynasty','الأسرة 26'],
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
