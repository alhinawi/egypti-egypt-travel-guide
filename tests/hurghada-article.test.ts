import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
const a=(articles as any)['hurghada'];
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Hurghada history runs from the plant name to the reef bill',()=>{
  assert.equal(a.history.items.length,7);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['gharqad','beja','ababda','abu sha','309','ala nova maximiana','sekalla','1905','1913','anglo-egyptian','214,247','el dahar','el saqqala','giftun','shadwan','sokhna'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>350,'Arabic history lead is thin');
});

test('the Hurghada leads carry no years, so the items own the timeline',()=>{
  for(const s of[a.history.en,a.history.ar,a.see.en,a.see.ar])assert.doesNotMatch(s,/\b1[6-9]\d\d\b|\b20\d\d\b/);
});

test('the history lead does not retell the item facts',()=>{
  assert.doesNotMatch(a.history.en,/1905|1913|Giftun|Abu Sha|gharqad/i);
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

test('the coastline figure is given both ways from one reference',()=>{
  const h=itemTexts('history');
  assert.match(h,/without one agreed length/);
  assert.match(h,/no single figure is printed here/);
  assert.doesNotMatch(h,/\b\d+ kilometres\b/,'a coastline length is printed again');
  assert.doesNotMatch(h,/sources disagree/i);
});

test('the mosque claim is marked as unsourced by the reference itself',()=>{
  assert.match(itemTexts('see'),/a claim that reference itself does not source/);
});

test('the reef damage is stated with its causes and no figure only one reference carries',()=>{
  const h=itemTexts('history');
  assert.match(h,/oil spills, pollution, sewage and dredging/);
  assert.doesNotMatch(h,/50 percent/);
  const reefItems=[...a.history.items,...a.see.items].filter((i:any)=>/oil spills/.test(i.text.en));
  assert.equal(reefItems.length,2,'the reef paragraph is expected in history and in see');
  for(const i of reefItems)assert.ok(i.source_urls.some((u:string)=>u.includes('tandfonline.com')),'the reef paragraph carries the Landsat study');
});

test('every numbered item rests on two independent source families',()=>{
  const family=(u:string)=>/wikipedia\.org|wikidata\.org|wikimedia\.org/.test(u)?'wikimedia':new URL(u).hostname.replace(/^www\./,'');
  for(const k of['history','see']){
    for(const i of a[k].items){
      if(!/\d/.test(i.text.en))continue;
      const fams=new Set(i.source_urls.map(family));
      assert.ok(fams.size>=2,k+' item on one source family: '+i.text.en.slice(0,60));
    }
  }
});

test('the town is read as an old centre plus a resort strip plus desert',()=>{
  assert.match(a.history.en,/old centre/);
  assert.match(itemTexts('see'),/El Dahar/);
  assert.match(itemTexts('see'),/sand dunes/);
  assert.match(arAll('see'),/الوسط القديم/);
});

test('no prices or hours are stated as current',()=>{
  const all=itemTexts('history')+' '+itemTexts('see')+' '+a.see.en;
  assert.doesNotMatch(all,/EGP|ticket price|opening hours|entrance fee|per person|\d\d:\d\d/i);
});

test('the Arabic copy is clean of Latin, hyphen ranges, tatweel and foreign letters',()=>{
  const all=[arAll('history'),arAll('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/[\u06a9\u06cc\u06af]/);
  assert.doesNotMatch(all,/[٠-٩]/);
});

test('the hero blurb matches the see lead in the red-sea profile',async()=>{
  const fs=await import('node:fs/promises');
  const prof=JSON.parse(await fs.readFile(new URL('../src/lib/encyclopedia/governorate-profiles.json',import.meta.url),'utf8'));
  const kp=prof['red-sea'].key_places.find((p:any)=>p.place_id==='hurghada');
  assert.equal(kp.summary.en,a.see.en);
  assert.equal(kp.summary.ar,a.see.ar);
});

test('reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-28');
  assert.equal(a.numberAudit,'2026-12-28');
});
