import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['luxor-museum'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arItems=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Luxor Museum history runs from the 1962 plans to the 2004 extension',()=>{
  assert.equal(a.history.items.length,6);
  const t=(items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en).toLowerCase();
  for(const s of['corniche','east bank','1962','mahmud el hakim','1972 and 1975','1975','valery giscard','egyptian museum in cairo','26 new kingdom statues','1989','luxor statue cache','ahmose i','ramesses i','march 2004','akhenaten','karnak','dahamsha','kamose','2.3 metres','2.49','1.3 metres','sobek','amenhotep son of hapu','seti i','tuya','talatat'])assert.ok(t.includes(s),'history misses '+s);
});

test('the museum is framed as the deliberate opposite of the Cairo museum',()=>{
  const h=items('history');
  assert.match(h,/The idea was to be the opposite of the Egyptian Museum in Cairo/);
  assert.match(h,/could not be compared with the Cairo museum/);
  assert.match(h,/Read the restraint as the exhibit/);
});

test('the 2004 Akhenaten addition carries both readings',()=>{
  const h=items('history');
  assert.match(h,/a reconstruction of one of the walls of his temple at Karnak/);
  assert.match(h,/a large gallery for restoring the walls/);
  assert.match(h,/A reconstruction of a wall and a gallery for restoring walls are not the same thing/);
  assert.match(h,/both readings stay here/);
});

test('the 1989 cache is explained as one deposit, not a royal gallery',()=>{
  const h=items('history');
  assert.match(h,/A cache like that is a burial of objects taken out of use/);
  assert.match(h,/one deposit, made at one moment/);
});

test('the visit is framed around findspots and an indoor hour',()=>{
  const s=items('see');
  assert.match(items('history'),/Do the museum after Karnak and Luxor Temple, not before/);
  assert.match(s,/check the current position/);
  assert.match(s,/The Kamose stela is the piece to start with/);
});

test('every history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    assert.equal(a[k].items.length,k==='history'?6:5);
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
  const p=places.find(x=>x.id==='luxor-museum');
  assert.ok(p);
  assert.equal(p!.description.en,a.see.en);
  assert.equal(p!.description.ar,a.see.ar);
});

test('reviewedAt records this pass',()=>{assert.equal(a.reviewedAt,'2026-12-23');});
