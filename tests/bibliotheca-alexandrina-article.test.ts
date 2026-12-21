import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['bibliotheca'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Bibliotheca history runs from the 1974 idea to the argument over the old library',()=>{
  assert.equal(a.history.items.length,10);
  const t=(items('history')+' '+items('see')+' '+a.history.en).toLowerCase();
  for(const s of['chatby','eastern harbour','1974','1988','snohetta','525 entries','aswan','1995','16 october 2002','32 metres','160 metres','120 scripts','jorunn sannes','20,000 square metres','eleven cascading levels','eight million','500,000','1,316','taha hussein','24 april 2002','ten billion','2011','80 per cent','48 bc','101 ships','theodosius','amr ibn al-as','25 bc','serapeum'])assert.ok(t.includes(s),'history misses '+s);
});

test('the location relative to the living city is stated first',()=>{
  const h=items('history');
  assert.match(h,/seafront at Chatby/);
  assert.match(h,/between the university campus and the sea/);
  assert.match(h,/modern institution commemorating an old one/);
});

test('the collection counts are carried from both pages with no verdict',()=>{
  const h=items('history');
  assert.match(h,/four museums, four art galleries, 15 permanent exhibitions/);
  assert.match(h,/three museums, seven research centres, two permanent exhibitions, six art galleries/);
  assert.match(h,/six galleries against four, three museums against four, two permanent exhibitions against 15/);
  assert.doesNotMatch(h,/sources disagree/i);
});

test('the same page dates the French donation twice and both dates are carried',()=>{
  assert.match(items('history'),/dated 2009 in one place on that page and 2010 in another/);
});

test('the old library is not given a settled ending',()=>{
  const h=items('history');
  assert.match(h,/without choosing between them/);
  assert.match(h,/Nothing here is resolved/);
  assert.match(h,/whose end nobody can date/);
});

test('the criticism and the 2011 human chain are both carried',()=>{
  const h=items('history');
  assert.match(h,/vanity project/);
  assert.match(h,/Protocols of the Elders of Zion/);
  assert.match(h,/formed a circle around the building/);
});

test('the visit is framed as a working institution with changing access',()=>{
  const s=items('see');
  assert.match(s,/check the current position/);
  assert.match(s,/working library and not an exhibit/);
});

test('every history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      assert.ok(i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
    assert.ok(a[k].sources.every((u:string)=>u.startsWith('https://')));
  }
});

test('no prices, no clock times, no money of any kind',()=>{
  const all=items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en;
  assert.doesNotMatch(all,/EGP|\bLE\b|£|\$|entrance fee|ticket price|\d\d:\d\d|\b\d+ ?(?:am|pm)\b|dirham|dinar|pounds|million dollars|US\$/i);
});

test('the Arabic copy is clean of Latin, tatweel, lam-digit, Arabic-Indic digits and question marks',()=>{
  const all=arAll('history')+' '+arAll('see');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/[\u0400-\u04FF]/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/ل\d/);
  assert.doesNotMatch(all,/[٠-٩]/);
  assert.doesNotMatch(all,/؟/);
});

test('the hero blurb matches the see lead in the catalogue',()=>{
  const p=places.find(x=>x.id==='bibliotheca');
  assert.ok(p);
  assert.equal(p!.description.en,a.see.en);
  assert.equal(p!.description.ar,a.see.ar);
});

test('reviewedAt records this pass',()=>{assert.equal(a.reviewedAt,'2026-12-21');});
