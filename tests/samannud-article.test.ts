import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';import atlasRaw from'../src/lib/atlas-places.json';import profiles from'../src/lib/encyclopedia/governorate-profiles.json';
const a=(articles as any)['samannud'];
const atlas:any[]=atlasRaw as any;
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar+' '+a[k].items.map((i:any)=>(i.note?.ar)||'').join(' ');

test('Samannud history runs from the name to the Coptic grammarians',()=>{
  assert.equal(a.history.items.length,6);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['tjebnetjer','djemnouti','sebennyte','thirtieth dynasty','nectanebo ii','onuris-shu','mehyet','manetho','aegyptiaca','walters','325','anub','thirteenth century','patriarchs'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>350,'Arabic history lead is thin');
});

test('the Samannud leads carry no years, so the items own the timeline',()=>{
  for(const s of[a.history.en,a.history.ar,a.see.en,a.see.ar])assert.doesNotMatch(s,/\b1[0-9]\d\d\b|\b20\d\d\b/);
});

test('the lead does not retell the item facts',()=>{
  assert.doesNotMatch(a.history.en,/Sebennytos|Manetho|Nectanebo|Onuris|Djemnouti|Walters|Anub|Tjebnetjer/);
});

test('every Samannud history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      assert.ok(i.text.en&&i.text.ar&&i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
});

test('Samannud says the temple is in museums and the ancient city is under the town',()=>{
  const see=itemTexts('see');
  assert.match(see,/no fenced site/);
  assert.match(see,/Do not come expecting columns/);
  assert.match(see,/underneath it/);
  assert.match(see,/Check the current position/);
  assert.doesNotMatch(see,/EGP|ticket price|opening hours|entrance fee|per person/i);
  assert.match(arAll('see'),/مفيش موقع مسوّر/);
});

test('the temple copy sends the reader to the museums that hold the blocks',()=>{
  const h=itemTexts('history')+' '+itemTexts('see');
  assert.match(h,/Walters/);
  assert.match(h,/Baltimore/);
  assert.match(h,/palmiform capitals/);
  assert.match(h,/rehoused by the antiquities service/);
});

test('the Coptic history keeps its own people and dates',()=>{
  const h=itemTexts('history');
  assert.match(h,/Melitian bishop/);
  assert.match(h,/church of Anub/);
  assert.match(h,/first Coptic grammar/);
  assert.match(h,/founder of Coptic philology/);
  assert.match(h,/John the third, Cosmas the second and John the fifth/);
});

test('Samannud Arabic copy is clean of Latin, hyphen ranges, tatweel and foreign letters',()=>{
  const all=[arAll('history'),arAll('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/[\u06a9\u06cc\u06af]/);
  assert.doesNotMatch(all,/[٠-٩]/);
});

test('the atlas and the Gharbia profile carry the Samannud see lead and keep their sources',()=>{
  const p=atlas.find((x:any)=>x.id==='samannud');
  assert.ok(p);
  for(const lang of['en','ar']as const){
    assert.ok(p.description[lang].length>=90);
    assert.ok(a.see[lang].includes(p.description[lang]));
  }
  const kp=(profiles as any).gharbia.key_places.find((x:any)=>x.place_id==='samannud');
  assert.ok(kp);
  for(const lang of['en','ar']as const)assert.equal(kp.summary[lang],p.description[lang]);
  assert.ok(kp.summary.sources.length>=1);
});

test('Samannud reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-13');
});

test('the figures that lost their second publisher are gone',()=>{const all=[a.history.en,a.see.en,...a.history.items.map((i:any)=>i.text.en),...a.see.items.map((i:any)=>i.text.en)].join(' ').toLowerCase();for(const bad of['1235','1257','eight kilometres'])assert.ok(!all.includes(bad),'an unsourced figure came back: '+bad);const ar=[a.history.ar,a.see.ar,...a.history.items.map((i:any)=>i.text.ar),...a.see.items.map((i:any)=>i.text.ar)].join(' ');assert.ok(!ar.includes('1235')&&!ar.includes('تمانية كيلومتر'),'an unsourced figure came back in Arabic')});
test('the 325 bishop stands on two scholarly publishers',()=>{const ns=a.history.items[4].numberSources['325'];assert.ok(ns.urls.some((u:string)=>/claremont/.test(u))&&ns.urls.some((u:string)=>/uni-koeln/.test(u)),'the 325 bishop needs the Coptic Encyclopedia and Worp')});
