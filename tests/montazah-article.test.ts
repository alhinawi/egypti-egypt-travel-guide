import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import atlas from'../src/lib/atlas-places.json';
const a=(articles as any)['montazah'];
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Montazah history runs from the khedive to the summit',()=>{
  assert.equal(a.history.items.length,6);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['salamlek','1892','abbas ii','haramlek','1932','1925','fuad','ferrucci','sadat','mubarak','palestine hotel','1964','arab summit','clock tower','greenhouse'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>300,'Arabic history lead is thin');
});

test('the Montazah leads carry no years, so the items own the timeline',()=>{
  for(const s of[a.history.en,a.history.ar,a.see.en,a.see.ar])assert.doesNotMatch(s,/\b1[6-9]\d\d\b|\b20\d\d\b/);
});

test('the history lead does not retell the item facts',()=>{
  assert.doesNotMatch(a.history.en,/Salamlek|Haramlek|Fuad|Abbas|summit/i);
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

test('the Haramlek year is reported both ways with no verdict',()=>{
  const h=itemTexts('history');
  assert.match(h,/in 1932/);
  assert.match(h,/gives the year as 1925/);
  assert.match(h,/Both years are here as their sources have them/);
  assert.doesNotMatch(h+/ /+itemTexts('see'),/sources disagree/i);
});

test('the ground area is reported both ways',()=>{
  const h=itemTexts('history');
  assert.match(h,/370 feddans/);
  assert.match(h,/300 acres, about 120 hectares/);
});

test('the two palaces are described as a museum and a hotel',()=>{
  const s=itemTexts('see');
  assert.match(s,/public museum of the Muhammad Ali dynasty/);
  assert.match(s,/Salamlek as an adjacent hotel/);
});

test('the beaches are named and counted',()=>{
  const s=itemTexts('see');
  for(const n of['Aida','Cleopatra','Venice','Semiramis','Helnan Palestine'])assert.ok(s.includes(n),'see copy misses '+n);
  assert.match(arAll('see'),/عايدة/);
});

test('the city framing places the park at the eastern end',()=>{
  const s=itemTexts('see')+' '+a.see.en;
  assert.match(s,/eastern end/);
  assert.match(s,/second largest city in Egypt/);
  assert.match(s,/bride of the Mediterranean/);
});

test('no prices or hours are stated as current',()=>{
  const all=itemTexts('history')+' '+itemTexts('see')+' '+a.see.en;
  assert.doesNotMatch(all,/EGP|ticket price|opening hours|entrance fee|per person|\d\d:\d\d/i);
});

test('the Arabic copy is clean of Latin, Cyrillic, hyphen ranges, tatweel and foreign letters',()=>{
  const all=[arAll('history'),arAll('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/[\u0400-\u04FF]/);
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/[\u06a9\u06cc\u06af]/);
  assert.doesNotMatch(all,/[٠-٩]/);
});

test('there is no profile or atlas entry for this place, so the blurb is the article lead',async()=>{
  assert.equal((atlas as any[]).some((p:any)=>p.id==='montazah'),false);
  const fs=await import('node:fs/promises');
  const prof=JSON.parse(await fs.readFile(new URL('../src/lib/encyclopedia/governorate-profiles.json',import.meta.url),'utf8'));
  const found=Object.values(prof).some((g:any)=>(g.key_places||[]).some((p:any)=>p.place_id==='montazah'));
  assert.equal(found,false);
});

test('reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-19');
});
