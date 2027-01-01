import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';import atlasRaw from'../src/lib/atlas-places.json';import profiles from'../src/lib/encyclopedia/governorate-profiles.json';
const a=(articles as any)['dakhla-oasis'];
const atlas:any[]=atlasRaw as any;
const allText=(s:any)=>[s.en,s.ar].join(' ');
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar+' '+a[k].items.map((i:any)=>(i.note?.ar)||'').join(' ');

test('Dakhla history runs from the Sheikh Muftah culture to the 2026 excavation',()=>{
  assert.equal(a.history.items.length,5);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['nubian aquifer','sheikh muftah','ayn asil','hieratic','deir el-hagar','nero','seth','al-qasr','ayyubids','amheida','edmonstone','rohlfs','winlock','fakhry','dakhleh oasis project','2017','2026','byzantine'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>450,'Arabic history lead is thin');
});

test('the Dakhla lead carries no years, so the items own the timeline',()=>{
  assert.doesNotMatch(a.history.en,/\b1[6-9]\d\d\b|\b20\d\d\b/,'lead restates a date the items should carry');
  assert.doesNotMatch(a.history.ar,/\b1[6-9]\d\d\b|\b20\d\d\b/);
});

test('every Dakhla history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      assert.ok(i.text.en&&i.text.ar&&i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
});

test('the conflicting dates at al-Qasr are both stated and neither is chosen',()=>{
  const notes=[...a.history.items,...a.see.items].map((i:any)=>i.note).filter(Boolean);
  assert.ok(notes.length>=1,'expected at least one note');
  const joined=notes.map((n:any)=>allText(n)).join(' ');
  assert.doesNotMatch(joined,/sources disagree|المصادر بتختلف|المصادر مختلفة/i);
  assert.match(joined,/twelfth century/);
  assert.match(joined,/924/);
  assert.match(joined,/does not choose/,'the note must leave the question open');
  for(const n of notes)assert.ok(n.en&&n.ar,'note is not bilingual');
});

test('Dakhla treats the village as lived-in and the digs as not visitor sites',()=>{
  const see=itemTexts('see');
  assert.match(see,/a doorway is somebody's front door/);
  assert.match(see,/working archaeological sites, not visitor sites/);
  assert.match(see,/car and a driver are not optional/);
  assert.doesNotMatch(see,/EGP|ticket price|opening hours|entrance fee|per person/i);
  assert.match(arAll('see'),/أي بوابة هي باب بيت حد/);
});

test('Dakhla Arabic copy is clean of Latin, hyphen ranges, tatweel and foreign letters',()=>{
  const all=[arAll('history'),arAll('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/ـ/,'tatweel belongs to the separate tatweel pass');
  assert.doesNotMatch(all,/[\u06a9\u06cc\u06af]/,'use Arabic letters, not Persian forms');
});

test('the atlas and the New Valley profile carry the see lead and keep their sources',()=>{
  const p=atlas.find((x:any)=>x.id==='dakhla-oasis');
  assert.ok(p);
  for(const lang of['en','ar']as const){
    assert.ok(p.description[lang].length>=90);
    assert.ok(a.see[lang].includes(p.description[lang]),'atlas blurb not drawn from the see lead');
  }
  const kp=(profiles as any)['new-valley'].key_places.find((x:any)=>x.place_id==='dakhla-oasis');
  assert.ok(kp);
  for(const lang of['en','ar']as const)assert.equal(kp.summary[lang],p.description[lang]);
  assert.ok(Array.isArray(kp.summary.sources)&&kp.summary.sources.length>=1,'profile summary lost its sources');
});

test('Dakhla reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-28');
  assert.equal(a.numberAudit,'2027-01-01');
});

test('Dakhla carries no Deir el-Hagar distance in either language',()=>{
  const joined=itemTexts('history')+' '+itemTexts('see')+' '+arAll('history')+' '+arAll('see');
  assert.doesNotMatch(joined,/ten kilometres/i,'the disputed distance is gone in English');
  assert.doesNotMatch(joined,/عشرة كيلومتر/,'the disputed distance is gone in Arabic');
  assert.match(a.history.items[2].text.en,/western edge/);
  assert.match(a.see.items[1].text.en,/western edge/);
});
