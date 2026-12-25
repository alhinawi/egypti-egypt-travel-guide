import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['ahmad-al-badawi-mosque'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arItems=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the mosque history runs from the death to the mawlid',()=>{
  assert.equal(a.history.items.length,8);
  const t=(items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en).toLowerCase();
  for(const s of['675 ah','24 august 1276','79','al-nasir muhammad','qaytbay','ali bey al-kabir','sixties','one and a half feddans','10 metres','thousand beads','mawlid','check the current position'])assert.ok(t.includes(s),'history misses '+s);
});

test('the name of the first builder and the founding date mismatch are both carried',()=>{
  const h=items('history');
  assert.match(h,/Abd al-Mu'tal/);
  assert.match(h,/Abd al-Aal/);
  assert.match(h,/does not fit its own founder/);
});

test('the zarih and the rebuilding are described without inventing dates',()=>{
  const s=items('see');
  assert.match(s,/metal zarih was built around the grave/);
  assert.match(s,/at least one of the three is modern/);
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
    ['675 ah','675 هجرية'],
    ['24 august 1276','24 أغسطس 1276'],
    ['1276','1276'],
    ['79','79'],
    ['10 metres','10 متر'],
    ['thousand beads','ألف حبة'],
    ['one and a half feddans','فدان ونص'],
    ['three domes','تلات قباب'],
    ['three minarets','تلات مآذن'],
    ['four arcades','أربع أروقة'],
    ['fourteenth century ah','القرن الرابع عشر الهجري'],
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
  const p=places.find(x=>x.id==='ahmad-al-badawi-mosque');
  assert.ok(p);
  assert.equal(p!.description.en,a.see.en);
  assert.equal(p!.description.ar,a.see.ar);
});
