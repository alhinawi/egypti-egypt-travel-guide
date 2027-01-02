import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['great-sphinx'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arItems=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Sphinx history runs from the carving to the repairs',()=>{
  assert.equal(a.history.items.length,8);
  const t=(items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en).toLowerCase();
  for(const s of['giza plateau','mokattam formation','73 metres','20 metres','hor-em-akhet','harmachis','thutmose iv','dream stele','khufu','khafre','djedefre','selim hassan','stadelmann','dobrev','strudwick','colin reader','maspero','borchardt','amenemhat iii','norden','napoleon','al-maqrizi','sa\'im al-dahr','concrete collar','baraize','nero','septimius severus','hermes trismegistus','perring','mariette'])assert.ok(t.includes(s),'history misses '+s);
});

test('the attribution is carried as an open question',()=>{
  const h=items('history');
  assert.match(h,/The attribution to Khafre is the tradition, and the pages are honest that it is circumstantial/);
  assert.match(h,/no consensus has been reached/);
  assert.match(h,/not one contemporary inscription connecting the Sphinx to him/);
  assert.match(h,/This page does not choose between them/);
});

test('the nose is documented and the Napoleon story is refuted',()=>{
  const h=items('history');
  assert.match(h,/blaming Napoleon.s cannon is false/);
  assert.match(h,/already show the nose missing/);
  assert.match(h,/a metre wide/);
});

test('the Dream Stele is described with its damaged evidence',()=>{
  const h=items('history');
  assert.match(h,/completing a damaged cartouche reading Khaf by inserting the sign for ra/);
  assert.match(h,/the lines referring to Khaf had flaked off and were destroyed/);
});

test('the visit is framed around geology, views and access',()=>{
  const s=items('see');
  assert.match(s,/Read the geology first/);
  assert.match(a.see.en,/Close approach is not assumed/);
  assert.match(s,/check the current position/);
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
  assert.doesNotMatch(all,/EGP|\bLE\b|£|\$|entrance fee|ticket price|\d\d:\d\d|\b\d+ ?(?:am|pm)\b|dirham|dinar|pounds|dirhems/i);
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
  const p=places.find(x=>x.id==='great-sphinx');
  assert.ok(p);
  assert.equal(p!.description.en,a.see.en);
  assert.equal(p!.description.ar,a.see.ar);
});


test('figures with a single publisher are gone from the reader text',()=>{
  const all=items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en;
  for(const f of['19 metres','1737','1378','1384','1365','1400 BC','1925','1926','1931','1978','1886','1949','2004','2600','1565','1837','1853','166 AD','27 feet','12 metres','twelve metres'])assert.ok(!all.includes(f),'reader text still carries the single-publisher figure '+f);
});

test('the dimensions and the date are declared with two publishers',()=>{
  assert.deepEqual(a.history.items[0].numberSources['73 metres'].urls.length,2);
  assert.deepEqual(a.history.items[0].numberSources['20 metres'].urls.length,2);
  assert.deepEqual(a.history.items[2].numberSources['2500 BC'].urls.length,3);
  assert.match(items('history'),/Britannica and the ministry page both put the carving in Khafre's reign, around 2500 BC/);
});

test('every figure in the reader text is declared in its item numberSources',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      const ns=i.numberSources||{};
      for(const m of (i.text.en.match(/\b\d[\d,.]*(?:\s?(?:m|metres|meters|BC))?\b/g)||[])){
        assert.ok(Object.keys(ns).some((key:string)=>key.replace(/,/g,'').includes(m.replace(/,/g,''))),`${k} item carries "${m}" with no numberSources entry`);
      }
    }
  }
});

test('reviewedAt records the editorial pass and does not move for the number audit',()=>{assert.equal(a.reviewedAt,'2026-12-23');});
