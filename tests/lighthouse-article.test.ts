import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['lighthouse'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arItems=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the town context runs from the Nabataean port to the diving capital',()=>{
  assert.equal(a.see.items.length,14);
  assert.ok(!('history'in a),'a reef site should not carry a fabricated history section');
  const t=(items('see')+' '+a.see.en).toLowerCase();
  for(const s of['nabataean','106','1982','fanar','check the current position'])assert.ok(t.includes(s),'history misses '+s);
});

test('the reef site is described from PADI and the sculptures are kept apart from ruins',()=>{
  const s=items('see');
  assert.match(s,/almost exactly in the centre of the town/);
  assert.match(s,/giant pinnacles full of soft and hard corals/);
  assert.match(s,/swimming over the saddle into a coral garden/);
  assert.match(s,/modern additions to the site, not ancient submerged ruins/);
});

test('the two-part town and the Nabataean port are carried as the pages give them',()=>{
  const h=items('see');
  assert.match(h,/three: Masbat/);
  assert.match(h,/divides it into two/);
  assert.match(h,/Nabataean Arabs from the second century BCE until 106 CE/);
});

test('every history and see item is bilingual and sourced to https',()=>{
  for(const k of['see']){
    assert.equal(a[k].items.length,14);
    for(const i of a[k].items){
      assert.ok(i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
});

test('every count in the English copy reads as a number in the Arabic copy',()=>{
  const en=items('see').toLowerCase();
  const ar=arItems('see');
  const pairs:[string,string][]=[
    ['106','106'],['1982','1982'],
  ];
  for(const [e,arx] of pairs){
    assert.ok(en.includes(e),'English misses '+e);
    assert.ok(ar.includes(arx),'Arabic misses '+arx);
  }
});

test('no prices, no clock times, no money of any kind',()=>{
  const all=items('see')+' '+a.see.en;
  assert.doesNotMatch(all,/EGP|\bLE\b|£|\$|\bcost|\bprice|entrance fee|ticket|\d\d:\d\d|\b\d+ ?(?:am|pm)\b|\bdirham|\bdinar|\bpounds\b|\btalents\b|\bmillion\b(?! years)|\+20-/i);
});

test('the Arabic copy is clean of Latin, tatweel, lam-digit, Arabic-Indic digits and question marks',()=>{
  const all=arItems('see');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/[\u0400-\u04FF]/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/لـ?\d/);
  assert.doesNotMatch(all,/[\u0660-\u0669]/);
  assert.doesNotMatch(all,/؟/);
});

test('the hero blurb matches the see lead in the catalogue',()=>{
  const p=places.find(x=>x.id==='lighthouse');
  assert.ok(p);
  assert.equal(p!.description.en,a.see.en);
  assert.equal(p!.description.ar,a.see.ar);
});
