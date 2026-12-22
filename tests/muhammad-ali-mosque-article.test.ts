import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['muhammad-ali-mosque'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arItems=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the mosque history runs from the site to the 1930s rebuild',()=>{
  assert.equal(a.history.items.length,10);
  const t=(items('history')+' '+items('see')+' '+a.history.en).toLowerCase();
  for(const s of['citadel of cairo','al-ablaq','khalifa','al-nasir muhammad','sultan ahmed','1805','1811','1830','1848','1857','pascal coste','yusuf bushnaq','alabaster','abbas i','41 metres','21 metres','52 metres','55 by 57','53 by 54','80 metres','84 metres','256 steps','louis philippe','1845','carrara','hosh al-basha','1931','11 february 1935','0.8 metres','1939','mihrab'])assert.ok(t.includes(s),'history misses '+s);
});

test('the location and the two access arrangements are stated first',()=>{
  const h=items('history');
  assert.match(h,/highest ground of the Citadel/);
  assert.match(h,/partly a military area and partly open/);
  assert.match(h,/access to the fortress and access to the mosque are two different arrangements/);
});

test('the build dates conflict three ways and all are carried',()=>{
  const h=items('history');
  assert.match(h,/1246 to 1265 AH, which it gives as 1830 to 1848/);
  assert.match(h,/built between 1832 and 1857/);
  assert.match(h,/groundbreaking as 1830/);
  assert.match(h,/The three readings overlap without matching/);
  assert.doesNotMatch(h,/sources disagree/i);
});

test('the architect is carried from both pages with no verdict',()=>{
  const h=items('history');
  assert.match(h,/Yusuf Bushnaq/);
  assert.match(h,/probably a Greek or an Armenian/);
  assert.match(h,/the name of the engineer who actually executed the work has not been established/);
});

test('the courtyard measurement and the minaret height both conflict and both stay',()=>{
  const h=items('history');
  assert.match(h,/English one gives 55 by 57 metres and the Arabic one 53 by 54/);
  assert.match(h,/over 80 metres/);
  assert.match(h,/84 metres above the courtyard floor/);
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
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=2);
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
