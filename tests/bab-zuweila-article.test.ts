import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['bab-zuweila'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arItems=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Bab Zuweila history runs from the first gate to the last restoration',()=>{
  assert.equal(a.history.items.length,8);
  const t=(items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en).toLowerCase();
  for(const s of['969','mudbrick','bab al-qus','1092','badr al-jamali','485 ah','24 metres','zawila','fezzan','zebulun','shama\'il','1415','ibn al-qazzaz','hulagu','qutuz','ain jalut','1517','tuman bay','mahmal','mitwali','american research center','2003','check the current position'])assert.ok(t.includes(s),'history misses '+s);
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
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
  assert.equal(a.see.items.length,7);
});

test('every figure in the reader text is declared with its publishers',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      const ns=i.numberSources||{};
      for(const m of (i.text.en.match(/\b\d[\d,.]*(?:\s?(?:m|metres|meters|tons))?\b/g)||[])){
        assert.ok(Object.keys(ns).some((key:string)=>key.replace(/,/g,'').includes(m.replace(/,/g,''))),`${k} item carries "${m}" with no numberSources entry`);
      }
    }
  }
  assert.deepEqual(a.history.items[1].numberSources['1092'].urls.length,3);
  assert.deepEqual(a.history.items[1].numberSources['24'].urls.length,2);
});

test('figures with a single publisher are gone from the reader text',()=>{
  const all=items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en;
  for(const f of['100 metres north','25 metres deep','25.72','1160','1218','1408','1650','1869','1860 and 1875','1880','1999 to 2003','nearly 2 metres','3.5 tons','6 envoys','in 1260','300 years'])assert.ok(!all.includes(f),'reader text still carries the single-publisher figure '+f);
});

test('the years that do stay are the ones two publishers carry',()=>{
  const h=items('history');
  assert.match(h,/the ministry page dates it to 485 AH, which it gives as 1092/);
  assert.match(h,/the ministry page and the Cairo governorate page both give as 1517/);
  assert.match(h,/The ministry page and the Cairo governorate page both date the minarets to 1415/);
  assert.match(h,/the ministry page gives as a five-year project ending in 2003/);
});

test('the minaret end date is stated as a named disagreement',()=>{
  const h=items('history');
  assert.match(h,/Archnet gives the mosque as 1415 to 1422/);
  assert.match(h,/the ministry page ends it in 1421/);
  assert.match(h,/so the start is agreed and the end is not/);
});

test('every count in the English copy reads as a number in the Arabic copy',()=>{
  const en=(items('history')+' '+items('see')).toLowerCase();
  const ar=arItems('history')+' '+arItems('see');
  const pairs:[string,string][]=[
    ['969','969'],
    ['1092','1092'],
    ['485 ah','485 هجري'],
    ['24 metres','24 متر'],
    ['1415','1415'],
    ['1422','1422'],
    ['1517','1517'],
    ['2003','2003'],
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

test('reviewedAt records the editorial pass and does not move for the number audit',()=>{assert.equal(a.reviewedAt,'2026-12-24');});
test('numberAudit records this pass',()=>{assert.equal(a.numberAudit,'2027-01-01');});
