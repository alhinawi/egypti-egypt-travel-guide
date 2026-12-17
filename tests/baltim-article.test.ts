import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
const a=(articles as any)['baltim'];
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Baltim history runs from the name to the resort city',()=>{
  assert.equal(a.history.items.length,7);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['ancient egyptian','atoum','ptolemy','ibn mammati',"ibn al-ji'an",'1527','1813','barquq','ibn battuta','4,286','48,015','51,280','46,200','montreux','2007','4 november'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>350,'Arabic history lead is thin');
});

test('the Baltim leads carry no years, so the items own the timeline',()=>{
  for(const s of[a.history.en,a.history.ar,a.see.en,a.see.ar])assert.doesNotMatch(s,/\b1[6-9]\d\d\b|\b20\d\d\b/);
});

test('the history lead does not retell the item facts',()=>{
  assert.doesNotMatch(a.history.en,/Ramsar|Ibn|Ptolemy|cannon|1885|Montreux/i);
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

test('the name is given as three accounts with no verdict',()=>{
  const h=itemTexts('history');
  assert.match(h,/Ancient Egyptian tm\.t/);
  assert.match(h,/Atoum/);
  assert.match(h,/Ptolemy/);
  assert.match(h,/as each source has them/);
  assert.doesNotMatch(h,/sources disagree|the correct derivation/i);
});

test('the island count is given as each reference has it',()=>{
  const h=itemTexts('history');
  assert.match(h,/about 50 islands/);
  assert.match(h,/about 28/);
});

test('the town is built as two halves, lake and sea',()=>{
  assert.match(a.history.en,/comes in two pieces/);
  assert.match(a.see.en,/two halves/);
  const see=itemTexts('see');
  assert.match(see,/five kilometres north of Baltim town/);
  assert.match(see,/11 kilometres of shore and seven beaches/);
});

test('the seven-beach count and the six named beaches are both kept',()=>{
  const see=itemTexts('see');
  assert.match(see,/seven beaches/);
  for(const b of['Fanar','al-Nargis','al-Zahraa','al-Salam','al-Amal','al-Fayruz'])assert.ok(see.includes(b),'beach list misses '+b);
  assert.match(see,/as the reference has them/);
});

test('the national day is attributed to the district and the cannon to the paper',()=>{
  const h=itemTexts('history');
  assert.match(h,/4 November/);
  assert.match(h,/that paper's/);
});

test('no prices or hours are stated as current',()=>{
  const see=itemTexts('see');
  assert.doesNotMatch(see,/EGP|ticket price|opening hours|entrance fee|per person|\d\d:\d\d/i);
});

test('the Arabic copy is clean of Latin, hyphen ranges, tatweel and foreign letters',()=>{
  const all=[arAll('history'),arAll('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/[\u06a9\u06cc\u06af]/);
  assert.doesNotMatch(all,/[٠-٩]/);
});

test('the hero blurb matches the see lead in the atlas and the governorate profile',async()=>{
  const fs=await import('node:fs/promises');
  const atlas=JSON.parse(await fs.readFile(new URL('../src/lib/atlas-places.json',import.meta.url),'utf8'));
  const entry=atlas.find((p:any)=>p.id==='baltim');
  assert.equal(entry.description.en,a.see.en);
  assert.equal(entry.description.ar,a.see.ar);
  const prof=JSON.parse(await fs.readFile(new URL('../src/lib/encyclopedia/governorate-profiles.json',import.meta.url),'utf8'));
  const kp=prof['kafr-el-sheikh'].key_places.find((p:any)=>p.place_id==='baltim');
  assert.equal(kp.summary.en,a.see.en);
  assert.equal(kp.summary.ar,a.see.ar);
});

test('reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-17');
});
