import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['bab-zuweila'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arItems=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Bab Zuweila history runs from the first gate to the last restoration',()=>{
  assert.equal(a.history.items.length,8);
  const t=(items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en).toLowerCase();
  for(const s of['969','mudbrick','bab al-qus','100 metres','1092','badr al-jamali','485 ah','25 metres','25.72','24 metres','zawila','fezzan','zebulun','1160','shama\'il','1415 and 1422','ibn al-qazzaz','1260','hulagu','6 envoys','qutuz','ain jalut','1517','tuman bay','mahmal','mitwali','1650','1869','1860 and 1875','1880','1999 to 2003','american research center','2 metres','check the current position'])assert.ok(t.includes(s),'history misses '+s);
});

test('the name is carried with both claimants',()=>{
  const h=items('history');
  assert.match(h,/a Berber tribe from the town of Zawila/);
  assert.match(h,/caravans going west towards the town of Zuwayla deep in the Libyan desert/);
  assert.match(h,/Both explanations are written here as their pages give them/);
});

test('the saint material is written as local tradition',()=>{
  const h=items('history');
  assert.match(h,/possibly fictional/);
  assert.match(h,/people came to pray there for his intercession/);
});

test('every history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      assert.ok(i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=2);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
      const en=i.source_urls.some((u:string)=>u.includes('en.wikipedia'));
      const ar=i.source_urls.some((u:string)=>u.includes('ar.wikipedia'));
      assert.ok(en&&ar,k+' item is missing an English or an Arabic source');
    }
  }
  assert.equal(a.see.items.length,7);
});

test('every count in the English copy reads as a number in the Arabic copy',()=>{
  const en=(items('history')+' '+items('see')).toLowerCase();
  const ar=arItems('history')+' '+arItems('see');
  const pairs:[string,string][]=[
    ['969','969'],
    ['1092','1092'],
    ['485 ah','485 هجرية'],
    ['25 metres deep','عمقها 25 متر'],
    ['25.72','25.72'],
    ['24 metres','24 متر'],
    ['100 metres','100 متر'],
    ['1160','1160'],
    ['1408','1408'],
    ['1415 and 1422','1415 و1422'],
    ['1260','1260'],
    ['1517','1517'],
    ['1650','1650'],
    ['1869','1869'],
    ['1880','1880'],
    ['1999 to 2003','1999 إلى 2003'],
    ['nearly 2 metres','حوالي 2 متر'],
    ['3.5 tons','3.5 طن'],
  ];
  for(const [e,arx] of pairs){
    assert.ok(en.includes(e),'English misses '+e);
    assert.ok(ar.includes(arx),'Arabic misses '+arx);
  }
});

test('no prices, no clock times, no money of any kind',()=>{
  const all=items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en;
  assert.doesNotMatch(all,/EGP|\bLE\b|£|\$|\bcost|\bprice|entrance fee|ticket|\d\d:\d\d|\b\d+ ?(?:am|pm)\b|\bdirham|\bdinar|\bpounds\b|\btalents\b/i);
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
  const p=places.find(x=>x.id==='bab-zuweila');
  assert.ok(p);
  assert.equal(p!.description.en,a.see.en);
  assert.equal(p!.description.ar,a.see.ar);
});

test('reviewedAt records this pass',()=>{assert.equal(a.reviewedAt,'2026-12-24');});
