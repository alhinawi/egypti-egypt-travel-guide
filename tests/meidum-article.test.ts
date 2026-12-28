import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';import atlasRaw from'../src/lib/atlas-places.json';import profiles from'../src/lib/encyclopedia/governorate-profiles.json';
const a=(articles as any)['meidum'];
const atlas:any[]=atlasRaw as any;
const allText=(s:any)=>[s.en,s.ar].join(' ');
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar+' '+a[k].items.map((i:any)=>(i.note?.ar)||'').join(' ');

test('Meidum history covers the three phases, the failure and the open question',()=>{
  assert.equal(a.history.items.length,5);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['meidum','72 kilometres','65 metres','144 metres','51 degrees','borchardt','sneferu','dahshur','mendelssohn','monnier','maqrizi','petrie','mortuary temple','valley temple','mastabas'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>400,'Arabic history lead is thin');
});

test('every Meidum history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      assert.ok(i.text.en&&i.text.ar&&i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
});

test('Meidum leaves the collapse date open and names who holds each reading',()=>{
  const notes=[...a.history.items,...a.see.items].map((i:any)=>i.note).filter(Boolean);
  assert.ok(notes.length>=1,'expected at least one note');
  const joined=notes.map((n:any)=>allText(n)).join(' ');
  assert.doesNotMatch(joined,/sources disagree|المصادر بتختلف|المصادر مختلفة/i);
  assert.ok(joined.includes('Mendelssohn')&&joined.includes('Monnier'),'both readings should be named');
  assert.ok(joined.includes('unsettled'),'the note should say the date is unsettled');
  for(const n of notes)assert.ok(n.en&&n.ar,'note is not bilingual');
});

test('Meidum tells the reader the shape is a ruin and not to climb it',()=>{
  const see=itemTexts('see');
  assert.match(see,/Do not climb it/);
  assert.match(see,/the three steps are the inner core/);
  assert.match(a.history.en,/the shape is a ruin, not a design/);
  assert.match(arAll('see'),/ما تتسلقوش/);
});

test('Meidum sends the reader to ask about the interior instead of promising it',()=>{
  const see=itemTexts('see');
  assert.match(see,/the authorities' call and it changes/);
  assert.match(see,/Do not go inside a tomb chapel without permission/);
  assert.doesNotMatch(see,/EGP|ticket price|opening hours|entrance fee/i);
});

test('Meidum Arabic copy is clean of Latin, hyphen ranges, tatweel and foreign letters',()=>{
  const all=[arAll('history'),arAll('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/ـ/,'tatweel belongs to the separate tatweel pass');
  assert.doesNotMatch(all,/[\u06a9\u06cc\u06af]/,'use Arabic letters, not Persian forms');
});

test('the atlas and the Beni Suef profile carry the Meidum lead and keep their sources',()=>{
  const p=atlas.find((x:any)=>x.id==='meidum');
  assert.ok(p);
  for(const lang of['en','ar']as const){
    assert.ok(p.description[lang].length>=90);
    assert.ok(a.see[lang].includes(p.description[lang]),'atlas blurb not drawn from the see lead');
  }
  const kp=(profiles as any)['beni-suef'].key_places.find((x:any)=>x.place_id==='meidum');
  assert.ok(kp);
  for(const lang of['en','ar']as const)assert.equal(kp.summary[lang],p.description[lang]);
  assert.ok(Array.isArray(kp.summary.sources)&&kp.summary.sources.length>=1,'profile summary lost its sources');
});

test('Meidum reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-28');
  assert.equal(a.numberAudit,'2026-12-28');
});
