import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';import atlasRaw from'../src/lib/atlas-places.json';import profiles from'../src/lib/encyclopedia/governorate-profiles.json';
const a=(articles as any)['ain-sokhna'];
const atlas:any[]=atlasRaw as any;
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('Ain Sokhna history runs from the spring to the port',()=>{
  assert.equal(a.history.items.length,5);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['hot sulphur springs','ataqa','40 degrees','mahmud abd el raziq','mersa gawasis','memphis','mentuhotep iv','amenemhat i','ity','dahshur','galala','amenhotep iii','ammonia'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>350,'Arabic history lead is thin');
});

test('the Ain Sokhna leads carry no years, so the items own the timeline',()=>{
  for(const s of[a.history.en,a.history.ar,a.see.en,a.see.ar])assert.doesNotMatch(s,/\b1[6-9]\d\d\b|\b20\d\d\b/);
});

test('the history lead does not retell the item facts',()=>{
  assert.doesNotMatch(a.history.en,/Ataqa|Memphis|Mentuhotep|Amenemhat|Galala|Amenhotep|Mersa Gawasis/i);
});

test('every Ain Sokhna history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      assert.ok(i.text.en&&i.text.ar&&i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
});

test('Ain Sokhna is pitched as a beach base with a real port behind it',()=>{
  const see=itemTexts('see');
  assert.match(a.see.en,/beach base rather than a sight/);
  assert.match(see,/south of Suez city/);
  assert.match(see,/Check the current position|check the current position/);
  assert.match(see,/archaeological site rather than a visitor attraction/);
  assert.doesNotMatch(see,/EGP|ticket price|opening hours|entrance fee|per person/i);
  assert.match(arAll('see'),/قاعدة بحر/);
});

test('the three Cairo distances are all printed without a verdict',()=>{
  const see=itemTexts('see');
        assert.match(see,/the sources give the distance to Cairo differently/);
  assert.doesNotMatch(see,/sources disagree|the sources disagree|experts disagree/i);
});

test('the spring is described as natural, not as a spa',()=>{
  const see=itemTexts('see');
  assert.match(see,/limestone spring under the Ataqa mountain/);
  assert.match(see,/natural outflow rather than a built facility/);
  assert.match(see,/40 degrees/);
});

test('Ain Sokhna Arabic copy is clean of Latin, hyphen ranges, tatweel and foreign letters',()=>{
  const all=[arAll('history'),arAll('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/[\u06a9\u06cc\u06af]/);
  assert.doesNotMatch(all,/[٠-٩]/);
});

test('the atlas and the Suez profile carry the Ain Sokhna see lead and keep their sources',()=>{
  const p=atlas.find((x:any)=>x.id==='ain-sokhna');
  assert.ok(p);
  for(const lang of['en','ar']as const){
    assert.ok(p.description[lang].length>=90);
    assert.ok(a.see[lang].includes(p.description[lang]));
  }
  const kp=(profiles as any)['suez'].key_places.find((x:any)=>x.place_id==='ain-sokhna');
  assert.ok(kp);
  for(const lang of['en','ar']as const)assert.equal(kp.summary[lang],p.description[lang]);
  assert.ok(kp.summary.sources.length>=1);
});

test('Ain Sokhna reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-28');assert.equal(a.numberAudit,'2026-12-28');
});

test('the Arabic carries every number the English carries, item by item',()=>{
  const nums=(t:string)=>new Set((t.match(/\b\d[\d,.]*\b/g)||[]).map(x=>x.replace(/[.,]$/,'')));
  for(const k of['history','see']){
    assert.deepEqual([...nums(a[k].en)].sort(),[...nums(a[k].ar)].sort(),k+' lead numbers differ between languages');
    for(const i of a[k].items)assert.deepEqual([...nums(i.text.en)].sort(),[...nums(i.text.ar)].sort(),k+' item numbers differ between languages: '+i.text.en.slice(0,60));
  }
});
