import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['saqqara'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Saqqara history runs from the First Dynasty to the 2018 finds',()=>{
  assert.equal(a.history.items.length,8);
  const t=(items('history')+' '+a.history.en).toLowerCase();
  for(const s of['1979','abusir','dahshur','hotepsekhemwy','gisr el-mudir','imhotep','jean-philippe lauer','unas','pyramid texts','horemheb','khaemweset','mariette','1851','lepsius','quibell','eight million'])assert.ok(t.includes(s),'history misses '+s);
});

test('the Gisr el-Mudir attribution is carried from both pages',()=>{
  const h=items('history');
  assert.match(h,/may be Khasekhemwy's or Nynetjer's/);
  assert.match(h,/the Arabic reference assigns it to Khasekhemwy/);
});

test('the site is placed against the villages and the neighbouring fields',()=>{
  const all=items('history')+' '+items('see');
  assert.match(all,/between Abusir to the north and Dahshur to the south/);
  assert.match(all,/Badrashin markaz/);
  assert.match(all,/records the village's population in the national census/);
});

test('the excavation rotation is stated, so nobody plans around one tomb',()=>{
  assert.match(items('see'),/the tombs that are open rotate as missions work/);
  assert.match(items('see'),/Check the current position on what is open/);
});

test('the movable art that left the country is named',()=>{
  const s=items('see');
  assert.match(s,/Sheikh el-Balad/);
  assert.match(s,/Metropolitan Museum in New York/);
  assert.match(items('history'),/Leiden and the British Museum/);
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
  const p=places.find(x=>x.id==='saqqara');
  assert.ok(p);
  assert.equal(p!.description.en,a.see.en);
  assert.equal(p!.description.ar,a.see.ar);
});

test('reviewedAt records this pass',()=>{assert.equal(a.reviewedAt,'2026-12-26');});

test('Saqqara carries no Cairo distance, because the two sources disagree past rounding',()=>{
  const h=a.history.en+' '+a.see.items.map((i:any)=>i.text.en).join(' ');
  assert.doesNotMatch(h,/30 kilometres|40 kilometres/);
  assert.doesNotMatch(a.history.ar,/30 كيلومتر|40 كيلومتر/);
  assert.match(h,/south of Cairo/);
});
