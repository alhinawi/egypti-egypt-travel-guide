import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['abdeen-palace'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arItems=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Abdeen history runs from the land to the museums',()=>{
  assert.equal(a.history.items.length,7);
  const t=(items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en).toLowerCase();
  for(const s of['abdeen bey','1863','1874','1872','citadel','feddan','1879','9 september 1881','orabi','4 february 1942','el-nahhas','1952','1891','1926 and 1930','ferrucci','1928','17 october 1998','january 2005','ottoman firman','salamlik','haremlik','selim i','napoleon','emile galle','queen farida','1963','paris gate','check the current position'])assert.ok(t.includes(s),'history misses '+s);
});

test('the size of the plot is carried three ways without a verdict',()=>{
  const h=items('history');
  assert.match(h,/roughly 25 feddans/);
  assert.match(h,/24 for the same deed/);
  assert.match(h,/44/);
  assert.match(h,/nobody settles it|have not settled/);
});

test('the seat-of-government dates stay as each page gives them',()=>{
  const h=items('history');
  assert.match(h,/residence from 1874/);
  assert.match(h,/start it in 1872/);
});

test('the museums are listed as the three pages list them',()=>{
  const s=items('see');
  assert.match(s,/Silver Museum, the Arms Museum, the Royal Family Museum and the Presidential Gifts Museum/);
  assert.match(s,/a hunting museum opened in 1963 and a peace museum/);
});

test('every history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    assert.equal(a[k].items.length,k==='history'?7:7);
    for(const i of a[k].items){
      assert.ok(i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=2);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
      const en=i.source_urls.some((u:string)=>u.includes('/en/')||u.includes('en.wikipedia'));
      const ar=i.source_urls.some((u:string)=>u.includes('/ar/')||u.includes('ar.wikipedia'));
      assert.ok(en&&ar,k+' item is missing an English or an Arabic source');
    }
  }
});

test('every count in the English copy reads as a number in the Arabic copy',()=>{
  const en=(items('history')+' '+items('see')).toLowerCase();
  const ar=arItems('history')+' '+arItems('see');
  const pairs:[string,string][]=[
    ['roughly 25 feddans','حوالي 25 فدان'],
    ['24 for the same deed','24 فدان لنفس الحجة'],
    ['44','44'],
    ['10 years','10 سنين'],
    ['17 october 1998','17 أكتوبر سنة 1998'],
    ['january 2005','يناير سنة 2005'],
    ['between 1926 and 1930','بين 1926 و1930'],
    ['55,000','55,000'],
    ['9 september 1881','9 سبتمبر سنة 1881'],
  ];
  for(const [e,arx] of pairs){
    assert.ok(en.includes(e),'English misses '+e);
    assert.ok(ar.includes(arx),'Arabic misses '+arx);
  }
  for(const n of ['1863','1874','1872','1879','1942','1952','1891','1928','1963']){
    assert.ok(en.includes(n),'English misses '+n);
    assert.ok(ar.includes(n),'Arabic misses '+n);
  }
});

test('no prices, no clock times, no money of any kind',()=>{
  const all=items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en;
  assert.doesNotMatch(all,/EGP|\bLE\b|£|\$|entrance fee|ticket price|\d\d:\d\d|\b\d+ ?(?:am|pm)\b|dirham|dinar|pounds|dirhems|talents/i);
});

test('the Arabic copy is clean of Latin, tatweel, lam-digit, Arabic-Indic digits and question marks',()=>{
  const all=arItems('history')+' '+arItems('see');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/[\u0400-\u04FF]/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/ل\d/);
  assert.doesNotMatch(all,/لـ/);
  assert.doesNotMatch(all,/[٠-٩]/);
  assert.doesNotMatch(all,/؟/);
});

test('the hero blurb matches the see lead in the catalogue',()=>{
  const p=places.find(x=>x.id==='abdeen-palace');
  assert.ok(p);
  assert.equal(p!.description.en,a.see.en);
  assert.equal(p!.description.ar,a.see.ar);
});

test('reviewedAt records this pass',()=>{assert.equal(a.reviewedAt,'2026-12-24');});
