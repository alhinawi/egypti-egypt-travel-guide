import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['gayer-anderson-museum'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arItems=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the house history runs from the two houses to the museum',()=>{
  assert.equal(a.history.items.length,8);
  const t=(items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en).toLowerCase();
  for(const s of['bayt al-kritliyya','ibn tulun','947 ah','1545','1041 ah','1631','abd al-qadir al-hadad','amina bint salem','crete','1928','committee for the conservation of arab monuments','1935','assembly','1942','1945','4,000','2,000','29 halls','the spy who loved me','check the current position'])assert.ok(t.includes(s),'history misses '+s);
});

test('the two dates and the period label are carried without a verdict',()=>{
  const h=items('history');
  assert.match(h,/Start with the official dating/);
  assert.match(h,/1632 in one passage/);
  assert.match(h,/Mamluk label sits against a 1631 date/);
  assert.match(h,/not as a second dating/);
});

test('the entrances are described, not read as a rule about the household',()=>{
  const s=items('see');
  assert.match(s,/Neither page says which door the household used day to day/);
  assert.doesNotMatch(s,/only one of them was for the household/);
});

test('the collection is described with its condition, not as a gift alone',()=>{
  const h=items('history');
  assert.match(h,/would belong to the Egyptian people after his death/);
  assert.match(h,/turned the building into the museum/);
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
    ['947 ah','947 هجرية'],
    ['1545','1545'],
    ['1041 ah','1041 هجرية'],
    ['1631','1631'],
    ['1632','1632'],
    ['1928','1928'],
    ['1935','1935'],
    ['1942','1942'],
    ['1945','1945'],
    ['1904','1904'],
    ['1907','1907'],
    ['1914','1914'],
    ['1919','1919'],
    ['1924','1924'],
    ['4,000','4,000'],
    ['2,000','2,000'],
    ['29 halls','29 قاعة'],
    ['five main entrances','خمس مداخل'],
    ['fifteen metres','خمسة عشر متر'],
    ['four columns','أربع أعمدة'],
    ['the fourteenth and the seventeenth','القرن الرابع عشر والقرن السابع عشر'],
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
  const p=places.find(x=>x.id==='gayer-anderson-museum');
  assert.ok(p);
  assert.equal(p!.description.en,a.see.en);
  assert.equal(p!.description.ar,a.see.ar);
});
