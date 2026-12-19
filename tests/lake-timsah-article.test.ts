import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import atlas from'../src/lib/atlas-places.json';
const a=(articles as any)['lake-timsah'];
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Lake Timsah history runs from the fault basin to the canal diggers',()=>{
  assert.equal(a.history.items.length,6);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['14 square kilometres','80 million cubic metres','0.91 metres','four salt lakes','bitter lakes region','northern terminus of the red sea','senusret iii','necho ii','darius i','al-mansur','10,000 workers','3,000 labourers','18,000 men','1864','4 march 1863','november 1854','wadi tumilat'])assert.ok(t.includes(s),'history copy misses '+s);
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

test('the size and depth are given from both references',()=>{
  const h=itemTexts('history');
  assert.match(h,/14 square kilometres/);
  assert.match(h,/80 million cubic metres/);
  assert.match(h,/depth does not exceed one metre/);
});

test('the canal-digging claim is carried with both claimants and no verdict',()=>{
  const h=itemTexts('history');
  assert.match(h,/expanded by Darius I/);
  assert.match(h,/Necho II/);
  assert.match(h,/al-Mansur/);
  assert.doesNotMatch(h+' '+itemTexts('see'),/sources disagree/i);
});

test('the digging is carried with its labour, including the forced labour',()=>{
  const h=itemTexts('history');
  assert.match(h,/forced labour expanding the workforce to 18,000 men/);
  assert.match(h,/until Ismail Pasha outlawed it in 1864/);
  assert.match(h,/3,000 labourers dug the Ismailia Canal from the Nile/);
});

test('the 1800 flood is tied to the Bitter Lakes',()=>{
  assert.match(itemTexts('history'),/pushed water south into the Bitter Lakes about 14 kilometres away/);
});

test('the beaches are named, not implied',()=>{
  const s=itemTexts('see');
  for(const b of['Moslem Youth','Fayrouz','Melaha','Bahary','Taawen'])assert.ok(s.includes(b),'beach missing '+b);
});

test('the salinity is given with the Aswan date and the El-Gamil outlet',()=>{
  const s=itemTexts('see');
  assert.match(s,/El-Gamil outlet/);
  assert.match(s,/Aswan High Dam interrupted those flows in 1966/);
});

test('the pollution is stated and the lake is not sold as a swimming spot',()=>{
  const s=itemTexts('see')+' '+a.see.en;
  assert.match(s,/unfit for swimming/);
  assert.match(s,/about 20 drains/);
  assert.match(s,/places to sit rather than to swim/);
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

test('the hero blurb matches the see lead in the ismailia profile and the atlas entry',async()=>{
  const fs=await import('node:fs/promises');
  const prof=JSON.parse(await fs.readFile(new URL('../src/lib/encyclopedia/governorate-profiles.json',import.meta.url),'utf8'));
  const kp=prof['ismailia'].key_places.find((p:any)=>p.place_id==='lake-timsah');
  assert.equal(kp.summary.en,a.see.en);
  assert.equal(kp.summary.ar,a.see.ar);
  const at=(atlas as any[]).find((p:any)=>p.id==='lake-timsah');
  assert.equal(at.description.en,a.see.en);
  assert.equal(at.description.ar,a.see.ar);
});

test('reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-19');
});
