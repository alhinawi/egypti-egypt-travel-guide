import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['muhammad-ali-mosque'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arItems=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the mosque history runs from the site to the 1930s rebuild',()=>{
  assert.equal(a.history.items.length,10);
  const t=(items('history')+' '+items('see')+' '+a.history.en).toLowerCase();
  for(const s of['citadel of cairo','al-ablaq','khalifa','al-nasir muhammad','sultan ahmed','1805','1830','1848','1857','pascal coste','yusuf bushnaq','alabaster','abbas i','80 metres','84 metres','louis philippe','1845','carrara','hosh al-basha','mihrab'])assert.ok(t.includes(s),'history misses '+s);
});

test('the location and the two access arrangements are stated first',()=>{
  const h=items('history');
  assert.match(h,/highest ground of the Citadel/);
  assert.match(h,/partly a military area and partly open/);
  assert.match(h,/access to the fortress and access to the mosque are two different arrangements/);
});

test('the build dates conflict three ways and all are carried',()=>{
  const h=items('history');
  assert.match(h,/The ministry page dates the mosque to 1265 AH, which it gives as 1848/);
  assert.match(h,/the work beginning in 1246 AH, 1830/);
  assert.match(h,/built between 1832 and 1857/);
  assert.match(h,/The 1830 start and the 1848 death are the agreed points/);
  assert.doesNotMatch(h,/sources disagree/i);
});

test('the architect is carried from both pages with no verdict',()=>{
  const h=items('history');
  assert.match(h,/Yusuf Bushnaq/);
  assert.match(h,/probably a Greek or an Armenian/);
  assert.match(h,/the name of the engineer who actually executed the work has not been established/);
});

test('the minaret height is carried with the publishers that give it',()=>{
  const h=items('history');
  assert.match(h,/The ministry page gives each minaret as 84 metres, the highest in Egypt/);
  assert.match(h,/over 80 metres tall/);
  assert.deepEqual(a.history.items[6].numberSources['84'].urls.length,2);
});

test('figures with a single publisher are gone from the reader text',()=>{
  const all=items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en;
  for(const f of['41 metres','21 metres','52 metres','55 by 57','53 by 54','256 steps','11 february 1935','29 december 1931','0.8 metres','1939','1851'])assert.ok(!all.includes(f),'reader text still carries the single-publisher figure '+f);
});

test('numberAudit records this pass and reviewedAt does not move',()=>{
  assert.equal(a.numberAudit,'2027-01-01');
  assert.equal(a.reviewedAt,'2026-12-22');
});

test('the alabaster is told as a decision and a loss',()=>{
  const h=items('history');
  assert.match(h,/revive a local industry that was in decline/);
  assert.match(h,/wood painted to look like marble/);
});

test('every history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      assert.ok(i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
});

test('no prices, no clock times, no money of any kind',()=>{
  const all=items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en;
  assert.doesNotMatch(all,/EGP|E£|\bLE\b|£|\$|entrance fee|ticket price|\d\d:\d\d|\b\d+ ?(?:am|pm)\b|dirham|dinar|pounds/i);
});

test('the Arabic copy is clean of Latin, tatweel, lam-digit, Arabic-Indic digits and question marks',()=>{
  const all=arItems('history')+' '+arItems('see');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/[\u0400-\u04FF]/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/ل\d/);
  assert.doesNotMatch(all,/[٠-٩]/);
  assert.doesNotMatch(all,/؟/);
});

test('the hero blurb matches the see lead in the catalogue',()=>{
  const p=places.find(x=>x.id==='muhammad-ali-mosque');
  assert.ok(p);
  assert.equal(p!.description.en,a.see.en);
  assert.equal(p!.description.ar,a.see.ar);
});

test('reviewedAt records this pass',()=>{assert.equal(a.reviewedAt,'2026-12-22');});
