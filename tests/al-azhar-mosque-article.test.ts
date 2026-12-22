import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['al-azhar-mosque'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arItems=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Azhar history runs from the foundation to the modern institution',()=>{
  assert.equal(a.history.items.length,10);
  const t=(items('history')+' '+items('see')+' '+a.history.en).toLowerCase();
  for(const s of['jawhar al-siqilli','4 april 970','22 june 972','al-mansuriyya','al-qahira','al-zahra','al-qusur al-zahira','975','988','989','35 scholars','45 scholars','saladin','1171','baibars','16 january 1266','1302','1309','1332','1397','1424','qaytbay','qansuh al-ghuri','1517','selim i','katkhuda','1749','bab al-muzayinin','bab al-sa\'ayida'.replace("\\'","'"),'bab al-shurba','21 october 1798','kleber','1801','1809','umar makram','1930','1961','al-qarawiyyin','15,600','20,000'])assert.ok(t.includes(s),'history misses '+s);
});

test('the location and the working-institution frame are stated first',()=>{
  const h=items('history');
  assert.match(h,/historic core of Cairo/);
  assert.match(h,/mosque built for a congregation, not a hall to be toured/);
  assert.match(h,/15,600 square metres with a capacity of 20,000/);
});

test('the name is carried as a theory on both pages',()=>{
  const h=items('history');
  assert.match(h,/not confirmed in any Arabic source/);
  assert.match(h,/al-Qusur al-Zahira/);
});

test('the scholar count contradicts itself on one page and all three figures stay',()=>{
  const h=items('history');
  assert.match(h,/35 scholars hired in 989/);
  assert.match(h,/45 scholars hired the year before/);
  assert.match(h,/thirty-five men/);
  assert.match(h,/the same page disagrees with itself/);
});

test('the French chapter is recorded with the mosque at its centre',()=>{
  const h=items('history');
  assert.match(h,/21 October 1798/);
  assert.match(h,/Suleiman al-Halabi/);
  assert.match(h,/doors bolted until the Ottoman and British arrival in August 1801/);
});

test('the visit is framed around prayer and classes',()=>{
  const s=items('see');
  assert.match(s,/This is a working mosque and the seat of the Grand Imam/);
  assert.match(s,/check the current position/);
  assert.match(s,/separate pages for both/);
});

test('every history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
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
  const p=places.find(x=>x.id==='al-azhar-mosque');
  assert.ok(p);
  assert.equal(p!.description.en,a.see.en);
  assert.equal(p!.description.ar,a.see.ar);
});

test('reviewedAt records this pass',()=>{assert.equal(a.reviewedAt,'2026-12-22');});
