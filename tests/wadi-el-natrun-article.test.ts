import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';import atlasRaw from'../src/lib/atlas-places.json';import profiles from'../src/lib/encyclopedia/governorate-profiles.json';
const a=(articles as any)['wadi-el-natrun'];
const atlas:any[]=atlasRaw as any;
const allText=(s:any)=>[s.en,s.ar].join(' ');
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar+' '+a[k].items.map((i:any)=>(i.note?.ar)||'').join(' ');

test('Wadi El Natrun history carries the salt, the monks and the desert road',()=>{
  assert.equal(a.history.items.length,5);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['scetis','natron','twelve','23 metres','2 metres','shihēt','plio','ramesses iii','1170','glass','54 kilometre','macarius','407','434','700','1935','saint-exupéry'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>700,'Arabic history lead is thin');
});

test('every Wadi El Natrun history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      assert.ok(i.text.en&&i.text.ar&&i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
});

test('the contested claims at Wadi El Natrun name what they are',()=>{
  const notes=[...a.history.items,...a.see.items].map((i:any)=>i.note).filter(Boolean);
  assert.ok(notes.length>=2,'expected at least two notes, got '+notes.length);
  const joined=notes.map((n:any)=>allText(n)).join(' ');
  assert.doesNotMatch(joined,/sources disagree|المصادر بتختلف|المصادر مختلفة/i);
  assert.ok(joined.includes('500 square kilometres')&&joined.includes('688 square kilometres'),'the two areas should both be given');
  assert.ok(joined.includes('likely location'),'the crash site should be marked as an identification');
  for(const n of notes)assert.ok(n.en&&n.ar,'note is not bilingual');
});

test('Wadi El Natrun tells the reader the monasteries are lived in and rule-bound',()=>{
  const see=itemTexts('see');
  assert.match(see,/The monasteries are homes, not ruins/);
  assert.match(see,/Each sets its own rules/);
  assert.match(see,/Ask the monastery or the diocese before you go/);
  assert.match(arAll('see'),/الأديرة بيوت ناس مش أطلال/);
});

test('Wadi El Natrun states no prices or opening hours and sends the reader to the monastery',()=>{
  const joined=itemTexts('see')+' '+a.see.en;
  assert.match(joined,/check before you set out/);
  assert.doesNotMatch(joined,/EGP|ticket price|opening hours|entrance fee/i);
  assert.doesNotMatch(arAll('see')+arAll('history'),/جنيه/);
});

test('Wadi El Natrun Arabic copy is clean of Latin, hyphen ranges, tatweel and foreign letters',()=>{
  const all=[arAll('history'),arAll('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/ـ/,'tatweel belongs to the separate tatweel pass');
  assert.doesNotMatch(all,/[\u06a9\u06cc\u06af]/,'use Arabic letters, not Persian forms');
});

test('the atlas and the Beheira profile carry the Wadi El Natrun lead and keep their sources',()=>{
  const p=atlas.find((x:any)=>x.id==='wadi-el-natrun');
  assert.ok(p);
  for(const lang of['en','ar']as const){
    assert.ok(p.description[lang].length>=90);
    assert.ok(a.see[lang].includes(p.description[lang]),'atlas blurb not drawn from the see lead');
  }
  const kp=(profiles as any).beheira.key_places.find((x:any)=>x.place_id==='wadi-el-natrun');
  assert.ok(kp);
  for(const lang of['en','ar']as const)assert.equal(kp.summary[lang],p.description[lang]);
  assert.ok(Array.isArray(kp.summary.sources)&&kp.summary.sources.length>=1,'profile summary lost its sources');
});

test('Wadi El Natrun reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-10');
});
