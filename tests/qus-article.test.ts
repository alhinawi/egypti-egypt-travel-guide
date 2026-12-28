import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';import atlasRaw from'../src/lib/atlas-places.json';import profiles from'../src/lib/encyclopedia/governorate-profiles.json';
const a=(articles as any)['qus'];
const atlas:any[]=atlasRaw as any;
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar+' '+a[k].items.map((i:any)=>(i.note?.ar)||'').join(' ');

test('Qus history runs from the names to the loss of the caravan road',()=>{
  assert.equal(a.history.items.length,5);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['ksa','apollonopolis parva','diocletianopolis','kos berbir','qift','aydhab','fatimid','mint','coptic','churches','baybars','sinai'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>350,'Arabic history lead is thin');
});

test('the Qus leads carry no years, so the items own the timeline',()=>{
  for(const s of[a.history.en,a.history.ar,a.see.en,a.see.ar])assert.doesNotMatch(s,/\b1[0-9]\d\d\b|\b20\d\d\b/);
});

test('the lead does not retell the item facts',()=>{
  assert.doesNotMatch(a.history.en,/Ksa|Apollonopolis|Diocletianopolis|Maximianopolis|Aydhab|Fatimid|Baybars|Qift|Coptic/);
});

test('every Qus history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      assert.ok(i.text.en&&i.text.ar&&i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
});

test('Qus says plainly that the monuments are inside the living town',()=>{
  const see=itemTexts('see');
  assert.match(see,/inside the built-up town/);
  assert.match(see,/no archaeological park/);
  assert.match(see,/check the current position/);
  assert.doesNotMatch(see,/EGP|ticket price|opening hours|entrance fee|per person/i);
  assert.match(arAll('see'),/جوه البلد المبني/);
});

test('the mosque and the temple copy carries its dates and its fittings',()=>{
  const see=itemTexts('see');
  assert.match(see,/Indian teak dated 550 of the Hijra/);
  assert.match(see,/one of the oldest pulpits in Egypt/);
  assert.match(see,/Mamluk/);
  assert.match(see,/maqsura/);
  assert.match(see,/harpooning hippopotami/);
  assert.match(see,/numbering of the Ptolemies/);
});

test('the Maximianopolis claim is given to both towns with no verdict',()=>{
  const h=itemTexts('history');
  assert.match(h,/Qena up the road/);
  assert.match(h,/neither page settles it/);
  assert.doesNotMatch(h,/sources disagree|the sources disagree|historians disagree/i);
});

test('Qus Arabic copy is clean of Latin, hyphen ranges, tatweel and foreign letters',()=>{
  const all=[arAll('history'),arAll('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/[\u06a9\u06cc\u06af]/);
  assert.doesNotMatch(all,/[٠-٩]/);
});

test('the atlas and the Qena profile carry the Qus see lead and keep their sources',()=>{
  const p=atlas.find((x:any)=>x.id==='qus');
  assert.ok(p);
  for(const lang of['en','ar']as const){
    assert.ok(p.description[lang].length>=90);
    assert.ok(a.see[lang].includes(p.description[lang]));
  }
  const kp=(profiles as any).qena.key_places.find((x:any)=>x.place_id==='qus');
  assert.ok(kp);
  for(const lang of['en','ar']as const)assert.equal(kp.summary[lang],p.description[lang]);
  assert.ok(kp.summary.sources.length>=1);
});

test('Qus reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-28');
  assert.equal(a.numberAudit,'2026-12-28');
  assert.equal(a.sources_verified,true);
});

test('the Qus distances that only the IFAO carried are gone',()=>{
  const all=[...a.history.items,...a.see.items].map((i:any)=>i.text.en).join(' ');
  for(const n of['twenty metres','thirty kilometres'])assert.ok(!all.includes(n),'single-publisher distance still present: '+n);
  assert.match(all,/a short way from the two temple gates/);
});
