import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['hurghada-museum'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arItems=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the museum history runs from the partnership to the sections it holds',()=>{
  assert.equal(a.history.items.length,8);
  const t=(items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en).toLowerCase();
  for(const s of['29 february 2020','mostafa madbouli','khaled el-enany','meret-amon','the other world','resting heracles','sadana','check the current position'])assert.ok(t.includes(s),'article misses '+s);
});

test('the three published size figures are carried with their claimants',()=>{
  const h=items('history');
  assert.match(h,/about 10,000 square metres/);
  assert.match(h,/a 100,000 square metre site with 3,000 square metres/);
  assert.match(h,/El-Watan in 2024 gives 22,000 square metres/);
  assert.match(h,/the pages do not always say which one they mean/);
});

test('the collection count is dated rather than fixed',()=>{
  const s=items('see');
  assert.match(s,/close to 2,000 pieces/);
  assert.match(s,/about 1,392/);
  assert.match(s,/what a reinstallation does to a number/);
});

test('the maritime section is tied to the wreck with its measurements',()=>{
  const h=items('history');
  assert.match(h,/24 pieces from the wreck of the Sadana/);
  assert.match(h,/5.3 kilometres south of Hurghada/);
  assert.match(h,/27 to 45 metres/);
  assert.match(h,/900 tons/);
});

test('every history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    assert.equal(a[k].items.length,8);
    for(const i of a[k].items){
      assert.ok(i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
});

test('every count in the English copy reads as a number in the Arabic copy',()=>{
  const en=(items('history')+' '+items('see')).toLowerCase();
  const ar=arItems('history')+' '+arItems('see');
  const pairs:[string,string][]=[
    ['2020','2020'],['2024','2024'],['10,000','10,000'],['100,000','100,000'],['22,000','22,000'],
    ['3,000','3,000'],['2,000','2,000'],['1,392','1,392'],['120','120'],['24','24'],['27','27'],
    ['45','45'],['5.3','5.3'],['50','50'],['18','18'],['900','900'],
  ];
  for(const [e,arx] of pairs){
    assert.ok(en.includes(e),'English misses '+e);
    assert.ok(ar.includes(arx),'Arabic misses '+arx);
  }
});

test('no prices, no clock times, no money of any kind',()=>{
  const all=items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en;
  assert.doesNotMatch(all,/EGP|\bLE\b|£|\$|\bcost|\bprice|entrance fee|ticket|\d\d:\d\d|\b\d+ ?(?:am|pm)\b|\bdirham|\bdinar|\bpounds\b|\bmillion\b(?! years)|\+20-/i);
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
  const p=places.find(x=>x.id==='hurghada-museum');
  assert.ok(p);
  assert.equal(p!.description.en,a.see.en);
  assert.equal(p!.description.ar,a.see.ar);
});
