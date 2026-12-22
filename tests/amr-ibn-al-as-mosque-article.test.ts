import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['amr-ibn-al-as-mosque'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arItems=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Amr history runs from the foundation to the modern building',()=>{
  assert.equal(a.history.items.length,9);
  const t=(items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en).toLowerCase();
  for(const s of['fustat','amr ibn al-as','caliph umar','642','641','al-jami al-atiq','taj al-jawami','masjid ahl al-raya','city of the tents','50 by 30 cubits','45 by 27 metres','29 metres long by 17','split palm trunks','maslama ibn mukhallad','four minarets','698','711','827','ibn tahir','al-mamun','564 ah','shawar','1169','568 ah','1179','salar','1303','al-mahalli','mourad bey','1796','1800','1875','abbas helmi ii','1960s','120 metres by 112','120 by 110','1979'])assert.ok(t.includes(s),'history misses '+s);
});

test('the foundation is framed with the conquest and the dove story as tradition',()=>{
  const h=items('history');
  assert.match(h,/Why the capital is where it is, is a story the sources tell as tradition/);
  assert.match(h,/It is told as tradition rather than as record/);
});

test('the original size contradicts itself three ways and all three stay',()=>{
  const h=items('history');
  assert.match(h,/50 by 30 cubits with six gates/);
  assert.match(h,/about 45 by 27 metres/);
  assert.match(h,/29 metres long by 17 wide/);
  assert.match(h,/All three sets of figures are carried and none is preferred/);
});

test('the fire and the rebuilding carry both datings',()=>{
  const h=items('history');
  assert.match(h,/In 564 AH the vizier Shawar/);
  assert.match(h,/the English page gives the year as 1169/);
  assert.match(h,/the Arabic page dates that to 568 AH while the English page gives 1179/);
  assert.match(h,/both readings stay here/);
});

test('the minaret dating contradicts itself on one page and both years stay',()=>{
  const h=items('history');
  assert.match(h,/rebuilt it in 1796/);
  assert.match(h,/dates the surviving minarets to 1800 elsewhere/);
});

test('the learning centre is argued from the names of those who taught there',()=>{
  const h=items('history');
  assert.match(h,/For six hundred years it was where Egypt learned/);
  assert.match(h,/al-Shafi.i/);
  assert.match(h,/Ibn Hisham/);
});

test('the visit is framed as a working mosque of a twentieth-century building',()=>{
  const s=items('see');
  assert.match(s,/Start with the courtyard, because it is what the place is now/);
  assert.match(s,/open to visitors and tourists when prayers are not taking place/);
  assert.match(s,/check the current position/);
  assert.match(s,/hypostyle mosque/);
});

test('every history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    assert.equal(a[k].items.length,k==='history'?9:6);
    for(const i of a[k].items){
      assert.ok(i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=2);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
});

test('no prices, no clock times, no money of any kind',()=>{
  const all=items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en;
  assert.doesNotMatch(all,/EGP|\bLE\b|£|\$|entrance fee|ticket price|\d\d:\d\d|\b\d+ ?(?:am|pm)\b|dirham|dinar|pounds|dirhems/i);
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
  const p=places.find(x=>x.id==='amr-ibn-al-as-mosque');
  assert.ok(p);
  assert.equal(p!.description.en,a.see.en);
  assert.equal(p!.description.ar,a.see.ar);
});

test('reviewedAt records this pass',()=>{assert.equal(a.reviewedAt,'2026-12-23');});
