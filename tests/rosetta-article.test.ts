import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';import atlasRaw from'../src/lib/atlas-places.json';import profiles from'../src/lib/encyclopedia/governorate-profiles.json';
const a=(articles as any)['rosetta'];
const atlas:any[]=atlasRaw as any;
const allText=(s:any)=>[s.en,s.ar].join(' ');
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('Rosetta history layers run from Bolbitine to the Mahmoudiyah canal',()=>{
  assert.equal(a.history.items.length,5);
  const t=itemTexts('history')+' '+a.history.en;
  for(const s of['Rashid','Bolbitine','Herodotus','al-Mutawakkil','Baybars','Qaitbay','1479','Bouchard','Fort Julien','196 BC','British Museum','1822','Mahmoudiyah','ti-Rashit','about 60 kilometres'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>900,'Arabic history lead is thin');
});

test('every Rosetta history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      assert.ok(i.text.en&&i.text.ar&&i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
});

test('the disputed and inferred claims at Rosetta name who holds them',()=>{
  const notes=[...a.history.items,...a.see.items].map((i:any)=>i.note).filter(Boolean);
  assert.ok(notes.length>=3,'expected at least three notes, got '+notes.length);
  const joined=notes.map((n:any)=>allText(n)).join(' ');
  assert.doesNotMatch(joined,/sources disagree|المصادر بتختلف|المصادر مختلفة/i);
  assert.ok(joined.includes('Peust')&&joined.includes('Engsheden'),'the name-origin note should name both scholars');
  assert.ok(joined.includes('inference'),'the chariot note should say it is an inference');
  assert.ok(joined.includes('British Museum'),'the stone note should say where the object is');
  for(const n of notes)assert.ok(n.en&&n.ar,'note is not bilingual');
});

test('Rosetta does not imply the stone is in the town',()=>{
  const joined=[a.history.en,itemTexts('history'),itemTexts('see'),a.see.en].join(' ');
  assert.match(joined,/British Museum since 1802/);
  assert.match(joined,/anything you are shown here is a copy/);
  assert.doesNotMatch(joined,/the stone is on display in Rosetta|حجر رشيد معروض في رشيد/);
});

test('no hours, prices or ticket claims are stated as current',()=>{
  const joined=[a.history.en,a.see.en,itemTexts('history'),itemTexts('see')].join(' ');
  assert.doesNotMatch(joined,/EGP|ticket price|opening hours|entrance fee/i);
  assert.match(joined,/ask at the town rather than trusting a page/);
  const ar=arAll('history')+arAll('see');
  assert.doesNotMatch(ar,/جنيه|تذكرة/);
  assert.match(ar,/اسأل في البلد/);
});

test('Rosetta Arabic copy is clean of Latin, hyphen ranges and tatweel',()=>{
  const all=[arAll('history'),arAll('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/ـ/,'tatweel belongs to the separate tatweel pass');
});

test('the atlas and the Beheira profile carry the Rosetta lead and keep their sources',()=>{
  const p=atlas.find((x:any)=>x.id==='rosetta');
  assert.ok(p);
  for(const lang of['en','ar']as const){
    assert.ok(p.description[lang].length>=90);
    assert.ok(a.see[lang].includes(p.description[lang]),'atlas blurb not drawn from the see lead');
  }
  const kp=(profiles as any).beheira.key_places.find((x:any)=>x.place_id==='rosetta');
  assert.ok(kp);
  for(const lang of['en','ar']as const)assert.equal(kp.summary[lang],p.description[lang]);
  assert.ok(Array.isArray(kp.summary.sources)&&kp.summary.sources.length>=1,'profile summary lost its sources');
});

test('Rosetta reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-09');
});

test('the figures the second publisher did not carry are gone',()=>{const all=[a.history.en,a.see.en,...a.history.items.map((i:any)=>i.text.en),...a.see.items.map((i:any)=>i.text.en)].join(' ');for(const bad of['749','1262','1249','1820','1807','51,789','58,432','19 September'])assert.ok(!all.includes(bad),'an unsourced figure came back: '+bad);const ar=[a.history.ar,a.see.ar,...a.history.items.map((i:any)=>i.text.ar),...a.see.items.map((i:any)=>i.text.ar)].join(' ');for(const bad of['749','1262','1249','1820','1807','51789','58432'])assert.ok(!ar.includes(bad),'an unsourced figure came back in Arabic: '+bad)});
test('the years that stayed are the ones two publishers carry',()=>{const all=[a.history.en,a.see.en,...a.history.items.map((i:any)=>i.text.en),...a.see.items.map((i:any)=>i.text.en)].join(' ');for(const good of['1479','1517','1799','196 BC','1801','1802','1822','about 60 kilometres'])assert.ok(all.includes(good),'missing '+good)});
