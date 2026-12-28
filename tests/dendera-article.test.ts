import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';import atlasRaw from'../src/lib/atlas-places.json';import profiles from'../src/lib/encyclopedia/governorate-profiles.json';
const a=(articles as any)['dendera-temple-complex'];
const atlas:any[]=atlasRaw as any;
const allText=(s:any)=>[s.en,s.ar].join(' ');
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('Dendera history layers run from the sixth nome to the restoration',()=>{
  assert.equal(a.history.items.length,5);
  const t=itemTexts('history');
  for(const s of['Iunet','Tentyra','54 BCE','Tiberius','Domitian','Trajan','twelve crypts','1820','Louvre','Harsomtus','lotus'])assert.ok(t.includes(s),'history items miss '+s);
  const lead=a.history.en;
  for(const s of['sixth nome','2250 BCE','Pepi I','Nectanebo II','Caesarion','March 2021'])assert.ok(lead.includes(s),'history lead miss '+s);
  assert.ok(a.history.ar.length>700,'Arabic history lead is thin');
});

test('every Dendera history and see item carries a publisher outside Wikipedia',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      const fams=new Set(i.source_urls.map((u:string)=>new URL(u).hostname.replace(/^www\./,'')));
      const outside=[...fams].filter(f=>!/wikipedia\.org$/.test(f as string));
      assert.ok(outside.length>0||typeof i.singleSource==='string',k+' item on Wikipedia alone: '+i.text.en.slice(0,40));
    }
  }
});

test('every Dendera history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      assert.ok(i.text.en&&i.text.ar&&i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
});

test('the disputed readings at Dendera name who holds them',()=>{
  const notes=[...a.history.items,...a.see.items].map((i:any)=>i.note).filter(Boolean);
  assert.ok(notes.length>=3,'expected at least three notes, got '+notes.length);
  const joined=notes.map((n:any)=>allText(n)).join(' ');
  assert.doesNotMatch(joined,/sources disagree|المصادر بتختلف|المصادر مختلفة/i);
  assert.ok(joined.includes('Mehemet Ali'),'the zodiac removal note should name who may have granted permission');
  assert.ok(joined.includes('pseudoarchaeological'),'the light-bulb reading should name who reads it that way');
  assert.ok(joined.includes('November 2025'),'the roof and crypt access note should carry its date');
  for(const n of notes)assert.ok(n.en&&n.ar,'note is not bilingual');
});

test('Dendera see layer says where the site sits relative to the town',()=>{
  assert.match(a.see.en,/2\.5 kilometres south-east of the town/);
  assert.match(a.see.en,/wall/);
  assert.match(a.see.ar,/جنوب شرق البلد/);
});

test('the copy does not present the Louvre ceiling or roof access as if they were still in place',()=>{
  const joined=[a.history.en,itemTexts('history'),itemTexts('see')].join(' ');
  assert.match(joined,/what hangs in the temple now is a copy|replaced with a copy/i);
  assert.match(joined,/Check on the day|check it on the day/i);
  assert.doesNotMatch(joined,/EGP|ticket price|opening hours|entrance fee/i);
  assert.doesNotMatch(arAll('history')+arAll('see'),/جنيه|تذكرة/);
});

test('Dendera Arabic copy is clean of hyphen ranges and Latin fragments',()=>{
  const all=[arAll('history'),arAll('see')].join(' ');
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/[A-Za-z]{2,}/);
  assert.doesNotMatch(all,/ـ/,'tatweel belongs to the separate tatweel pass');
});

test('the atlas and the Qena profile carry the Dendera lead in both languages',()=>{
  const p=atlas.find((x:any)=>x.id==='dendera-temple-complex');
  assert.ok(p);
  for(const lang of['en','ar']as const){
    assert.ok(p.description[lang].length>=90);
    assert.ok(a.see[lang].includes(p.description[lang]),'atlas blurb not drawn from the see lead');
  }
  const kp=(profiles as any).qena.key_places.find((x:any)=>x.place_id==='dendera-temple-complex');
  assert.ok(kp);
  for(const lang of['en','ar']as const)assert.equal(kp.summary[lang],p.description[lang]);
});

test('Dendera reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-28');
  assert.equal(a.numberAudit,'2026-12-28');
  assert.equal(a.sources_verified,true);
});
