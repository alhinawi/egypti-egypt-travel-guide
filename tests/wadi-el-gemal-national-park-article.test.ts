import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';import{places}from'../src/lib/data';import profiles from'../src/lib/encyclopedia/governorate-profiles.json';
const a=(articles as any)['wadi-el-gemal-national-park'];
const place=(places as any[]).find((p:any)=>p.id==='wadi-el-gemal-national-park');
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arItems=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ');

test('Wadi El Gemal keeps a sourced history of the park and the Sikait mines',()=>{
  assert.ok(a.history,'the park keeps its history section');
  const t=(items('history')+' '+a.history.en).toLowerCase();
  for(const s of['2003','7,450','rock art','ptolemaic','sikait','emerald','third century bc','pliny','1817','cailliaud','serapis'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>200,'Arabic history lead is thin');
});

test('the see section is rebuilt from the park and the tourism guide, not one line',()=>{
  assert.ok(a.see.en.length>250);
  assert.ok(a.see.ar.length>250);
  assert.ok(a.see.items.length>=5);
  const t=items('see').toLowerCase();
  for(const s of['mangrove','coral','dugong','green turtle','islands','aoudad','gebena','camping','licensed operator'])assert.ok(t.includes(s),'see copy misses '+s);
});

test('every Wadi El Gemal history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      assert.ok(i.text.en&&i.text.ar&&i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
});

test('Wadi El Gemal sends the reader to check permits and states no prices or hours',()=>{
  const joined=items('see')+' '+a.see.en;
  assert.match(joined,/check the current position/);
  assert.doesNotMatch(joined,/EGP|ticket price|opening hours|entrance fee|\bcost\b|\bprice\b|\bmillion\b/i);
  assert.doesNotMatch(arItems('see')+arItems('history'),/جنيه/);
});

test('Wadi El Gemal Arabic copy is clean of Latin, digits in Arabic-Indic form and tatweel',()=>{
  const all=[a.history.ar,arItems('history'),a.see.ar,arItems('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/[٠-٩۰-۹]/);
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/ـ/,'tatweel belongs to the separate tatweel pass');
});

test('the atlas blurb and the Red Sea profile summary stay in step with the see lead',()=>{
  assert.ok(place);
  for(const lang of['en','ar']as const){
    assert.ok(place.description[lang].length>=90);
    assert.ok(a.see[lang].includes(place.description[lang]),'atlas blurb not drawn from the see lead');
  }
  const kp=(profiles as any)['red-sea'].key_places.find((x:any)=>x.place_id==='wadi-el-gemal-national-park');
  assert.ok(kp);
  for(const lang of['en','ar']as const)assert.equal(kp.summary[lang],place.description[lang]);
});

test('Wadi El Gemal reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-26');
});

test('Wadi El Gemal drops the figures that only one publisher carried',()=>{
  const all=[...a.history.items,...a.see.items].map((i:any)=>i.text.en+' '+i.text.ar).join(' ');
  assert.doesNotMatch(all,/4,770|4770|2,100|2100/,'the land and marine split rests on one publisher');
  assert.doesNotMatch(all,/450 species|1,200 species|450 نوع|1200 نوع/,'the species counts rest on one publisher');
  assert.doesNotMatch(all,/24 kilometres|24 كيلومتر/,'the coast distance rests on one publisher');
  const h=a.history.items[0].numberSources||{};
  assert.ok(h['7,450'],'the area is still declared');
  assert.ok((h['7,450'].urls||[]).some((u:string)=>u.includes('sis.gov.eg')),'the state information service carries the area');
});
