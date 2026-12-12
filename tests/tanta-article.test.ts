import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';import atlasRaw from'../src/lib/atlas-places.json';import profiles from'../src/lib/encyclopedia/governorate-profiles.json';
const a=(articles as any)['tanta'];
const atlas:any[]=atlasRaw as any;
const allText=(s:any)=>[s.en,s.ar].join(' ');
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar+' '+a[k].items.map((i:any)=>(i.note?.ar)||'').join(' ');

test('Tanta history runs from the names to the modern provincial capital',()=>{
  assert.equal(a.history.items.length,5);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['tanitad','ibn hawqal','yaqut','ahmose ii','tantathna','al-mustansir','mahalla','saladin','ahmad al-badawi','badawiyya','ali bey al-kabir','caravanserais','al-azhar','1798','le fevre','evliya celebi','1836','cotton','alliance israelite','1919','1935','2011'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>450,'Arabic history lead is thin');
});

test('the Tanta leads carry no years, so the items own the timeline',()=>{
  assert.doesNotMatch(a.history.en,/\b1[6-9]\d\d\b|\b20\d\d\b/,'lead restates a date the items should carry');
  assert.doesNotMatch(a.history.ar,/\b1[6-9]\d\d\b|\b20\d\d\b/);
  assert.doesNotMatch(a.see.en,/\b1[6-9]\d\d\b|\b20\d\d\b/);
  assert.doesNotMatch(a.see.ar,/\b1[6-9]\d\d\b|\b20\d\d\b/);
});

test('the lead does not retell the Badawi story the items carry',()=>{
  assert.doesNotMatch(a.history.en,/Ahmad al-Badawi|Ali Bey|mawlid/,'lead repeats what the items own');
  assert.doesNotMatch(a.history.ar,/البدوي|علي بك|المولد/);
});

test('every Tanta history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      assert.ok(i.text.en&&i.text.ar&&i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
});

test('the page contradictions are reported with both figures and no verdict',()=>{
  const notes=[...a.history.items,...a.see.items].map((i:any)=>i.note).filter(Boolean);
  assert.equal(notes.length,2,'expected the population and the rainfall notes');
  const joined=notes.map((n:any)=>allText(n)).join(' ');
  assert.doesNotMatch(joined,/sources disagree|المصادر بتختلف|المصادر مختلفة/i);
  for(const s of['530,000','604,653','seventh','ninth','4.39','53.2'])assert.ok(joined.includes(s),'note misses '+s);
  assert.match(joined,/do(es)? not agree|not the same quantity/);
  for(const n of notes)assert.ok(n.en&&n.ar,'note is not bilingual');
  assert.doesNotMatch(itemTexts('see'),/53\.2/,'the rainfall table figure belongs in the note, not the item text');
});

test('Tanta sends the reader to a working shrine and says the ancient town is buried',()=>{
  const see=itemTexts('see');
  assert.match(see,/the tells are under the streets, and there is nothing to walk to/);
  assert.match(see,/It is a working shrine, not a museum/);
  assert.match(see,/between one and three million/);
  assert.match(see,/Hab El Aziz|Hab El-Aziz/);
  assert.doesNotMatch(see,/EGP|ticket price|opening hours|entrance fee|per person/i);
  assert.match(arAll('see'),/مقام شغال مش متحف/);
});

test('Tanta Arabic copy is clean of Latin, hyphen ranges, tatweel and foreign letters',()=>{
  const all=[arAll('history'),arAll('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/ـ/,'tatweel belongs to the separate tatweel pass');
  assert.doesNotMatch(all,/[\u06a9\u06cc\u06af]/,'use Arabic letters, not Persian forms');
});

test('the atlas and the Tanta profile carry the see lead and keep their sources',()=>{
  const p=atlas.find((x:any)=>x.id==='tanta');
  assert.ok(p);
  for(const lang of['en','ar']as const){
    assert.ok(p.description[lang].length>=90);
    assert.ok(a.see[lang].includes(p.description[lang]),'atlas blurb not drawn from the see lead');
  }
  const kp=(profiles as any).gharbia.key_places.find((x:any)=>x.place_id==='tanta');
  assert.ok(kp);
  for(const lang of['en','ar']as const)assert.equal(kp.summary[lang],p.description[lang]);
  assert.ok(Array.isArray(kp.summary.sources)&&kp.summary.sources.length>=1,'profile summary lost its sources');
});

test('Tanta reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-12');
});
