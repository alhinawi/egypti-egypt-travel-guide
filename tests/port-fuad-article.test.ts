import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';import atlasRaw from'../src/lib/atlas-places.json';import profiles from'../src/lib/encyclopedia/governorate-profiles.json';
const a=(articles as any)['port-fuad'];
const atlas:any[]=atlasRaw as any;
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('Port Fuad history runs from the company town to city status',()=>{
  assert.equal(a.history.items.length,6);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['official gazette','1 may 1925','11 october 1925','five inner quarters','21 november 1920','300 houses','21 december 1926','lord lloyd','adly yakan','dourges','neo-moorish','art deco','madagascar','simonini','mixed courts','cable car','three ferry lines','floating bridge','ras al aish','camp david','651 of 2010'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>350,'Arabic history lead is thin');
});

test('the Port Fuad leads carry no years, so the items own the timeline',()=>{
  for(const s of[a.history.en,a.history.ar,a.see.en,a.see.ar])assert.doesNotMatch(s,/\b1[6-9]\d\d\b|\b20\d\d\b/);
});

test('the history lead does not retell the item facts',()=>{
  assert.doesNotMatch(a.history.en,/Dourges|Madagascar|Simonini|Ras al Aish|Camp David|Gazette|Mixed Courts|garden city/i);
});

test('every history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      assert.ok(i.text.en&&i.text.ar&&i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
});

test('the town is pitched as a garden town on the Asian bank, not a resort',()=>{
  assert.match(a.see.en,/planned garden town on the Asian bank/);
  const see=itemTexts('see');
  assert.match(see,/check the current position/i);
  assert.match(see,/Plan a half day, not a holiday/);
  assert.doesNotMatch(see,/EGP|ticket price|opening hours|entrance fee|per person/i);
  assert.match(arAll('see'),/مدينة حدائق/);
});

test('the three population figures keep their labels and their dates',()=>{
  const see=itemTexts('see');
  for(const s of['81,591','109,788','200,000','2015','2024'])assert.ok(see.includes(s),'see copy misses '+s);
  assert.doesNotMatch(see,/sources disagree/i);
});

test('the villa heritage is described with its protection and its losses',()=>{
  const see=itemTexts('see');
  assert.match(see,/644 buildings/);
  assert.match(see,/139 of them in Port Fuad/);
  assert.match(see,/demolition has continued since/);
});

test('the ferry and the floating bridge are both named as the way in',()=>{
  const see=itemTexts('see');
  assert.match(see,/Ferries still run/);
  assert.match(see,/floating bridge carries cars/);
});

test('the Arabic copy is clean of Latin, hyphen ranges, tatweel and foreign letters',()=>{
  const all=[arAll('history'),arAll('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/[\u06a9\u06cc\u06af]/);
  assert.doesNotMatch(all,/[٠-٩]/);
});

test('the atlas and the Port Said profile carry the see lead and keep their sources',()=>{
  const p=atlas.find((x:any)=>x.id==='port-fuad');
  assert.ok(p);
  for(const lang of ['en','ar'] as const){
    assert.ok(p.description[lang].length>=90);
    assert.ok(a.see[lang].includes(p.description[lang]));
  }
  const kp=(profiles as any)['port-said'].key_places.find((x:any)=>x.place_id==='port-fuad');
  assert.ok(kp);
  for(const lang of ['en','ar'] as const)assert.equal(kp.summary[lang],p.description[lang]);
  assert.ok(kp.summary.sources.length>=1);
});

test('Port Fuad keeps its regional nearby and its governorate food lead',()=>{
  assert.equal(a.nearby.scope,'regional');
  assert.ok(a.eat.length>=1);
});

test('reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-16');
});
