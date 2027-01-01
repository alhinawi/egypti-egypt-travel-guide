import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';import atlasRaw from'../src/lib/atlas-places.json';import profiles from'../src/lib/encyclopedia/governorate-profiles.json';
const a=(articles as any)['wadi-al-hitan'];
const atlas:any[]=atlasRaw as any;
const allText=(s:any)=>[s.en,s.ar].join(' ');
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('Wadi al-Hitan history layers run from the 1902 find to the World Heritage listing',()=>{
  assert.equal(a.history.items.length,5);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['wadi el rayan','unesco','2005','birket qarun','basilosaurus','dorudon','1902','four-wheel','a thousand','pelican','belgian','2007','150 kilometres','eighty years'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>700,'Arabic history lead is thin');
});

test('every Wadi al-Hitan history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      assert.ok(i.text.en&&i.text.ar&&i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
});

test('the disputed claims at Wadi al-Hitan name who holds them',()=>{
  const notes=[...a.history.items,...a.see.items].map((i:any)=>i.note).filter(Boolean);
  assert.ok(notes.length>=3,'expected at least three notes, got '+notes.length);
  const joined=notes.map((n:any)=>allText(n)).join(' ');
  assert.doesNotMatch(joined,/sources disagree|المصادر بتختلف|المصادر مختلفة/i);
  assert.ok(joined.includes('Gee'),'the burrow reinterpretation should name its authors');
  assert.ok(joined.includes('Belgian')&&joined.includes('Egyptian government'),'the 2007 incident should name both sides');
  assert.ok(joined.includes('guided tours'),'the visitor note should say what the copy does instead of a figure');
  for(const n of notes)assert.ok(n.en&&n.ar,'note is not bilingual');
});

test('the landscape and wildlife stay in the see layer, not repeated in the history lead',()=>{
  const see=itemTexts('see');
  assert.match(see,/Garet Gohannam/);
  assert.match(see,/fennec/i);
  assert.doesNotMatch(a.history.en,/Garet Gohannam|fennec/i,'the history lead should not restate what the see items already carry');
});

test('Wadi al-Hitan says plainly that there is no monument and where it is',()=>{
  assert.match(a.see.en,/150 kilometres south-west of Cairo/);
  assert.match(a.see.en,/There is no monument and no building to see/);
  assert.match(a.see.en,/getting there is part of the day/);
  assert.match(a.see.ar,/مفيش أثر ولا مبنى/);
});

test('the copy protects the site instead of inviting collection',()=>{
  const joined=itemTexts('see');
  assert.match(joined,/do not take a fossil home/);
  assert.match(joined,/Stay on the walkways/);
  assert.doesNotMatch(joined,/EGP|ticket price|opening hours|entrance fee/i);
  assert.doesNotMatch(arAll('history')+arAll('see'),/جنيه|تذكرة/);
});

test('Wadi al-Hitan Arabic copy is clean of Latin, hyphen ranges and tatweel',()=>{
  const all=[arAll('history'),arAll('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/ـ/,'tatweel belongs to the separate tatweel pass');
});

test('the atlas and the Fayoum profile carry the Wadi al-Hitan lead and keep their sources',()=>{
  const p=atlas.find((x:any)=>x.id==='wadi-al-hitan');
  assert.ok(p);
  for(const lang of['en','ar']as const){
    assert.ok(p.description[lang].length>=90);
    assert.ok(a.see[lang].includes(p.description[lang]),'atlas blurb not drawn from the see lead');
  }
  const kp=(profiles as any).fayoum.key_places.find((x:any)=>x.place_id==='wadi-al-hitan');
  assert.ok(kp);
  for(const lang of['en','ar']as const)assert.equal(kp.summary[lang],p.description[lang]);
  assert.ok(Array.isArray(kp.summary.sources)&&kp.summary.sources.length>=1,'profile summary lost its sources');
});

test('Wadi al-Hitan reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-28');assert.equal(a.numberAudit,'2027-01-01');
});

test('Wadi al-Hitan declares the damage valuation on two publishers in both languages',()=>{
  const it=a.history.items[4];const ns=it.numberSources||{};
  for(const k of['ten million dollars','عشرة مليون دولار']){
    assert.ok(ns[k],'missing declaration: '+k);
    const hosts=(ns[k].urls||ns[k]).map((u:string)=>new URL(u).hostname.replace(/^www\./,''));
    assert.ok(hosts.some((h:string)=>h.includes('abc.net.au')),'ABC carries the figure');
    assert.ok(hosts.some((h:string)=>h.includes('coptichistory')),'the Egyptian paper carries the figure');
  }
});
