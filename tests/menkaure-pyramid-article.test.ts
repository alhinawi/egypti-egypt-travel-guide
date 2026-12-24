import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['menkaure-pyramid'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arItems=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Menkaure history runs from the size to the lost sarcophagus',()=>{
  assert.equal(a.history.items.length,8);
  const t=(items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en).toLowerCase();
  for(const s of['menkaure','2500 bc','netjeri menkaure','65 metres','125 cubits','102.2 by 104.6','108.5 metres','235,183','51 degrees 20 minutes 25 seconds','aswan','sixteen courses','seven remaining','muhammad ali','alexandria','1196','al-aziz uthman','eight months','stepped structure','shepseskaf','mudbrick','4.2 metres','howard vyse','1837','eleven niches','portcullis','chevron','canopic','basalt','beatrice','1838','1212 and 846 bc','british museum','prisse'])assert.ok(t.includes(s),'history misses '+s);
});

test('the base measurement is carried three ways',()=>{
  const h=items('history');
  assert.match(h,/The measurements disagree between the page's own table and its text/);
  assert.match(h,/102.2, 104.6 and 108.5/);
});

test('the gash is read as a failed demolition and as a section',()=>{
  const h=items('history');
  assert.match(h,/The gash on the north face is a failed demolition/);
  assert.match(h,/the only easy section through a pyramid/);
});

test('the sarcophagus loss is stated plainly',()=>{
  const h=items('history');
  assert.match(h,/the Beatrice went down with all its cargo/);
  assert.match(h,/1212 and 846 BC/);
});

test('the visit is framed around the casing, the gash and the queens pyramids',()=>{
  const s=items('see');
  assert.match(s,/Start at the base, where the granite casing still stands/);
  assert.match(s,/check the current position/);
  assert.match(a.see.en,/quieter than its two neighbours/);
});

test('every history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    assert.equal(a[k].items.length,k==='history'?8:6);
    for(const i of a[k].items){
      assert.ok(i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=2);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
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
  assert.doesNotMatch(all,/[٠-٩]/);
  assert.doesNotMatch(all,/؟/);
});

test('the hero blurb matches the see lead in the catalogue',()=>{
  const p=places.find(x=>x.id==='menkaure-pyramid');
  assert.ok(p);
  assert.equal(p!.description.en,a.see.en);
  assert.equal(p!.description.ar,a.see.ar);
});

test('reviewedAt records this pass',()=>{assert.equal(a.reviewedAt,'2026-12-24');});

test('every count in the English copy reads as a number in the Arabic copy',()=>{
  const en=(items('history')+' '+items('see')).toLowerCase();
  const ar=arItems('history')+' '+arItems('see');
  const pairs:[string,string][]=[
    ['eleven niches','11 تجويف'],
    ['three granite slabs','3 بلاطات'],
    ['nine pairs','9 أزواج'],
    ['six storerooms','6 مخازن'],
    ['sixteen courses','16 مدماك'],
    ['eight months','8 شهور'],
    ['three queens','3 أهرامات'],
    ['seven to eight courses','7 أو 8 مداميك'],
  ];
  for(const [e,a] of pairs){
    assert.ok(en.includes(e),'English misses '+e);
    assert.ok(ar.includes(a),'Arabic misses '+a);
  }
  assert.doesNotMatch(ar,/حداشر|تمانينة شهور|تلات بلاطات|تسع أزواج|ست مخازن/);
});
