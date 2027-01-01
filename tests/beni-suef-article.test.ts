import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';import atlasRaw from'../src/lib/atlas-places.json';import profiles from'../src/lib/encyclopedia/governorate-profiles.json';
const a=(articles as any)['beni-suef'];
const atlas:any[]=atlasRaw as any;
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('Beni Suef history runs from the name to the factories',()=>{
  assert.equal(a.history.items.length,6);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['manfiswayh','coptic','linen','muhammad ali','15 march','1919','railway','meidum','chimney','cement','electronics'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>350,'Arabic history lead is thin');
});

test('the Beni Suef leads carry no years, so the items own the timeline',()=>{
  for(const s of[a.history.en,a.history.ar,a.see.en,a.see.ar])assert.doesNotMatch(s,/\b1[6-9]\d\d\b|\b20\d\d\b/);
});

test('the lead does not retell the item facts',()=>{
  assert.doesNotMatch(a.history.en,/Manfiswayh|Muhammad Ali|Meidum|Heracleopolis|Ihnasya|Nefermat|1919/);
});

test('every Beni Suef history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      assert.ok(i.text.en&&i.text.ar&&i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
});

test('Beni Suef is pitched as a working city and a base, not a ticketed site',()=>{
  const see=itemTexts('see');
  assert.match(a.see.en,/base rather than a sight/);
  assert.match(see,/west bank of the Nile/);
  assert.match(see,/Check the current position/);
  assert.doesNotMatch(see,/EGP|ticket price|opening hours|entrance fee|per person/i);
  assert.match(arAll('see'),/قاعدة تنطلق منها/);
});

test('the ancient sites out in the fields are named with their places',()=>{
  const see=itemTexts('see');
  assert.match(see,/Heracleopolis/);
  assert.match(see,/Ihnasya el-Medina/);
  assert.match(see,/ten miles west/);
  assert.match(see,/Meidum/);
  assert.match(see,/not a reconstructed site/);
});

test('the weaving trade is described as work, not as heritage display',()=>{
  const see=itemTexts('see');
  assert.match(see,/Hand-woven carpet and kilim/);
  assert.match(see,/al-Shanawiya/);
  assert.match(see,/decline/);
  assert.doesNotMatch(see,/authentic experience|hidden gem|must-see/i);
});

test('Beni Suef Arabic copy is clean of Latin, hyphen ranges, tatweel and foreign letters',()=>{
  const all=[arAll('history'),arAll('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/[\u06a9\u06cc\u06af]/);
  assert.doesNotMatch(all,/[٠-٩]/);
});

test('the atlas and the Beni Suef profile carry the see lead and keep their sources',()=>{
  const p=atlas.find((x:any)=>x.id==='beni-suef');
  assert.ok(p);
  for(const lang of['en','ar']as const){
    assert.ok(p.description[lang].length>=90);
    assert.ok(a.see[lang].includes(p.description[lang]));
  }
  const kp=(profiles as any)['beni-suef'].key_places.find((x:any)=>x.place_id==='beni-suef');
  assert.ok(kp);
  for(const lang of['en','ar']as const)assert.equal(kp.summary[lang],p.description[lang]);
  assert.ok(kp.summary.sources.length>=1);
});

test('Beni Suef reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-28');
  assert.equal(a.numberAudit,'2027-01-01');
});

test('Beni Suef declares the Heracleopolis distance and drops the walk phrasing',()=>{
  const see=a.see.items[1];
  assert.match(see.text.en,/ten miles/);
  assert.match(see.text.ar,/عشرة أميال/);
  const ns=see.numberSources||{};
  assert.ok(ns['ten miles'],'the distance is declared on the item');
  const hosts=ns['ten miles'].urls.map((u:string)=>new URL(u).hostname.replace(/^www\./,''));
  assert.ok(hosts.some((h:string)=>h.includes('britannica')),'Britannica carries the distance');
  assert.ok(hosts.some((h:string)=>h.includes('claremont')),'the Coptic Encyclopedia carries the distance');
  const h=a.history.items[2].text.en;
  assert.match(h,/what you walk on/);
  assert.doesNotMatch(h,/under your feet/,'the phrase that read as a quantity is gone');
});
