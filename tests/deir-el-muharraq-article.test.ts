import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import atlas from'../src/lib/atlas-places.json';
const a=(articles as any)['deir-el-muharraq'];
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Muharraq history runs from the monastery to the 2013 fire',()=>{
  assert.equal(a.history.items.length,6);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['mount qusqam','el qusiya','12 kilometres','100 monks','fourth century','six months and ten days','747','sixth or seventh century','twelfth-century lectern','1878 and 1880','1940 and 1964','ethiopian monks','august 2013','15'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>300,'Arabic history lead is thin');
});

test('the history leads carry no years, so the items own the timeline',()=>{
  for(const s of[a.history.en,a.history.ar])assert.doesNotMatch(s,/\b1[6-9]\d\d\b|\b20\d\d\b/);
});

test('every history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      assert.ok(i.text.en&&i.text.ar&&i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
  for(const u of a.history.sources)assert.ok(u.startsWith('https://'));
  for(const u of a.see.sources)assert.ok(u.startsWith('https://'));
});

test('the Holy Family stay is carried as a tradition, not as a record',()=>{
  const h=itemTexts('history');
  assert.match(h,/the tradition holds that Mary and Jesus spent six months and ten days here/);
  assert.match(h,/a tradition of the church and the copy carries it as one/);
  assert.doesNotMatch(h+' '+itemTexts('see'),/should be understood as a faith tradition/i);
});

test('the three churches are dated',()=>{
  const h=itemTexts('history');
  assert.match(h,/Ancient Church of the Virgin Mary is twelfth century/);
  assert.match(h,/St George Church is nineteenth-century Neoclassical/);
  assert.match(h,/Holy Virgin Mary's Recent Church is mid-twentieth century/);
});

test('the two libraries and the Ethiopian monks are carried',()=>{
  const h=itemTexts('history');
  assert.match(h,/an ancient library of Coptic manuscripts and archives/);
  assert.match(h,/a contemporary research and reading library/);
  assert.match(h,/hosted Ethiopian monks in the seventeenth century/);
});

test('the 2013 fire is stated with its damage and the unknown manuscript fate',()=>{
  const h=itemTexts('history');
  assert.match(h,/In August 2013 rioters set fire to the monastery/);
  assert.match(h,/destroying 15 of them/);
  assert.match(h,/fate of the ancient manuscripts and of the two libraries was unknown/);
});

test('the visitor is told where it sits and to check the current position',()=>{
  const s=itemTexts('see')+' '+a.see.en;
  assert.match(s,/12 kilometres from the town/);
  assert.match(s,/Check the current position on visiting/);
  assert.match(s,/working monastery/);
});

test('no prices or hours are stated as current',()=>{
  const all=itemTexts('history')+' '+itemTexts('see')+' '+a.see.en;
  assert.doesNotMatch(all,/EGP|ticket price|opening hours|entrance fee|per person|\d\d:\d\d/i);
});

test('the Arabic copy is clean of Latin, Cyrillic, question marks, hyphen ranges and tatweel',()=>{
  const all=[arAll('history'),arAll('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/[\u0400-\u04FF]/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/[٠-٩]/);
});

test('the hero blurb matches the see lead in the asyut profile and the atlas entry',async()=>{
  const fs=await import('node:fs/promises');
  const prof=JSON.parse(await fs.readFile(new URL('../src/lib/encyclopedia/governorate-profiles.json',import.meta.url),'utf8'));
  const kp=prof['asyut'].key_places.find((p:any)=>p.place_id==='deir-el-muharraq');
  assert.equal(kp.summary.en,a.see.en);
  assert.equal(kp.summary.ar,a.see.ar);
  const at=(atlas as any[]).find((p:any)=>p.id==='deir-el-muharraq');
  assert.equal(at.description.en,a.see.en);
  assert.equal(at.description.ar,a.see.ar);
});

test('reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-20');
});
