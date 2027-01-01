import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';import atlasRaw from'../src/lib/atlas-places.json';import profiles from'../src/lib/encyclopedia/governorate-profiles.json';
const a=(articles as any)['zagazig'];
const atlas:any[]=atlasRaw as any;
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('Zagazig history runs from the name to Orabi',()=>{
  assert.equal(a.history.items.length,6);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['nazlat az-zaqaziq','zaqzuq','coptic','muhammad ali','bahr muweis','cotton','bubastis','pr-bastet','osorkon ii','nectanebo ii','pepi i','kufur nigm','orabi','hirriyat razna'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>350,'Arabic history lead is thin');
});

test('the Zagazig leads carry no years, so the items own the timeline',()=>{
  for(const s of[a.history.en,a.history.ar,a.see.en,a.see.ar])assert.doesNotMatch(s,/\b1[6-9]\d\d\b|\b20\d\d\b/);
});

test('the history lead does not retell the item facts',()=>{
  assert.doesNotMatch(a.history.en,/Zaqzuq|Muhammad Ali|Bubastis|Osorkon|Orabi|1974/i);
});

test('every Zagazig history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      assert.ok(i.text.en&&i.text.ar&&i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
});

test('Zagazig is pitched as a working capital with ruins on its edge',()=>{
  const see=itemTexts('see');
  assert.match(a.see.en,/working delta and for Bubastis/);
  assert.match(see,/Bahr Muweis/);
  assert.match(see,/Check the current position/);
  assert.match(see,/ruins rather than a reconstructed complex/);
  assert.doesNotMatch(see,/EGP|ticket price|opening hours|entrance fee|per person/i);
  assert.match(arAll('see'),/لدلتا الشغالة/);
});

test('Bubastis is described as the ancient capital and its burials',()=>{
  const h=itemTexts('history');
  assert.match(h,/capital of Egypt in the Twenty-second and Twenty-third Dynasties/);
  assert.match(h,/sacred cats/);
  assert.match(h,/southeastern edge of town|southeastern edge of the centre/);assert.doesNotMatch(h,/three kilometres|five kilometres/,'an unsourced distance came back');
});

test('the two museums in town are named with what they hold',()=>{
  const h=itemTexts('history')+' '+itemTexts('see');
  assert.match(h,/Museum of Tal Basta Antiquities/);
  assert.match(h,/Kufur Nigm/);
});

test('Zagazig Arabic copy is clean of Latin, hyphen ranges, tatweel and foreign letters',()=>{
  const all=[arAll('history'),arAll('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/[\u06a9\u06cc\u06af]/);
  assert.doesNotMatch(all,/[٠-٩]/);
});

test('the atlas and the Sharqia profile carry the Zagazig see lead and keep their sources',()=>{
  const p=atlas.find((x:any)=>x.id==='zagazig');
  assert.ok(p);
  for(const lang of['en','ar']as const){
    assert.ok(p.description[lang].length>=90);
    assert.ok(a.see[lang].includes(p.description[lang]));
  }
  const kp=(profiles as any)['sharqia'].key_places.find((x:any)=>x.place_id==='zagazig');
  assert.ok(kp);
  for(const lang of['en','ar']as const)assert.equal(kp.summary[lang],p.description[lang]);
  assert.ok(kp.summary.sources.length>=1);
});

test('Zagazig reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-28');assert.equal(a.numberAudit,'2026-12-28');
});

test('the Arabic carries every number the English carries, item by item',()=>{
  const nums=(t:string)=>new Set((t.match(/\b\d[\d,.]*\b/g)||[]).map(x=>x.replace(/[.,]$/,'')));
  for(const k of['history','see']){
    assert.deepEqual([...nums(a[k].en)].sort(),[...nums(a[k].ar)].sort(),k+' lead numbers differ between languages');
    for(const i of a[k].items)assert.deepEqual([...nums(i.text.en)].sort(),[...nums(i.text.ar)].sort(),k+' item numbers differ between languages: '+i.text.en.slice(0,60));
  }
});
