import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';import atlasRaw from'../src/lib/atlas-places.json';import profiles from'../src/lib/encyclopedia/governorate-profiles.json';
const a=(articles as any)['buto'];
const atlas:any[]=atlasRaw as any;
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar+' '+a[k].items.map((i:any)=>(i.note?.ar)||'').join(' ');

test('Buto history runs from the names to the modern excavation',()=>{
  assert.equal(a.history.items.length,7);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['djebaut','per-wadjet','pe and dep','tell el-fara','petrie','kom a','kom c','buto-ma','uruk','hartung','labyrinth','thutmose iii','ramesses ii','saite','satrap stela','kafrelsheikh','nilometer'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>350,'Arabic history lead is thin');
});

test('the Buto leads carry no years, so the items own the timeline',()=>{
  for(const s of[a.history.en,a.history.ar,a.see.en,a.see.ar])assert.doesNotMatch(s,/\b1[6-9]\d\d\b|\b20\d\d\b/);
});

test('the lead does not retell the item facts',()=>{
  assert.doesNotMatch(a.history.en,/Per-Wadjet|Wadjet|Buto-Maadi|Petrie|Hartung|Tell el-Fara'in|Naqada|Kom A/);
});

test('every Buto history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      assert.ok(i.text.en&&i.text.ar&&i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
});

test('Buto says it is a field site with walls and no reconstruction',()=>{
  const see=itemTexts('see');
  assert.match(see,/no reconstructed temple/);
  assert.match(see,/wall, mound and potsherd/);
  assert.match(see,/no shade/);
  assert.match(see,/[Cc]heck the current position/);
  assert.doesNotMatch(see,/EGP|ticket price|opening hours|entrance fee|per person/i);
  assert.match(arAll('see'),/مفيش ضل/);
});

test('the two accounts of what Buto was are both printed, with no verdict',()=>{
  const see=itemTexts('see');
  assert.match(see,/first capital/);
  assert.match(see,/archaic capital of Lower Egypt/);
  assert.match(see,/not something this guide will settle/);
  assert.doesNotMatch(see,/sources disagree|the sources disagree|historians disagree/i);
});

test('the mound and the goddess copy keeps its own detail',()=>{
  const h=itemTexts('history')+' '+itemTexts('see');
  assert.match(h,/twenty metres above the fields/);
  assert.match(h,/wattle and daub/);
  assert.match(h,/Two Ladies/);
  assert.match(h,/lioness-headed goddess/);
  assert.match(h,/300 by 200 metres/);
});

test('Buto Arabic copy is clean of Latin, hyphen ranges, tatweel and foreign letters',()=>{
  const all=[arAll('history'),arAll('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/[\u06a9\u06cc\u06af]/);
  assert.doesNotMatch(all,/[٠-٩]/);
});

test('the atlas and the Kafr el-Sheikh profile carry the Buto see lead and keep their sources',()=>{
  const p=atlas.find((x:any)=>x.id==='buto');
  assert.ok(p);
  for(const lang of['en','ar']as const){
    assert.ok(p.description[lang].length>=90);
    assert.ok(a.see[lang].includes(p.description[lang]));
  }
  const kp=(profiles as any)['kafr-el-sheikh'].key_places.find((x:any)=>x.place_id==='buto');
  assert.ok(kp);
  for(const lang of['en','ar']as const)assert.equal(kp.summary[lang],p.description[lang]);
  assert.ok(kp.summary.sources.length>=1);
});

test('Buto reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-13');
});
