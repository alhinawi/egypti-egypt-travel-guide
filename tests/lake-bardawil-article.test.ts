import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import atlas from'../src/lib/atlas-places.json';
const a=(articles as any)['lake-bardawil'];
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Bardawil history runs from the water to the fishery',()=>{
  assert.equal(a.history.items.length,6);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['saline lagoon','great bitter lake','sabkha','bir al-abd','30 kilometres','59,500','ram sar','9 september 1988','90 kilometres','700 square kilometres','3 metres','sandbar','playa','baldwin i','1118','pi-hahiroth','serbonian bog','canterbury mounted rifles','4,000 tons'])assert.ok(t.includes(s.replace('ram sar','ramsar')),'history copy misses '+s);
  assert.ok(a.history.ar.length>300,'Arabic history lead is thin');
});

test('the Bardawil leads carry no years, so the items own the timeline',()=>{
  for(const s of[a.history.en,a.history.ar,a.see.en,a.see.ar])assert.doesNotMatch(s,/\b1[6-9]\d\d\b|\b20\d\d\b/);
});

test('the history lead does not retell the item facts',()=>{
  assert.doesNotMatch(a.history.en,/Baldwin|Herodotus|Ramsar|fishery of|Canterbury/i);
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

test('the length, width and area are given both ways with no verdict',()=>{
  const h=itemTexts('history');
  assert.match(h,/about 30 kilometres long and 14 wide/);
  assert.match(h,/59,500 hectares/);
  assert.match(h,/about 90 kilometres long, about 22 wide/);
  assert.match(h,/700 square kilometres/);
  assert.match(h,/as their sources have them/);
  assert.doesNotMatch(h+/ /+itemTexts('see'),/sources disagree/i);
});

test('the older names are carried as suggestions',()=>{
  const h=itemTexts('history');
  assert.match(h,/Pi-Hahiroth/);
  assert.match(h,/Serbonian Bog/);
  assert.match(h,/as what those writers propose/);
});

test('the reserve boundaries are the practical map',()=>{
  const s=itemTexts('see');
  assert.match(s,/250 square kilometres/);
  assert.match(s,/Arish to Qantara highway/);
  assert.match(s,/the road is the boundary you drive along/);
});

test('the turtle mortality is stated without turning the place into a warning',()=>{
  const s=itemTexts('see');
  assert.match(s,/high mortality rate among sea turtles/);
  assert.match(s,/not a reason to stay away/);
});

test('the fishery is the living side and the emblem detail supports it',()=>{
  const s=itemTexts('see');
  assert.match(s,/2,000 to 3,000 tons/);
  assert.match(s,/governorate emblem/);
});

test('the expectation is set as a lagoon to look at',()=>{
  const s=itemTexts('see')+' '+a.see.en;
  assert.match(s,/a lagoon you look at, not one you swim in/);
  assert.match(s,/stop on the north Sinai road/);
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
  assert.doesNotMatch(all,/[\u06a9\u06cc\u06af]/);
  assert.doesNotMatch(all,/[٠-٩]/);
});

test('the hero blurb matches the see lead in the north-sinai profile and the atlas entry',async()=>{
  const fs=await import('node:fs/promises');
  const prof=JSON.parse(await fs.readFile(new URL('../src/lib/encyclopedia/governorate-profiles.json',import.meta.url),'utf8'));
  const kp=prof['north-sinai'].key_places.find((p:any)=>p.place_id==='lake-bardawil');
  assert.equal(kp.summary.en,a.see.en);
  assert.equal(kp.summary.ar,a.see.ar);
  const at=(atlas as any[]).find((p:any)=>p.id==='lake-bardawil');
  assert.equal(at.description.en,a.see.en);
  assert.equal(at.description.ar,a.see.ar);
});

test('reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-19');
});
