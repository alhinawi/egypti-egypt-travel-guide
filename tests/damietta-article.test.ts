import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';import atlasRaw from'../src/lib/atlas-places.json';import profiles from'../src/lib/encyclopedia/governorate-profiles.json';
const a=(articles as any)['damietta'];
const atlas:any[]=atlasRaw as any;
const allText=(s:any)=>[s.en,s.ar].join(' ');
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar+' '+a[k].items.map((i:any)=>(i.note?.ar)||'').join(' ');

test('Damietta history runs from the name to the working modern town',()=>{
  assert.equal(a.history.items.length,5);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['tamiati','maqrizi','brugsch','byzantine','amr ibn al-as','qalandariyya','abbasid','veil of st anne','amalric','fifth crusade','francis of assisi','louis ix','1250','baybars','ibn battuta','genoa','498 ships','mahmudiyya','suez canal','silk','furniture','cholera'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>450,'Arabic history lead is thin');
});

test('the Damietta lead carries no years, so the items own the timeline',()=>{
  assert.doesNotMatch(a.history.en,/\b1[6-9]\d\d\b|\b20\d\d\b/,'lead restates a date the items should carry');
  assert.doesNotMatch(a.history.ar,/\b1[6-9]\d\d\b|\b20\d\d\b/);
  assert.doesNotMatch(a.see.en,/\b1[6-9]\d\d\b|\b20\d\d\b/);
  assert.doesNotMatch(a.see.ar,/\b1[6-9]\d\d\b|\b20\d\d\b/);
});

test('the lead does not retell the crusade timeline the items carry',()=>{
  assert.doesNotMatch(a.history.en,/Fifth Crusade|Seventh Crusade|Louis IX|1219/,'lead repeats the crusade items');
  assert.doesNotMatch(a.history.ar,/لويس التاسع|الحملة الخامسة|الحملة السابعة/);
});

test('every Damietta history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      assert.ok(i.text.en&&i.text.ar&&i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
});

test('the distance to the sea is reported as the page has it, both figures and no verdict',()=>{
  const notes=[...a.history.items,...a.see.items].map((i:any)=>i.note).filter(Boolean);
  assert.ok(notes.length>=1,'expected at least one note');
  const joined=notes.map((n:any)=>allText(n)).join(' ');
  assert.doesNotMatch(joined,/sources disagree|المصادر بتختلف|المصادر مختلفة/i);
  assert.match(joined,/15 kilometres/);
  assert.match(joined,/12 kilometres/);
  assert.match(joined,/does not match itself/,'the note must say the page contradicts itself');
  assert.match(joined,/15 كيلومتر/);
  assert.match(joined,/12 كيلومتر/);
  for(const n of notes)assert.ok(n.en&&n.ar,'note is not bilingual');
});

test('Damietta sends the reader to a market quarter and working workshops, not a monument',()=>{
  const see=itemTexts('see');
  assert.match(a.see.en,/market and mosque quarter rather than a museum/);
  assert.match(see,/Souk al-Hesba/);
  assert.match(see,/John Tristan/);
  assert.match(see,/half-finished wardrobes on the pavement/);
  assert.match(see,/agree the wood, the dimensions, the finish and the delivery in writing/);
  assert.doesNotMatch(see,/EGP|ticket price|opening hours|entrance fee|per person/i);
  assert.match(arAll('see'),/حي سوق وجوامع مش متحف/);
});

test('Damietta Arabic copy is clean of Latin, hyphen ranges, tatweel and foreign letters',()=>{
  const all=[arAll('history'),arAll('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/ـ/,'tatweel belongs to the separate tatweel pass');
  assert.doesNotMatch(all,/[\u06a9\u06cc\u06af]/,'use Arabic letters, not Persian forms');
});

test('the atlas and the Damietta profile carry the see lead and keep their sources',()=>{
  const p=atlas.find((x:any)=>x.id==='damietta');
  assert.ok(p);
  for(const lang of['en','ar']as const){
    assert.ok(p.description[lang].length>=90);
    assert.ok(a.see[lang].includes(p.description[lang]),'atlas blurb not drawn from the see lead');
  }
  const kp=(profiles as any).damietta.key_places.find((x:any)=>x.place_id==='damietta');
  assert.ok(kp);
  for(const lang of['en','ar']as const)assert.equal(kp.summary[lang],p.description[lang]);
  assert.ok(Array.isArray(kp.summary.sources)&&kp.summary.sources.length>=1,'profile summary lost its sources');
});

test('Damietta reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-12');
});
