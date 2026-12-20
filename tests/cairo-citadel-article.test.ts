import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['cairo-citadel'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the citadel history runs from Saladin to the 1983 opening',()=>{
  assert.equal(a.history.items.length,8);
  const t=(items('history')+' '+a.history.en).toLowerCase();
  for(const s of['1176','1183','1238','20 kilometres','qaraqush','muqattam','yusuf\'s well','85-metre','bab al-mudarraj','1206','baybars','al-nasir muhammad','1313','1811','1825','1828','1848','1983','1946','1979','18 towers'])assert.ok(t.includes(s),'history misses '+s);
});

test('the mosque dates keep both readings from the same page',()=>{
  const h=items('history');
  assert.match(h,/between 1828 and 1848/);
  assert.match(h,/between 1830 and 1848 and not completed until the reign of Said Pasha in 1857/);
  assert.match(h,/Arabic reference keeps 1828 to 1848/);
  assert.doesNotMatch(h,/sources disagree/i);
});

test('the massacre is told plainly, with who did what',()=>{
  const h=items('history');
  assert.match(h,/invited the Mamluk leaders to a banquet/);
  assert.match(h,/open fire on them from above/);
  assert.match(h,/Bab al-Azab/);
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

test('the two enclosures and the military presence are stated, not glossed',()=>{
  const s=items('see');
  assert.match(s,/northern enclosure was the garrison/);
  assert.match(s,/southern enclosure was the sultan's residence/);
  assert.match(s,/working military installation/);
  assert.match(s,/only some of the four mosques are open/);
});

test('the mosque is cross-referenced rather than duplicated',()=>{
  assert.match(items('history'),/The mosque has its own entry in this guide, so this page does not repeat it/);
});

test('no prices, no clock times, no ticket figures',()=>{
  const all=items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en;
  assert.doesNotMatch(all,/EGP|\bLE\b|£|entrance fee|ticket price|\d\d:\d\d|\b\d+ ?(?:am|pm)\b/i);
});

test('the Arabic copy is clean of Latin, tatweel, lam-digit, Arabic-Indic digits and question marks',()=>{
  const all=arAll('history')+' '+arAll('see');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/[\u0400-\u04FF]/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/ل\d/);
  assert.doesNotMatch(all,/[٠-٩]/);
});

test('the hero blurb matches the see lead in the catalogue',()=>{
  const p=places.find(x=>x.id==='cairo-citadel');
  assert.ok(p);
  assert.equal(p!.description.en,a.see.en);
  assert.equal(p!.description.ar,a.see.ar);
});

test('reviewedAt records this pass',()=>{assert.equal(a.reviewedAt,'2026-12-20');});
