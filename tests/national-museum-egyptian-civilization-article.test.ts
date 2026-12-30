import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['national-museum-egyptian-civilization'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arItems=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the museum history runs from the UNESCO campaign to the mummies hall',()=>{
  assert.equal(a.history.items.length,8);
  const t=(items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en).toLowerCase();
  for(const s of['1982','unesco','1999','2000','2005','2002','el-ghazali kaseba','arata isozaki','45 percent','55 percent','9 halls','2017','3 april 2021','22 royal mummies','pharaohs','400 television','20 royal mummies','valley of the kings','check the current position'])assert.ok(t.includes(s),'history misses '+s);
});

test('the parade figure and the hall figure are both carried, with the gap left open',()=>{
  const h=items('history');
  assert.match(h,/22 royal mummies, 18 kings and four queens/);
  assert.match(h,/20 royal mummies, 18 kings and two queens/);
  assert.match(h,/does not reconcile the two figures/);
});

test('the opening is dated once and the partial opening is not confused with it',()=>{
  const h=items('history');
  assert.match(h,/partially opened in 2017/);
  assert.match(h,/officially inaugurated on 3 April 2021/);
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
  const en=(items('history')+' '+items('see')+' '+a.see.en).toLowerCase();
  const ar=arItems('history')+' '+arItems('see');
  const pairs:[string,string][]=[
    ['1982','1982'],
    ['1999','1999'],
    ['2000','2000'],
    ['2005','2005'],
    ['2002','2002'],
    ['45 percent','45 في المية'],
    ['55 percent','55 في المية'],
    ['9 halls','9 قاعات'],
    ['2017','2017'],
    ['3 april 2021','3 أبريل 2021'],
    ['22 royal mummies','22 مومياء ملكية'],
    ['18 kings','18 ملك'],
    ['400 television','400 قناة'],
    ['17th to the 20th dynasty','الأسرة السابعة عشرة للأسرة العشرين'],
    ['33.5 feddans','33.5 فدان'],
    ['14.07 hectares','14.07 هكتار'],
    ['130,000 square metres','130,000 متر مربع'],
    ['600 artefacts','600 قطعة'],
    ['2022','2022'],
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
  assert.doesNotMatch(all,/[٠-٩]/);
  assert.doesNotMatch(all,/؟/);
});

test('the hero blurb matches the see lead in the catalogue',()=>{
  const p=places.find(x=>x.id==='national-museum-egyptian-civilization');
  assert.ok(p);
  assert.equal(p!.description.en,a.see.en);
  assert.equal(p!.description.ar,a.see.ar);
});
