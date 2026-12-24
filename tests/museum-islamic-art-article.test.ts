import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['museum-islamic-art'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arItems=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the museum history runs from the first gallery to the 2017 reopening',()=>{
  assert.equal(a.history.items.length,8);
  const t=(items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en).toLowerCase();
  for(const s of['1858','1869','1880','1881','111','1884','900','1887','1895','1,641','1899','1902','1903','4,500','25 halls','100,000','2003','august 2010','24 january 2014','january 2017','bab al-khalq','check the current position'])assert.ok(t.includes(s),'history misses '+s);
});

test('the display count and the stored total are both carried',()=>{
  const h=items('history');
  assert.match(h,/about 4,500 artefacts in 25 halls/);
  assert.match(h,/more than 100,000 objects/);
  assert.match(h,/two different numbers on the same page/);
});

test('the opening year is settled and the building year is not confused with it',()=>{
  const h=items('history');
  assert.match(h,/completed in 1902/);
  assert.match(h,/opening year is 1903/);
});

test('no money reaches the page, including the restoration cost',()=>{
  const all=items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en;
  assert.doesNotMatch(all,/EGP|\bLE\b|£|\$|\bcost|\bprice|entrance fee|ticket|\d\d:\d\d|\b\d+ ?(?:am|pm)\b|\bdirham|\bdinar|\bpounds\b|\btalents\b|million|\+20-/i);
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
    ['1858','1858'],
    ['1869','1869'],
    ['1880','1880'],
    ['1881','1881'],
    ['111','111'],
    ['1882','1882'],
    ['1884','1884'],
    ['900','900'],
    ['1887','1887'],
    ['1895','1895'],
    ['1,641','1,641'],
    ['1899','1899'],
    ['1902','1902'],
    ['1903','1903'],
    ['4,500','4,500'],
    ['25 halls','25 قاعة'],
    ['100,000','100,000'],
    ['2003','2003'],
    ['august 2010','أغسطس 2010'],
    ['24 january 2014','24 يناير 2014'],
    ['20 to 30 percent','20 و30 في المية'],
    ['4 months','4 شهور'],
    ['january 2017','يناير 2017'],
    ['14th and the 18th century','القرن 14 والقرن 18'],
    ['17th-century','القرن 17'],
  ];
  for(const [e,arx] of pairs){
    assert.ok(en.includes(e),'English misses '+e);
    assert.ok(ar.includes(arx),'Arabic misses '+arx);
  }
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
  const p=places.find(x=>x.id==='museum-islamic-art');
  assert.ok(p);
  assert.equal(p!.description.en,a.see.en);
  assert.equal(p!.description.ar,a.see.ar);
});
