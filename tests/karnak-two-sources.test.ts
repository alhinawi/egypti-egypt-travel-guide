import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
const a=(articles as any).karnak;
const fam=(u:string)=>{const h=new URL(u).hostname;return h.endsWith('wikipedia.org')?'wikipedia':h};

test('every Karnak item rests on two independent publishers, never Wikipedia alone',()=>{
  for(const i of a.see.items){
    assert.ok(i.source_urls.length>=2,'item has one link');
    assert.ok(new Set(i.source_urls.map(fam)).size>=2,'item leans on one publisher: '+i.source_urls.join(' '));
  }
});

test('the contested figures on Karnak name who gives which number',()=>{
  const t=a.see.items.map((i:any)=>i.text.en).join(' ');
  assert.match(t,/Digital Karnak/);assert.match(t,/Wikipedia/);
  assert.match(t,/14\.5 metres/);assert.match(t,/43 metres/);
  assert.match(t,/29 metres/);assert.match(t,/30 metres/);
  assert.match(t,/356/);assert.match(t,/336/);
  assert.doesNotMatch(t,/sources disagree|المصادر بتختلف/i);
});

test('Karnak keeps the reader facing the current position, not a timetable',()=>{
  const t=a.see.items.map((i:any)=>i.text.en).join(' ')+' '+a.see.en;
  assert.match(t,/check the current position/i);
  assert.doesNotMatch(t,/EGP|ticket price|opening hours|entrance fee|\bcost\b|\bprice\b|\bmillion\b(?! years)/i);
});

test('the Karnak Arabic stays clean',()=>{
  const all=[a.see.ar,a.see.items.map((i:any)=>i.text.ar).join(' ')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/[٠-٩۰-۹]/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/ل[٠-٩0-9]/);
});
