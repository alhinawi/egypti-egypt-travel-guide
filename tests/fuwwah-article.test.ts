import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';import atlasRaw from'../src/lib/atlas-places.json';import profiles from'../src/lib/encyclopedia/governorate-profiles.json';
const a=(articles as any)['fuwwah'];
const atlas:any[]=atlasRaw as any;
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar+' '+a[k].items.map((i:any)=>(i.note?.ar)||'').join(' ');

test('Fuwwah history runs from the name to the fez factory and the looms',()=>{
  assert.equal(a.history.items.length,6);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['phoua','paua','saffron','metelis','bouy','al-dimashqi','muzahamiyatayn','yusab','mangur','vitrified','timber ties','mashrabiya','rub al-khataiba','wikala','tekkeya','kilim'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>350,'Arabic history lead is thin');
});

test('the Fuwwah leads carry no years, so the items own the timeline',()=>{
  for(const s of[a.history.en,a.history.ar,a.see.en,a.see.ar])assert.doesNotMatch(s,/\b1[6-9]\d\d\b|\b20\d\d\b/);
});

test('the lead does not retell the item facts',()=>{
  assert.doesNotMatch(a.history.en,/Metelis|Dimashqi|Mangur|Yusab|1824|Rub al-Khataiba|fez/);
});

test('every Fuwwah history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      assert.ok(i.text.en&&i.text.ar&&i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
});

test('Fuwwah says the monuments are in a living town with no gate',()=>{
  const see=itemTexts('see');
  assert.match(see,/no gate, no ticket/);
  assert.match(see,/Ask before you go into a mosque/);
  assert.match(see,/check the current position/);
  assert.match(see,/kilim/);
  assert.doesNotMatch(see,/EGP|ticket price|opening hours|entrance fee|per person/i);
  assert.match(arAll('see'),/مفيش بوابة ولا تذكرة/);
});

test('the two counts of the monuments and the two accounts of the name are both printed',()=>{
  const all=itemTexts('history');
  assert.match(all,/more than 300/);
  assert.doesNotMatch(all,/365 historic mosques|9,902|181 kilometres/,'the exact counts and distances rest on one publisher');
  assert.match(all,/The governorate publishes an exact count of its own/);
  assert.match(all,/Both accounts are printed here/);
  assert.doesNotMatch(all,/sources disagree|the sources disagree|historians disagree/i);
});

test('the brickwork copy names the technique and how it was made',()=>{
  const h=itemTexts('history')+' '+itemTexts('see');
  assert.match(h,/al-toob al-mangur/);
  assert.match(h,/starved of oxygen/);
  assert.match(h,/salt-resistant/);
  assert.match(h,/pine/);
});

test('Fuwwah Arabic copy is clean of Latin, hyphen ranges, tatweel and foreign letters',()=>{
  const all=[arAll('history'),arAll('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/[\u06a9\u06cc\u06af]/);
  assert.doesNotMatch(all,/[٠-٩]/);
});

test('the atlas and the Kafr el-Sheikh profile carry the Fuwwah see lead and keep their sources',()=>{
  const p=atlas.find((x:any)=>x.id==='fuwwah');
  assert.ok(p);
  for(const lang of['en','ar']as const){
    assert.ok(p.description[lang].length>=90);
    assert.ok(a.see[lang].includes(p.description[lang]));
  }
  const kp=(profiles as any)['kafr-el-sheikh'].key_places.find((x:any)=>x.place_id==='fuwwah');
  assert.ok(kp);
  for(const lang of['en','ar']as const)assert.equal(kp.summary[lang],p.description[lang]);
  assert.ok(kp.summary.sources.length>=1);
});

test('Fuwwah reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-13');
});
