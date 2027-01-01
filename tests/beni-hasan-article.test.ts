import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';import atlasRaw from'../src/lib/atlas-places.json';import profiles from'../src/lib/encyclopedia/governorate-profiles.json';
const a=(articles as any)['beni-hasan'];
const atlas:any[]=atlasRaw as any;
const allText=(s:any)=>[s.en,s.ar].join(' ');
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('Beni Hasan history layers cover the Oryx nome, the tombs and the recorders',()=>{
  assert.equal(a.history.items.length,5);
  const t=itemTexts('history');
  for(const s of['Oryx nome','Aamu','Abisharie','heqa-khasut','220','122','Garstang','888','Newberry','Howard Carter','Khnumhotep I'])assert.ok(t.includes(s),'history items miss '+s);
  const lead=a.history.en;
  for(const s of['39 rock-cut tombs','Hebenu','Menat Khufu','Sixth Dynasty','Hatshepsut','Pakhet','Speos Artemidos'])assert.ok(lead.includes(s),'history lead miss '+s);
  assert.ok(a.history.ar.length>800,'Arabic history lead is thin');
});

test('every Beni Hasan history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      assert.ok(i.text.en&&i.text.ar&&i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
});

test('the disputed and dated claims at Beni Hasan name who holds them',()=>{
  const notes=[...a.history.items,...a.see.items].map((i:any)=>i.note).filter(Boolean);
  assert.ok(notes.length>=3,'expected at least three notes, got '+notes.length);
  const joined=notes.map((n:any)=>allText(n)).join(' ');
  assert.doesNotMatch(joined,/sources disagree|المصادر بتختلف|المصادر مختلفة/i);
  assert.ok(joined.includes('Connor'),'the nomarch decline note should name the caution it cites');
  assert.ok(joined.includes('fifteen')&&joined.includes('thirty-seven'),'the Aamu note should give both counts');
  assert.ok(joined.includes('Khnumhotep I'),'the condition note should name the tomb');
  for(const n of notes)assert.ok(n.en&&n.ar,'note is not bilingual');
});

test('Beni Hasan see layer says where the tombs sit relative to the village',()=>{
  assert.match(a.see.en,/village at the foot/);
  assert.match(a.see.en,/halfway up the limestone/);
  assert.match(a.see.ar,/القرية عند سفح المنحدر/);
});

test('access is given as a dated position, not a promise',()=>{
  const joined=[itemTexts('history'),itemTexts('see')].join(' ');
  assert.match(joined,/check the position on the day/);
  assert.doesNotMatch(joined,/EGP|ticket price|opening hours|entrance fee/i);
  const ar=arAll('history')+arAll('see');
  assert.doesNotMatch(ar,/جنيه|تذكرة/);
  assert.match(ar,/اتأكد من الموقف في نفس اليوم/);
});

test('Beni Hasan Arabic copy is clean of Latin, hyphen ranges and tatweel',()=>{
  const all=[arAll('history'),arAll('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/ـ/,'tatweel belongs to the separate tatweel pass');
});

test('the atlas and the Minya profile carry the Beni Hasan lead and keep their sources',()=>{
  const p=atlas.find((x:any)=>x.id==='beni-hasan');
  assert.ok(p);
  for(const lang of['en','ar']as const){
    assert.ok(p.description[lang].length>=90);
    assert.ok(a.see[lang].includes(p.description[lang]),'atlas blurb not drawn from the see lead');
  }
  const kp=(profiles as any).minya.key_places.find((x:any)=>x.place_id==='beni-hasan');
  assert.ok(kp);
  for(const lang of['en','ar']as const)assert.equal(kp.summary[lang],p.description[lang]);
  assert.ok(Array.isArray(kp.summary.sources)&&kp.summary.sources.length>=1,'profile summary lost its sources');
});

test('Beni Hasan reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-28');
  assert.equal(a.numberAudit,'2027-01-01');
});

test('Beni Hasan carries no terrace length in either language',()=>{
  const it=a.see.items[0];
  assert.doesNotMatch(it.text.en,/quarter of a mile/i,'the one-publisher distance is gone in English');
  assert.doesNotMatch(it.text.ar,/ربع ميل/,'the one-publisher distance is gone in Arabic');
  assert.match(it.text.en,/along a natural terrace/);
});
