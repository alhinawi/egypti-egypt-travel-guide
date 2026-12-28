import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';import atlasRaw from'../src/lib/atlas-places.json';import profiles from'../src/lib/encyclopedia/governorate-profiles.json';
const a=(articles as any)['qena'];
const atlas:any[]=atlasRaw as any;
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar+' '+a[k].items.map((i:any)=>(i.note?.ar)||'').join(' ');

test('Qena history runs from the names to the fight with the French',()=>{
  assert.equal(a.history.items.length,7);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['kaine','maximianopolis','shabt','gauthier','wadi qena','al-hayta','qift','abd al-rahim','targha','qus','sha\'ban','sugar','marl','baroud','1799'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>350,'Arabic history lead is thin');
});

test('the Qena leads carry no years, so the items own the timeline',()=>{
  for(const s of[a.history.en,a.history.ar,a.see.en,a.see.ar])assert.doesNotMatch(s,/\b1[0-9]\d\d\b|\b20\d\d\b/);
});

test('the lead does not retell the item facts',()=>{
  assert.doesNotMatch(a.history.en,/Kaine|Maximianopolis|Shabt|Gauthier|Abd al-Rahim|Sha'ban|Baroud|Targha|Tanta/);
});

test('every Qena history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      assert.ok(i.text.en&&i.text.ar&&i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
});

test('Qena says plainly that the ancient town is under the streets and Dendera is across the water',()=>{
  const see=itemTexts('see');
  assert.match(see,/under these streets/);
  assert.match(see,/nobody has opened it as a monument/);
  assert.match(see,/on the west bank/);
  assert.match(see,/separate entry in this guide/);
  assert.match(see,/Check the current position/);
  assert.doesNotMatch(see,/EGP|ticket price|opening hours|entrance fee|per person/i);
  assert.match(arAll('see'),/تحت الشوارع/);
});

test('the two official accounts of the first mosque and the battle dates are both printed, with no verdict',()=>{
  const h=itemTexts('history');
  assert.match(h,/sixty years before the saint's death/);
  assert.match(h,/built after he died/);
  assert.match(h,/Both dates for the first building are printed here/);
  assert.match(h,/prints one year for the victory and a different one for the battle/);
  assert.doesNotMatch(h,/sources disagree|the sources disagree|historians disagree/i);
});

test('the mawlid copy carries its dates and its scale from the cited pages',()=>{
  const h=itemTexts('history')+' '+itemTexts('see');
  assert.match(h,/first of Sha'ban/);
  assert.match(h,/fourteenth/);
  assert.match(h,/hundreds of thousands/);
  assert.match(h,/second only to Tanta/);
});

test('Qena Arabic copy is clean of Latin, hyphen ranges, tatweel and foreign letters',()=>{
  const all=[arAll('history'),arAll('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/[\u06a9\u06cc\u06af]/);
  assert.doesNotMatch(all,/[٠-٩]/);
});

test('the atlas and the Qena profile carry the see lead and keep their sources',()=>{
  const p=atlas.find((x:any)=>x.id==='qena');
  assert.ok(p);
  for(const lang of['en','ar']as const){
    assert.ok(p.description[lang].length>=90);
    assert.ok(a.see[lang].includes(p.description[lang]));
  }
  const kp=(profiles as any).qena.key_places.find((x:any)=>x.place_id==='qena');
  assert.ok(kp);
  for(const lang of['en','ar']as const)assert.equal(kp.summary[lang],p.description[lang]);
  assert.ok(kp.summary.sources.length>=1);
});

test('Qena reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-28');
  assert.equal(a.numberAudit,'2026-12-28');
  assert.equal(a.sources_verified,true);
});

test('every Qena item carries a publisher outside Wikipedia',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      const fams=new Set(i.source_urls.map((u:string)=>new URL(u).hostname.replace(/^www\./,'')));
      assert.ok([...fams].some(f=>!/wikipedia\.org$/.test(f as string))||typeof i.singleSource==='string',k+' item on Wikipedia alone: '+i.text.en.slice(0,40));
    }
  }
});
