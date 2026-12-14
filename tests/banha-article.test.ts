import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';import atlasRaw from'../src/lib/atlas-places.json';import profiles from'../src/lib/encyclopedia/governorate-profiles.json';
const a=(articles as any)['banha'];
const atlas:any[]=atlasRaw as any;
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('Banha history runs from the name to the mound',()=>{
  assert.equal(a.history.items.length,6);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['sycamore','per-neha','panaho','coptic','honey','early middle ages','qalyub','abbas hilmi','1850','1913','1960','ismailia','damanhur','cotton ginning','attar of roses','electronic','athribis','tell atrib','kom sidi yusuf','tenth nome','palermo stone','amenhotep','ramesses ii','sebakh'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>350,'Arabic history lead is thin');
});

test('the Banha leads carry no years, so the items own the timeline',()=>{
  for(const s of[a.history.en,a.history.ar,a.see.en,a.see.ar])assert.doesNotMatch(s,/\b1[6-9]\d\d\b|\b20\d\d\b/);
});

test('the history lead does not retell the item facts',()=>{
  assert.doesNotMatch(a.history.en,/sycamore|Panaho|Abbas Hilmi|Athribis|Taharqa|attar|sebakh/i);
});

test('every Banha history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      assert.ok(i.text.en&&i.text.ar&&i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
});

test('Banha is pitched as a working capital with the old city inside it',()=>{
  const see=itemTexts('see');
  assert.match(a.see.en,/half day between trains/);
  assert.match(see,/Tawfiqi canal/);
  assert.match(see,/Check the current position|check the current position/);
  assert.match(see,/not a reconstructed temple/);
  assert.doesNotMatch(see,/EGP|ticket price|opening hours|entrance fee|per person/i);
  assert.match(arAll('see'),/نص يوم بين قطرين/);
});

test('the Athribis mound is placed inside the built-up town, not out in fields',()=>{
  const h=itemTexts('history')+' '+itemTexts('see');
  assert.match(h,/in and beside the modern town/);
  assert.match(h,/inside the built-up area rather than out in the fields/);
  assert.match(h,/never systematically investigated/);
  assert.match(h,/taharqa|Taharqa/);
  assert.match(h,/amasis|Amasis/);
});

test('population counts carry their dates and no verdict is given',()=>{
  const see=itemTexts('see');
  for(const s of['188,940','187,469','157,701','2024','2023','2006'])assert.ok(see.includes(s),'see copy misses '+s);
  assert.doesNotMatch(see,/sources disagree/i);
});

test('the palace killing is attributed to the reference, not stated as fact',()=>{
  const h=itemTexts('history');
  assert.match(h,/without a source of its own/);
  assert.match(h,/account the reference repeats/);
  assert.doesNotMatch(h,/was murdered by his servant/i);
});

test('the railway junction and the poultry exchange are both named',()=>{
  const h=itemTexts('history')+' '+itemTexts('see');
  assert.match(h,/sixth biggest in Egypt/);
  assert.match(h,/poultry exchange/);
});

test('Banha Arabic copy is clean of Latin, hyphen ranges, tatweel and foreign letters',()=>{
  const all=[arAll('history'),arAll('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/[\u06a9\u06cc\u06af]/);
  assert.doesNotMatch(all,/[٠-٩]/);
});

test('the atlas and the Qalyubia profile carry the Banha see lead and keep their sources',()=>{
  const p=atlas.find((x:any)=>x.id==='banha');
  assert.ok(p);
  for(const lang of['en','ar']as const){
    assert.ok(p.description[lang].length>=90);
    assert.ok(a.see[lang].includes(p.description[lang]));
  }
  const kp=(profiles as any)['qalyubia'].key_places.find((x:any)=>x.place_id==='banha');
  assert.ok(kp);
  for(const lang of['en','ar']as const)assert.equal(kp.summary[lang],p.description[lang]);
  assert.ok(kp.summary.sources.length>=1);
});

test('Banha eat keeps the province strawberry note and adds the honey',()=>{
  const names=a.eat.map((x:any)=>x.name.en);
  assert.ok(names.includes('Qalyubia strawberries'));
  assert.ok(names.includes('Banha honey'));
  for(const x of a.eat)assert.ok(x.source_urls.every((u:string)=>u.startsWith('https://')));
});

test('Banha reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-14');
});
