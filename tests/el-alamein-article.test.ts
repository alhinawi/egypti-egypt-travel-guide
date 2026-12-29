import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';import atlasRaw from'../src/lib/atlas-places.json';import profiles from'../src/lib/encyclopedia/governorate-profiles.json';
const a=(articles as any)['el-alamein'];
const atlas:any[]=atlasRaw as any;
const allText=(s:any)=>[s.en,s.ar].join(' ');
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar+' '+a[k].items.map((i:any)=>(i.note?.ar)||'').join(' ');

test('El Alamein history runs from both battles to the coast it became',()=>{
  assert.equal(a.history.items.length,5);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['first battle','july 1942','rommel','23 october','4 november','tunisia','churchill','end of the beginning','tel el-eisa','ossuary','5,200','commonwealth war graves','marina','petroleum','sydney'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>450,'Arabic history lead is thin');
});

test('the El Alamein lead carries no years, so the items own the timeline',()=>{
  assert.doesNotMatch(a.history.en,/\b1[6-9]\d\d\b|\b20\d\d\b/,'lead restates a date the items should carry');
  assert.doesNotMatch(a.history.ar,/\b1[6-9]\d\d\b|\b20\d\d\b/);
});

test('every El Alamein history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      assert.ok(i.text.en&&i.text.ar&&i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
});

test('the cemeteries are described by what is on the ground, and the page says so',()=>{
  const notes=[...a.history.items,...a.see.items].map((i:any)=>i.note).filter(Boolean);
  assert.ok(notes.length>=1,'expected at least one note');
  const joined=notes.map((n:any)=>allText(n)).join(' ');
  assert.doesNotMatch(joined,/sources disagree|المصادر بتختلف|المصادر مختلفة/i);
  assert.match(joined,/no casualty totals/,'the note must say what the source does not give');
  assert.match(joined,/does not add totals from elsewhere/);
  for(const n of notes)assert.ok(n.en&&n.ar,'note is not bilingual');
});

test('El Alamein holds both the resort and the graves, and tells you to treat them right',()=>{
  const see=itemTexts('see');
  assert.match(see,/Treat it as a cemetery/);
  assert.match(see,/built by the losing side/);
  assert.match(see,/Check the current opening arrangements/);
  assert.match(see,/no single ticket office/);
  assert.doesNotMatch(see,/EGP|ticket price|opening hours|entrance fee|per person/i);
  assert.match(arAll('see'),/اتعامل معاها كمقبرة/);
});

test('El Alamein Arabic copy is clean of Latin, hyphen ranges, tatweel and foreign letters',()=>{
  const all=[arAll('history'),arAll('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/ـ/,'tatweel belongs to the separate tatweel pass');
  assert.doesNotMatch(all,/[\u06a9\u06cc\u06af]/,'use Arabic letters, not Persian forms');
});

test('the atlas and the Matrouh profile carry the see lead and keep their sources',()=>{
  const p=atlas.find((x:any)=>x.id==='el-alamein');
  assert.ok(p);
  for(const lang of['en','ar']as const){
    assert.ok(p.description[lang].length>=90);
    assert.ok(a.see[lang].includes(p.description[lang]),'atlas blurb not drawn from the see lead');
  }
  const kp=(profiles as any).matrouh.key_places.find((x:any)=>x.place_id==='el-alamein');
  assert.ok(kp);
  for(const lang of['en','ar']as const)assert.equal(kp.summary[lang],p.description[lang]);
  assert.ok(Array.isArray(kp.summary.sources)&&kp.summary.sources.length>=1,'profile summary lost its sources');
  assert.ok(kp.summary.sources.every((u:string)=>!u.includes('Siwa')),'the Siwa source on the Matrouh key place is stale');
});

test('El Alamein reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-28');
  assert.equal(a.numberAudit,'2026-12-28');
});

test('El Alamein keeps the same figures in both languages',()=>{
  const digits=(t:string)=>[...new Set(String(t).match(/\b\d[\d,.]*/g)||[])].map(x=>x.replace(/,/g,'')).sort();
  for(const k of['history','see'])for(const i of a[k].items){
    assert.deepEqual(digits(i.text.en),digits(i.text.ar),k+' item figures differ between languages');
  }
});
