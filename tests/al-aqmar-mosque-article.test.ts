import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['al-aqmar-mosque'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arItems=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the mosque history runs from the Fatimid commission to the 1993 renovation',()=>{
  assert.equal(a.history.items.length,8);
  const t=(items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en).toLowerCase();
  for(const s of['519 ah','1125','1126','al-ma\'mun al-bata\'ihi','al-amir','1121','1393','1397','799 ah','yalbugha','1412','1805','1848','1993','dawoodi bohras','bir al-azama','check the current position'])assert.ok(t.includes(s),'history misses '+s);
});

test('the dating and the restoration dates are carried without a verdict',()=>{
  const h=items('history');
  assert.match(h,/completed in 1125/);
  assert.match(h,/lists both 1125 and 1126/);
  assert.match(h,/1393 or 1397/);
});

test('the facade and the mihrab are described as partly modern',()=>{
  const s=items('see');
  assert.match(s,/modern restoration and reconstruction by the Bohras/);
  assert.match(s,/replaced al-Salimi's mihrab/);
  assert.match(s,/criticised for sacrificing historic elements/);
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
    ['519 ah','519 هجرية'],
    ['1125','1125'],
    ['1126','1126'],
    ['1121','1121'],
    ['1393','1393'],
    ['1397','1397'],
    ['799 ah','799 هجرية'],
    ['1412','1412'],
    ['1805','1805'],
    ['1848','1848'],
    ['1993','1993'],
    ['ten metres','عشرة أمتار'],
    ['three bays','تلات بلاطات'],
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
  const p=places.find(x=>x.id==='al-aqmar-mosque');
  assert.ok(p);
  assert.equal(p!.description.en,a.see.en);
  assert.equal(p!.description.ar,a.see.ar);
});
