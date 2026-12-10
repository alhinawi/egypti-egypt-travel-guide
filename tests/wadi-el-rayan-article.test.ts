import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';import atlasRaw from'../src/lib/atlas-places.json';import profiles from'../src/lib/encyclopedia/governorate-profiles.json';
const a=(articles as any)['wadi-el-rayan'];
const atlas:any[]=atlasRaw as any;
const allText=(s:any)=>[s.en,s.ar].join(' ');
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar+' '+a[k].items.map((i:any)=>(i.note?.ar)||'').join(' ');

test('Wadi El Rayan history runs from the dry basin to the Ramsar listing',()=>{
  assert.equal(a.history.items.length,5);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['wadi el rayan','1,759','113','1973','1978','1989','1992','ramsar','qarun','pilih','477','tutcetus','2.5 metres','41 million'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>700,'Arabic history lead is thin');
});

test('every Wadi El Rayan history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      assert.ok(i.text.en&&i.text.ar&&i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
});

test('the contested claims at Wadi El Rayan name who holds them',()=>{
  const notes=[...a.history.items,...a.see.items].map((i:any)=>i.note).filter(Boolean);
  assert.ok(notes.length>=4,'expected at least four notes, got '+notes.length);
  const joined=notes.map((n:any)=>allText(n)).join(' ');
  assert.doesNotMatch(joined,/sources disagree|المصادر بتختلف|المصادر مختلفة/i);
  assert.ok(joined.includes('Heuser')&&joined.includes('Timm'),'the Coptic identification should name its authors');
  assert.ok(joined.includes('7 kilometres')&&joined.includes('5.9 kilometres'),'the canal lengths should be given as the sources give them');
  assert.ok(joined.includes('only waterfalls in Egypt')&&joined.includes('largest in Egypt'),'the falls claims should be attributed');
  for(const n of notes)assert.ok(n.en&&n.ar,'note is not bilingual');
});

test('Wadi El Rayan says the water is drainage and the falls sit between two made lakes',()=>{
  const see=itemTexts('see');
  assert.match(see,/not spring water/);
  assert.match(see,/upper lake sits higher than the lower one/);
  assert.match(a.history.en,/it is not is a natural oasis/);
  assert.match(arAll('see'),/مية صرف/);
  assert.match(a.history.ar,/مش واحة/);
});

test('Wadi El Rayan states no prices or opening hours and sends the reader to the park',()=>{
  const joined=itemTexts('see')+' '+a.see.en;
  assert.match(joined,/check the current position/);
  assert.doesNotMatch(joined,/EGP|ticket price|opening hours|entrance fee/i);
  assert.doesNotMatch(arAll('see')+arAll('history'),/جنيه|\d+ جنيه/);
});

test('Wadi El Rayan Arabic copy is clean of Latin, hyphen ranges, tatweel and foreign letters',()=>{
  const all=[arAll('history'),arAll('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/ـ/,'tatweel belongs to the separate tatweel pass');
  assert.doesNotMatch(all,/[\u06a9\u06cc\u06af]/,'use Arabic letters, not Persian forms');
});

test('the atlas and the Fayoum profile carry the Wadi El Rayan lead and keep their sources',()=>{
  const p=atlas.find((x:any)=>x.id==='wadi-el-rayan');
  assert.ok(p);
  for(const lang of['en','ar']as const){
    assert.ok(p.description[lang].length>=90);
    assert.ok(a.see[lang].includes(p.description[lang]),'atlas blurb not drawn from the see lead');
  }
  const kp=(profiles as any).fayoum.key_places.find((x:any)=>x.place_id==='wadi-el-rayan');
  assert.ok(kp);
  for(const lang of['en','ar']as const)assert.equal(kp.summary[lang],p.description[lang]);
  assert.ok(Array.isArray(kp.summary.sources)&&kp.summary.sources.length>=1,'profile summary lost its sources');
});

test('Wadi El Rayan reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-10');
});
