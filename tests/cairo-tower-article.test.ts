import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['cairo-tower'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arItems=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Cairo Tower history runs from the build to the restoration',()=>{
  assert.equal(a.history.items.length,7);
  const t=(items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en).toLowerCase();
  for(const s of['1956','1961','naoum shebib','187 metres','gezira island','43 metres','lotus','revolving restaurant','kermit roosevelt','algerian','waqf roosevelt','37 years','1998','1982','1962','2006','2009','emergency staircase','aswan granite','45 seconds','143 metres','check the current position'])assert.ok(t.includes(s),'history misses '+s);
});

test('the two pages are carried where they differ',()=>{
  const h=items('history');
  assert.match(h,/between 2006 and 2009/);
  assert.match(h,/between 2006 and 2008/);
  assert.match(h,/English infobox counts 3, the Arabic infobox counts 1/);
});

test('the money claim is a claim, with no figure',()=>{
  const h=items('history');
  assert.match(h,/documents published by Major General Adel Shaheen/);
  assert.match(h,/their claim and not as a finding/);
  assert.doesNotMatch(h,/million|\$|£/i);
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
    ['187 metres','187 متر'],
    ['about 43 metres','حوالي 43 متر'],
    ['37 years','37 سنة'],
    ['21 years','21 سنة'],
    ['2006 and 2009','2006 و2009'],
    ['2006 and 2008','2006 و2008'],
    ['45 seconds','45 ثانية'],
    ['16 floors','16 طابق'],
    ['floor 14','الطابق 14'],
    ['143 metres','143 متر'],
    ['160 metres','160 متر'],
    ['1950s','1950'],
  ];
  for(const [e,arx] of pairs){
    assert.ok(en.includes(e),'English misses '+e);
    assert.ok(ar.includes(arx),'Arabic misses '+arx);
  }
});

test('no prices, no clock times, no money of any kind',()=>{
  const all=items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en;
  assert.doesNotMatch(all,/EGP|\bLE\b|£|\$|entrance fee|ticket price|\d\d:\d\d|\b\d+ ?(?:am|pm)\b|\bdirham|\bdinar|\bpounds\b|\btalents\b|\bmillion\b/i);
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
  const p=places.find(x=>x.id==='cairo-tower');
  assert.ok(p);
  assert.equal(p!.description.en,a.see.en);
  assert.equal(p!.description.ar,a.see.ar);
});

test('reviewedAt records this pass',()=>{assert.equal(a.reviewedAt,'2026-12-24');});
