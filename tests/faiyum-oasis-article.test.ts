import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import atlas from'../src/lib/atlas-places.json';
const a=(articles as any)['faiyum-oasis'];
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Faiyum history runs from the erosion to the modern numbers',()=>{
  assert.equal(a.history.items.length,8);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['erosion','dip north','narmer','bahr yussefs','twelfth dynasty','atef-pehu','shedyt','crocodilopolis','arsinoe','breadbaskets','sobek','bakchias','encaustic','karanis'])assert.ok(t.includes(s.replace('bahr yussefs','bahr yussef')),'history copy misses '+s);
  assert.ok(a.history.ar.length>320,'Arabic history lead is thin');
});

test('the Faiyum leads carry no years, so the items own the timeline',()=>{
  for(const s of[a.history.en,a.history.ar,a.see.en,a.see.ar])assert.doesNotMatch(s,/\b1[6-9]\d\d\b|\b20\d\d\b/);
});

test('the history lead does not retell the item facts',()=>{
  assert.doesNotMatch(a.history.en,/Sobek|Bahr Yussef|Crocodilopolis|Karanis|2300/i);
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

test('the basin size is given both ways with no verdict',()=>{
  const h=itemTexts('history');
  assert.match(h,/do not agree on a single figure/);
  assert.doesNotMatch(h+/ /+itemTexts('see'),/sources disagree/i);
});

test('the Arsinoe renaming is flagged as the reference flags it',()=>{
  assert.match(itemTexts('history'),/marked in the reference as needing a source/);
});

test('the lake and the canal carry the numbers that explain the basin',()=>{
  const s=itemTexts('see');
  assert.match(s,/canal running from El Lahun/);
  assert.match(s,/Lahun gap/);
  assert.match(s,/45 metres below sea level/);
  assert.match(s,/freshwater in prehistory/);
});

test('the town is placed at the edge and the living facts stay with it',()=>{
  const s=itemTexts('see');
  assert.match(s,/south-eastern edge/);
  assert.match(s,/where people actually live/);
  assert.match(s,/the basin is not a site you enter/);
});

test('Karanis is given with the redevelopment warning',()=>{
  const s=itemTexts('see');
  assert.match(s,/best-preserved sites of the late Roman Empire/);
  assert.match(s,/recent redevelopment has greatly reduced the archaeological features/);
});

test('the escarpments are named without heights the sources do not agree on',()=>{
  const s=itemTexts('see');
  for(const n of['Alouh Hayalla','Qarat al-Gindi','Qarat al-Harsha','Qarat al-Faras','Gebel Qatrani','Qasr al-Sagha'])assert.ok(s.includes(n),'see copy misses '+n);
  const rim=a.see.items[5].text.en;
  assert.doesNotMatch(rim,/\d+ metres|\d+ kilometres/, 'the escarpment item still carries a height or a distance');
});

test('the neighbouring places are pointed at, not duplicated',()=>{
  const s=itemTexts('see');
  assert.match(s,/Wadi al-Hitan and Wadi el-Rayan have their own entries/);
});

test('no prices or hours are stated as current',()=>{
  const all=itemTexts('history')+' '+itemTexts('see')+' '+a.see.en;
  assert.doesNotMatch(all,/EGP|ticket price|opening hours|entrance fee|per person|\d\d:\d\d/i);
});

test('the Arabic copy is clean of Latin, hyphen ranges, tatweel and foreign letters',()=>{
  const all=[arAll('history'),arAll('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/[\u06a9\u06cc\u06af]/);
  assert.doesNotMatch(all,/[٠-٩]/);
});

test('the hero blurb matches the see lead in the fayoum profile and the atlas entry',async()=>{
  const fs=await import('node:fs/promises');
  const prof=JSON.parse(await fs.readFile(new URL('../src/lib/encyclopedia/governorate-profiles.json',import.meta.url),'utf8'));
  const kp=prof['fayoum'].key_places.find((p:any)=>p.place_id==='faiyum-oasis');
  assert.equal(kp.summary.en,a.see.en);
  assert.equal(kp.summary.ar,a.see.ar);
  const at=(atlas as any[]).find((p:any)=>p.id==='faiyum-oasis');
  assert.equal(at.description.en,a.see.en);
  assert.equal(at.description.ar,a.see.ar);
});

test('reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-28');
  assert.equal(a.numberAudit,'2026-12-28');
});

test('the Faiyum keeps the same figures in both languages',()=>{
  const digits=(t:string)=>[...new Set(String(t).match(/\b\d[\d,.]*/g)||[])].map(x=>x.replace(/,/g,'')).sort();
  for(const k of['history','see'])for(const i of a[k].items){
    assert.deepEqual(digits(i.text.en),digits(i.text.ar),k+' item figures differ between languages');
  }
});
