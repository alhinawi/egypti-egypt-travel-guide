import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';import atlasRaw from'../src/lib/atlas-places.json';import profiles from'../src/lib/encyclopedia/governorate-profiles.json';
const a=(articles as any)['asyut'];
const atlas:any[]=atlasRaw as any;
const allText=(s:any)=>[s.en,s.ar].join(' ');
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar+' '+a[k].items.map((i:any)=>(i.note?.ar)||'').join(' ');

test('Asyut history runs from the nome capital to the modern city',()=>{
  assert.equal(a.history.items.length,5);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['zꜣwtj','lycopolis','al-ya','yaqut','anubis','wepwawet','khety','yuny','siese','diodorus','byzantine treasure','darb al-arba','1902','1947','pipeline'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>450,'Arabic history lead is thin');
});

test('the Asyut lead carries no years, so the items own the timeline',()=>{
  assert.doesNotMatch(a.history.en,/\b1[6-9]\d\d\b|\b20\d\d\b/,'lead restates a date the items should carry');
  assert.doesNotMatch(a.history.ar,/\b1[6-9]\d\d\b|\b20\d\d\b/);
});

test('every Asyut history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      assert.ok(i.text.en&&i.text.ar&&i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
});

test('the two population figures in the source are reported as a disagreement',()=>{
  const notes=[...a.history.items,...a.see.items].map((i:any)=>i.note).filter(Boolean);
  assert.ok(notes.length>=1,'expected at least one note');
  const joined=notes.map((n:any)=>allText(n)).join(' ');
  assert.doesNotMatch(joined,/sources disagree|المصادر بتختلف|المصادر مختلفة/i);
  assert.doesNotMatch(joined,/\d{2,3},\d{3}/,'the note should not restate the disputed figures');
  assert.match(joined,/do not agree/,'the note must say the figures do not agree');
  for(const n of notes)assert.ok(n.en&&n.ar,'note is not bilingual');
  assert.doesNotMatch(a.history.en,/half its people Christian/,'the lead must not state the Coptic share as a number');
  assert.doesNotMatch(a.history.ar,/نص سكانها مسيحيين/,'the Arabic lead must not state the Coptic share as a number');
});

test('Asyut sends the reader to a guardian and a real town, not a monument quarter',()=>{
  const see=itemTexts('see');
  assert.match(see,/a guardian rather than a ticket office/);
  assert.match(a.see.en,/there is not one/);
  assert.match(see,/silver appliqué-work shawls/);
  assert.match(see,/among the widest in the country/);
  assert.doesNotMatch(see,/EGP|ticket price|opening hours|entrance fee|per person/i);
  assert.match(arAll('see'),/غفير مش شباك تذاكر/);
});

test('Asyut Arabic copy is clean of Latin, hyphen ranges, tatweel and foreign letters',()=>{
  const all=[arAll('history'),arAll('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/ـ/,'tatweel belongs to the separate tatweel pass');
  assert.doesNotMatch(all,/[\u06a9\u06cc\u06af]/,'use Arabic letters, not Persian forms');
});

test('the atlas and the Asyut profile carry the see lead and keep their sources',()=>{
  const p=atlas.find((x:any)=>x.id==='asyut');
  assert.ok(p);
  for(const lang of['en','ar']as const){
    assert.ok(p.description[lang].length>=90);
    assert.ok(a.see[lang].includes(p.description[lang]),'atlas blurb not drawn from the see lead');
  }
  const kp=(profiles as any).asyut.key_places.find((x:any)=>x.place_id==='asyut');
  assert.ok(kp);
  for(const lang of['en','ar']as const)assert.equal(kp.summary[lang],p.description[lang]);
  assert.ok(Array.isArray(kp.summary.sources)&&kp.summary.sources.length>=1,'profile summary lost its sources');
});

test('Asyut reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-28');assert.equal(a.numberAudit,'2026-12-28');
});

test('the Arabic carries every number the English carries, item by item',()=>{
  const nums=(t:string)=>new Set((t.match(/\d[\d,.]*/g)||[]).map(x=>x.replace(/[.,]$/,'')));
  for(const k of['history','see']){
    assert.deepEqual([...nums(a[k].en)].sort(),[...nums(a[k].ar)].sort(),k+' lead numbers differ between languages');
    for(const i of a[k].items){
      assert.deepEqual([...nums(i.text.en)].sort(),[...nums(i.text.ar)].sort(),k+' item numbers differ between languages: '+i.text.en.slice(0,60));
      if(i.note)assert.deepEqual([...nums(i.note.en)].sort(),[...nums(i.note.ar)].sort(),k+' note numbers differ between languages');
    }
  }
});
