import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';import atlasRaw from'../src/lib/atlas-places.json';import profiles from'../src/lib/encyclopedia/governorate-profiles.json';
const a=(articles as any)['ezbet-el-borg'];
const atlas:any[]=atlasRaw as any;
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('Ezbet El Borg history runs from the tower to the fleet',()=>{
  assert.equal(a.history.items.length,6);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['al-mutawakkil','iron chain','eight of its soldiers','napoleon','abd al-al hilmi','1882','tel el-kebir','qishlaq','1987','1956','122,500','sixty thousand','ten thousand fishermen','edfina','two thirds'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>350,'Arabic history lead is thin');
});

test('the Ezbet El Borg leads carry no years, so the items own the timeline',()=>{
  for(const s of[a.history.en,a.history.ar,a.see.en,a.see.ar])assert.doesNotMatch(s,/\b1[6-9]\d\d\b|\b20\d\d\b/);
});

test('the history lead does not retell the item facts',()=>{
  assert.doesNotMatch(a.history.en,/Mutawakkil|Napoleon|Orabi|qishlaq|Edfina|fleet of|1882/i);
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

test('the town is pitched as a working fishing town',()=>{
  const see=itemTexts('see');
  assert.match(a.see.en,/working fishing town/);
  assert.match(see,/check the current position/i);
  assert.doesNotMatch(see,/EGP|ticket price|opening hours|entrance fee|per person/i);
  assert.match(arAll('see'),/بلد صيد شغالة/);
});

test('the fort is not sold as a visitor attraction',()=>{
  const see=itemTexts('see');
  assert.match(see,/not kept up for visitors/);
  assert.match(see,/do not expect an entrance or a guide/);
});

test('the size and the fleet share are both kept as disagreements',()=>{
  const h=itemTexts('history');
  assert.match(h,/122,500/);
  assert.match(h,/sixty thousand square metres/);
  assert.match(h,/half of Egypt's fleets/);
  assert.match(h,/the agency says two thirds/);
  assert.doesNotMatch(h,/sources disagree/i);
});

test('the fort origin is given both ways rather than tidied',()=>{
  const h=itemTexts('history');
  assert.match(h,/told two ways/);
  assert.match(h,/they disagree about whether they found one/);
});

test('the 1869 tower claim is flagged as unsourced on the page that carries it',()=>{
  const see=itemTexts('see');
  assert.match(see,/marks as unsourced/);
  assert.match(see,/do not go looking for a tower/);
});

test('the Arabic copy is clean of Latin, hyphen ranges, tatweel and foreign letters',()=>{
  const all=[arAll('history'),arAll('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/[\u06a9\u06cc\u06af]/);
  assert.doesNotMatch(all,/[٠-٩]/);
});

test('the atlas and the Damietta profile carry the see lead and keep their sources',()=>{
  const p=atlas.find((x:any)=>x.id==='ezbet-el-borg');
  assert.ok(p);
  for(const lang of ['en','ar'] as const){
    assert.ok(p.description[lang].length>=90);
    assert.ok(a.see[lang].includes(p.description[lang]));
  }
  const kp=(profiles as any)['damietta'].key_places.find((x:any)=>x.place_id==='ezbet-el-borg');
  assert.ok(kp);
  for(const lang of ['en','ar'] as const)assert.equal(kp.summary[lang],p.description[lang]);
  assert.ok(kp.summary.sources.length>=1);
});

test('Ezbet El Borg keeps its regional nearby and its eat block',()=>{
  assert.equal(a.nearby.scope,'regional');
  assert.ok(a.eat.length>=1);
});

test('reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-15');
});
