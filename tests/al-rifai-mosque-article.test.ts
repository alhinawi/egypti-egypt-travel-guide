import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['al-rifai-mosque'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arItems=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Rifai history runs from the zawiya to the tombs',()=>{
  assert.equal(a.history.items.length,7);
  const t=(items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en).toLowerCase();
  for(const s of['al-dakhirah','1122','ali abu shubbak','yahya al-ansari','1182','iraq','khushiyar','hussein pasha fahmi','1869','1880','1885','25 years','abbas hilmi ii','max herz','12 july 1906','240','bohemia','1911','1912','neo-mamluk','sultan hassan','hussein kamel','fuad i','farouk','qubbat afandina','1894','1944','1980','check the current position'])assert.ok(t.includes(s),'history misses '+s);
});

test('the end of the building is carried as both pages give it',()=>{
  const h=items('history');
  assert.match(h,/1911/);
  assert.match(h,/1912/);
  assert.match(h,/both dates are here/);
});

test('the capacity is the English page claim, not shared',()=>{
  const s=items('see');
  assert.match(s,/capacity of 10,000/);
  assert.match(s,/which the Arabic page does not give/);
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
    ['516 ah','516 هجرية'],
    ['1122','1122'],
    ['578 ah','578 هجرية'],
    ['1182','1182'],
    ['1869','1869'],
    ['1880','1880'],
    ['1885','1885'],
    ['25 years','25 سنة'],
    ['1905','1905'],
    ['12 july 1906','12 يوليو 1906'],
    ['240','240'],
    ['1911','1911'],
    ['1912','1912'],
    ['6,500','6,500'],
    ['1,767','1,767'],
    ['10,000','10,000'],
    ['around 1361','حوالي 1361'],
    ['1895','1895'],
    ['1917','1917'],
    ['1936','1936'],
    ['1894','1894'],
    ['1944','1944'],
    ['1980','1980'],
    ['2 minarets','2 منارة'],
    ['6 doors','6 أبواب'],
  ];
  for(const [e,arx] of pairs){
    assert.ok(en.includes(e),'English misses '+e);
    assert.ok(ar.includes(arx),'Arabic misses '+arx);
  }
});

test('no prices, no clock times, no money of any kind',()=>{
  const all=items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en;
  assert.doesNotMatch(all,/EGP|\bLE\b|£|\$|entrance fee|ticket price|\d\d:\d\d|\b\d+ ?(?:am|pm)\b|\bdirham|\bdinar|\bpounds\b|\btalents\b/i);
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
  const p=places.find(x=>x.id==='al-rifai-mosque');
  assert.ok(p);
  assert.equal(p!.description.en,a.see.en);
  assert.equal(p!.description.ar,a.see.ar);
});

test('reviewedAt records this pass',()=>{assert.equal(a.reviewedAt,'2026-12-24');});
