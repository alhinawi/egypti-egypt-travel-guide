import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';import atlasRaw from'../src/lib/atlas-places.json';import profiles from'../src/lib/encyclopedia/governorate-profiles.json';
const a=(articles as any)['abydos-egypt'];
const atlas:any[]=atlasRaw as any;
const allText=(s:any)=>[s.en,s.ar].join(' ');
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('Abydos history layers run from the first dynasty to the 2021 brewery',()=>{
  assert.equal(a.history.items.length,5);
  const t=itemTexts('history');
  for(const s of['Narmer','Umm el-Qa','Merneith','Shunet','Khasekhemwy','Seti I','1818','Osireion','Ramesses II'])assert.ok(t.includes(s),'history items miss '+s);
  const lead=a.history.en;
  for(const s of['3000','Naqada III','Khentiamentiu','Wah-Sut','Senebkay','February 2021'])assert.ok(lead.includes(s),'history lead miss '+s);
  assert.ok(a.history.ar.length>600,'Arabic history lead is thin');
});

test('the tomb and enclosure measurements that only one publisher carried are gone',()=>{
  const all=[...a.history.items,...a.see.items].map((i:any)=>i.text.en).join(' ');
  for(const n of['118','3 by 6','137','76 metres','9 metres'])assert.ok(!all.includes(n),'single-publisher measurement still present: '+n);
  assert.match(all,/ringed by the burials of her servants/);
  assert.match(all,/brick-lined pits/);
});

test('every Abydos history and see item carries a publisher outside Wikipedia',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      const fams=new Set(i.source_urls.map((u:string)=>new URL(u).hostname.replace(/^www\./,'')));
      const outside=[...fams].filter(f=>!/wikipedia\.org$/.test(f as string));
      assert.ok(outside.length>0||typeof i.singleSource==='string',k+' item on Wikipedia alone: '+i.text.en.slice(0,40));
    }
  }
});

test('every Abydos history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      assert.ok(i.text.en&&i.text.ar&&i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
});

test('the disputed readings name who holds them instead of saying sources disagree',()=>{
  const notes=[...a.history.items,...a.see.items].map((i:any)=>i.note).filter(Boolean);
  assert.ok(notes.length>=3,'expected at least three notes, got '+notes.length);
  const joined=notes.map((n:any)=>allText(n)).join(' ');
  assert.doesNotMatch(joined,/sources disagree|المصادر بتختلف|المصادر مختلفة/i);
  assert.ok(joined.includes('Christopher Ehret'),'the retainer-sacrifice origin note should name Ehret');
  assert.ok(joined.includes('pyramidology'),'the helicopter note should name the circles that read it that way');
  assert.ok(joined.includes('Hyksos'),'the king-list note should say what was cut from the list');
  for(const n of notes)assert.ok(n.en&&n.ar,'note is not bilingual');
});

test('Abydos see layer says where the site sits relative to the town people live in',()=>{
  const s=a.see.en;
  assert.match(s,/village/);
  assert.match(s,/Umm el-Qa/);
  assert.match(s,/buried under/);
  const ar=a.see.ar;
  assert.match(ar,/القرية/);
});

test('no hours, prices or ticket claims are stated as current',()=>{
  const joined=[a.history.en,a.see.en,itemTexts('history'),itemTexts('see')].join(' ');
  assert.doesNotMatch(joined,/EGP|ticket price|opening hours|entrance fee/i);
  assert.match(joined,/check it again before you travel/);
  const ar=[a.history.ar,a.see.ar,arAll('history'),arAll('see')].join(' ');
  assert.doesNotMatch(ar,/جنيه|تذكرة/);
});

test('Abydos Arabic copy is clean of hyphen ranges and Latin fragments',()=>{
  const all=[arAll('history'),arAll('see')].join(' ');
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/[A-Za-z]{2,}/);
  assert.doesNotMatch(all,/\d+\s*[-–]\s*\d+/);
});

test('the atlas and the Sohag profile carry the Abydos lead in both languages',()=>{
  const p=atlas.find((x:any)=>x.id==='abydos-egypt');
  assert.ok(p,'abydos-egypt missing from the atlas');
  for(const lang of['en','ar']as const){
    assert.ok(p.description[lang].length>=90);
    assert.ok(a.see[lang].includes(p.description[lang]),'atlas blurb not drawn from the see lead');
  }
  const kp=(profiles as any).sohag.key_places.find((x:any)=>x.place_id==='abydos-egypt');
  assert.ok(kp,'abydos-egypt missing from the Sohag profile');
  for(const lang of['en','ar']as const){
    assert.equal(kp.summary[lang],p.description[lang],'profile summary drifted from the atlas blurb');
  }
});

test('Abydos reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-28');
  assert.equal(a.numberAudit,'2026-12-28');
  assert.equal(a.sources_verified,true);
});
