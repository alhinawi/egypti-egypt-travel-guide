import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['coptic-museum'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arItems=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Coptic Museum history runs from the campaign to the repairs',()=>{
  assert.equal(a.history.items.length,7);
  const t=(items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en).toLowerCase();
  for(const s of['marcus','1898','1893','1908','cyril v','14 march 1910','8,000','maspero','babylon','augustus','trajan','1931','1939','1944','1966','1983 and 1984','1986 and 1988','1992','16,000','15,000','twelve sections','check the current position'])assert.ok(t.includes(s),'history misses '+s);
});

test('the size of the collection is carried both ways',()=>{
  const h=items('history');
  assert.match(h,/16,000 artefacts/);
  assert.match(h,/around 15,000/);
  assert.match(h,/this page does not decide it/);
});

test('the manuscript card claims only what the sources support',()=>{
  const s=items('see');
  assert.match(s,/The museum holds decorated manuscripts/);
  assert.match(s,/does not say what of that material is on display/);
  assert.match(s,/makes no promise about seeing manuscripts/);
  assert.doesNotMatch(s,/1,200|specialist researchers only|open to specialist/);
});

test('every history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    assert.equal(a[k].items.length,7);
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
    ['1898','1898'],
    ['1893','1893'],
    ['1908','1908'],
    ['14 march 1910','14 مارس سنة 1910'],
    ['8,000','8,000'],
    ['1931','1931'],
    ['1939','1939'],
    ['1944','1944'],
    ['1966','1966'],
    ['1983 and 1984','1983 و1984'],
    ['1986 and 1988','1986 و1988'],
    ['1992','1992'],
    ['16,000','16,000'],
    ['15,000','15,000'],
    ['7 main departments','7 أقسام رئيسية'],
    ['6 of them','عددها 6'],
  ];
  for(const [e,arx] of pairs){
    assert.ok(en.includes(e),'English misses '+e);
    assert.ok(ar.includes(arx),'Arabic misses '+arx);
  }
});

test('no prices, no clock times, no money of any kind',()=>{
  const all=items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en;
  assert.doesNotMatch(all,/EGP|\bLE\b|£|\$|\bcost|\bprice|entrance fee|ticket|\d\d:\d\d|\b\d+ ?(?:am|pm)\b|\bdirham|\bdinar|\bpounds\b|\btalents\b|\+20-/i);
});

test('the Arabic copy is clean of Latin, tatweel, lam-digit, Arabic-Indic digits and question marks',()=>{
  const all=arItems('history')+' '+arItems('see');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/[\u0400-\u04FF]/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/لـ?\d/);
  assert.doesNotMatch(all,/[٠-٩]/);
  assert.doesNotMatch(all,/؟/);
});

test('the hero blurb matches the see lead in the catalogue',()=>{
  const p=places.find(x=>x.id==='coptic-museum');
  assert.ok(p);
  assert.equal(p!.description.en,a.see.en);
  assert.equal(p!.description.ar,a.see.ar);
});

test('reviewedAt records this pass',()=>{assert.equal(a.reviewedAt,'2026-12-24');});
