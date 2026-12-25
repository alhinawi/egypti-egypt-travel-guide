import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['cavafy'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arItems=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the museum history runs from his birth to the 2024 reopening',()=>{
  assert.equal(a.history.items.length,8);
  const t=(items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en).toLowerCase();
  for(const s of['29 april 1863','1907','ministry of public works','154 poems','155 poems','1935','1977','16 november 1992','may 2024','check the current position'])assert.ok(t.includes(s),'history misses '+s);
});

test('the canon count and the two museum beginnings are carried without a verdict',()=>{
  const h=items('history');
  assert.match(h,/154 poems/);
  assert.match(h,/155 poems/);
  assert.match(h,/differ by one poem/);
  assert.match(h,/first cavafy museum was set up inside the consulate general/i);
});

test('the translation counts and the Tsirkas room keep both pages',()=>{
  const s=items('see');
  assert.match(s,/20 languages by 40 different scholars/);
  assert.match(s,/15 other languages/);
  assert.match(s,/more than thirty languages/);
  assert.match(s,/lived with Cavafy for some time/);
  assert.match(s,/visited him in this flat in the summer of 1930/);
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
    ['29 april 1863','29 أبريل 1863'],
    ['1907','1907'],
    ['154','154'],
    ['155','155'],
    ['1935','1935'],
    ['1977','1977'],
    ['1992','1992'],
    ['2024','2024'],
    ['3000','3000'],
    ['16 november 1992','16 نوفمبر 1992'],
    ['15 other languages','15 لغة تانية'],
    ['21 landmarks','21 علامة'],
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
  const p=places.find(x=>x.id==='cavafy');
  assert.ok(p);
  assert.equal(p!.description.en,a.see.en);
  assert.equal(p!.description.ar,a.see.ar);
});
