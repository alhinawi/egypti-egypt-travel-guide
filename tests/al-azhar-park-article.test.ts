import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['al-azhar-park'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arItems=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the park history runs from the dump to the project around it',()=>{
  assert.equal(a.history.items.length,8);
  const t=(items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en).toLowerCase();
  for(const s of['2005','30 hectares','1984','aga khan','1997','40 metres','1,000,000 cubic metres','15 metres','1.5 kilometres','ayyubid','bab al-barqiyya','4,000 square metres','1,000 pieces','60 great public spaces','check the current position'])assert.ok(t.includes(s),'history misses '+s);
});

test('the landfill and the cisterns are carried as the reason the shape is what it is',()=>{
  const h=items('history');
  assert.match(h,/40 metres deep/);
  assert.match(h,/three cisterns/);
  assert.match(h,/divided into five sections/);
});

test('the museum is described as planned, not open',()=>{
  const s=items('see');
  assert.match(s,/still under development/);
  assert.match(s,/treat the museum as planned/);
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
    ['2005','2005'],
    ['30 hectares','30 هكتار'],
    ['7 years','7 سنين'],
    ['1984','1984'],
    ['1997','1997'],
    ['40 metres','40 متر'],
    ['15 metres','15 متر'],
    ['1.5 kilometres','1.5 كيلومتر'],
    ['4 kilometres','4 كيلومتر'],
    ['31-hectare','31 هكتار'],
    ['62 metres','62 متر'],
    ['five sections','خمس أقسام'],
    ['4,000 square metres','4,000 متر مربع'],
    ['1,000 pieces','1,000 قطعة'],
    ['60 great public spaces','60 مكان عام'],
    ['16th century','القرن 16'],
  ];
  for(const [e,arx] of pairs){
    assert.ok(en.includes(e),'English misses '+e);
    assert.ok(ar.includes(arx),'Arabic misses '+arx);
  }
});

test('no prices, no clock times, no money of any kind',()=>{
  const all=items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en;
  assert.doesNotMatch(all,/EGP|\bLE\b|£|\$|\bcost|\bprice|entrance fee|ticket|\d\d:\d\d|\b\d+ ?(?:am|pm)\b|\bdirham|\bdinar|\bpounds\b|\btalents\b|million|\+20-/i);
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
  const p=places.find(x=>x.id==='al-azhar-park');
  assert.ok(p);
  assert.equal(p!.description.en,a.see.en);
  assert.equal(p!.description.ar,a.see.ar);
});
