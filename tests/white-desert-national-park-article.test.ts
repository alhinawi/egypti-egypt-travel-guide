import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';import atlasRaw from'../src/lib/atlas-places.json';import profiles from'../src/lib/encyclopedia/governorate-profiles.json';
const a=(articles as any)['white-desert-national-park'];
const atlas:any[]=atlasRaw as any;
const allText=(s:any)=>[s.en,s.ar].join(' ');
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar+' '+a[k].items.map((i:any)=>(i.note?.ar)||'').join(' ');

test('the White Desert history explains the chalk, the wind and the rules',()=>{
  assert.equal(a.history.items.length,5);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['khoman','campanian','maastrichtian','calcite','2002','1220','3,133.5 square kilometres','353 metres','32 metres','3,133.5 square kilometres','wadi henn','slender-horned','red fox','12','fossils'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>700,'Arabic history lead is thin');
});

test('every White Desert history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      assert.ok(i.text.en&&i.text.ar&&i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
});

test('the contested claims at the White Desert name what they measure',()=>{
  const notes=[...a.history.items,...a.see.items].map((i:any)=>i.note).filter(Boolean);
  assert.ok(notes.length>=2,'expected at least two notes, got '+notes.length);
  const joined=notes.map((n:any)=>allText(n)).join(' ');
  assert.doesNotMatch(joined,/sources disagree|المصادر بتختلف|المصادر مختلفة/i);
  assert.ok(joined.includes('980'),'the depression area should be separated from the park area');
  assert.ok(joined.includes('2007'),'the climate normals should be dated');
  for(const n of notes)assert.ok(n.en&&n.ar,'note is not bilingual');
});

test('the White Desert says the visit is guided and permitted, not free-form',()=>{
  const see=itemTexts('see');
  assert.match(see,/not a place you drive into on your own/);
  assert.match(see,/licensing and permits/);
  assert.match(see,/confirm the current arrangement/);
  assert.match(arAll('see'),/مكان تدخله بعربيتك لوحدك/);
});

test('the White Desert tells the reader not to feed the foxes or write on the rock',()=>{
  const see=itemTexts('see');
  assert.match(see,/feeding them is the one thing to get right/);
  assert.match(see,/do not write on the rock/);
  assert.match(see,/keep the vehicle on the track/);
  assert.doesNotMatch(see,/EGP|ticket price|opening hours|entrance fee/i);
});

test('White Desert Arabic copy is clean of Latin, hyphen ranges, tatweel and foreign letters',()=>{
  const all=[arAll('history'),arAll('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/ـ/,'tatweel belongs to the separate tatweel pass');
  assert.doesNotMatch(all,/[\u06a9\u06cc\u06af]/,'use Arabic letters, not Persian forms');
});

test('the atlas and the New Valley profile carry the White Desert lead and keep their sources',()=>{
  const p=atlas.find((x:any)=>x.id==='white-desert-national-park');
  assert.ok(p);
  for(const lang of['en','ar']as const){
    assert.ok(p.description[lang].length>=90);
    assert.ok(a.see[lang].includes(p.description[lang]),'atlas blurb not drawn from the see lead');
  }
  const kp=(profiles as any)['new-valley'].key_places.find((x:any)=>x.place_id==='white-desert-national-park');
  assert.ok(kp);
  for(const lang of['en','ar']as const)assert.equal(kp.summary[lang],p.description[lang]);
  assert.ok(Array.isArray(kp.summary.sources)&&kp.summary.sources.length>=1,'profile summary lost its sources');
});

test('the White Desert reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-28');
  assert.equal(a.numberAudit,'2026-12-28');
});
