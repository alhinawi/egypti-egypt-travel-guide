import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';import atlasRaw from'../src/lib/atlas-places.json';import profiles from'../src/lib/encyclopedia/governorate-profiles.json';
const a=(articles as any)['siwa-oasis'];
const atlas:any[]=atlasRaw as any;
const allText=(s:any)=>[s.en,s.ar].join(' ');
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('Siwa history layers run from the oracle to the 1980s road',()=>{
  assert.equal(a.history.items.length,5);
  const t=itemTexts('history')+' '+a.history.en;
  for(const s of['Field of Trees','Ammonium','Cyrene','Herodotus','Alexander','Aghurmi','kershif','1926','Muhammad Ali','1838','Sanusiyya','Long Range Desert Group','Afrika Korps','1980s','19 metres below sea level','25,000','ten tribes'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>1000,'Arabic history lead is thin');
});

test('every Siwa history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      assert.ok(i.text.en&&i.text.ar&&i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
});

test('the disputed claims at Siwa name who holds them',()=>{
  const notes=[...a.history.items,...a.see.items].map((i:any)=>i.note).filter(Boolean);
  assert.ok(notes.length>=3,'expected at least three notes, got '+notes.length);
  const joined=notes.map((n:any)=>allText(n)).join(' ');
  assert.doesNotMatch(joined,/sources disagree|المصادر بتختلف|المصادر مختلفة/i);
  assert.ok(joined.includes('Champollion')&&joined.includes('Basset')&&joined.includes('Ilahiane'),'the name note should name all three readings');
  assert.ok(joined.includes('court historians'),'the Alexander note should attribute the claim');
  assert.ok(joined.includes('tourism'),'the festival note should correct the name');
  for(const n of notes)assert.ok(n.en&&n.ar,'note is not bilingual');
});

test('Siwa see layer puts the oasis in the landscape and warns about the ruin',()=>{
  assert.match(a.see.en,/19 metres below sea level/);
  assert.match(a.see.en,/Berber-speaking/);
  assert.match(a.see.en,/not on the way to anything/);
  assert.match(a.see.ar,/بربري/);
  const joined=a.see.items.map((i:any)=>i.text.en+' '+((i.note&&i.note.en)||'')).join(' ');
  assert.match(joined,/do not climb on the walls/);
});

test('no hours, prices or ticket claims are stated as current',()=>{
  const joined=[a.history.en,a.see.en,itemTexts('history'),itemTexts('see')].join(' ');
  assert.doesNotMatch(joined,/EGP|ticket price|opening hours|entrance fee/i);
  const ar=arAll('history')+arAll('see');
  assert.doesNotMatch(ar,/جنيه|تذكرة/);
});

test('Siwa Arabic copy is clean of Latin, hyphen ranges and tatweel',()=>{
  const all=[arAll('history'),arAll('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/ـ/,'tatweel belongs to the separate tatweel pass');
});

test('the atlas and the Matrouh profile carry the Siwa lead and keep their sources',()=>{
  const p=atlas.find((x:any)=>x.id==='siwa-oasis');
  assert.ok(p);
  for(const lang of['en','ar']as const){
    assert.ok(p.description[lang].length>=90);
    assert.ok(a.see[lang].includes(p.description[lang]),'atlas blurb not drawn from the see lead');
  }
  const kp=(profiles as any).matrouh.key_places.find((x:any)=>x.place_id==='siwa-oasis');
  assert.ok(kp);
  for(const lang of['en','ar']as const)assert.equal(kp.summary[lang],p.description[lang]);
  assert.ok(Array.isArray(kp.summary.sources)&&kp.summary.sources.length>=1,'profile summary lost its sources');
});

test('Siwa reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-10');
});
