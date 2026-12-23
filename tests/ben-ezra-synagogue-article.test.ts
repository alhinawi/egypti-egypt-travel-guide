import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['ben-ezra-synagogue'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arItems=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Ben Ezra history runs from the founding to the 2023 reopening',()=>{
  assert.equal(a.history.items.length,9);
  const t=(items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en).toLowerCase();
  for(const s of['fustat','ezra the scribe','synagogue of the levantines','geniza synagogue','882','pre-islamic','al-hakim','1012','al-zahir','1025 and 1040','850 years','400,000','jacob saphir','1874','elkan nathan adler','1896','solomon schechter','d\'hulst','55 days','16 sacks','bodleian','1898','cambridge university library','maimonides','1168','1204','1171','amalric','1488','1880s','1890s','1890','1991','canadian centre for architecture','drop of milk association','31 august 2023','mostafa madbouly','december 2023','17 metres by 11.3'])assert.ok(t.includes(s),'history misses '+s);
});

test('the building is framed as a museum before anything else',()=>{
  const h=items('history');
  assert.match(h,/It is no longer a synagogue in use/);
  assert.match(h,/no longer in religious use/);
  assert.match(h,/80,000 people in the 1920s/);
});

test('the 882 sale is disputed between the two pages and both readings stay',()=>{
  const h=items('history');
  assert.match(h,/the two pages disagree about what the 882 sale was/);
  assert.match(h,/modern scholars agree that sale went to a rival congregation/);
  assert.match(h,/The Arabic page, following al-Maqrizi, records the opposite reading/);
  assert.match(h,/Both readings are carried and neither is settled here/);
});

test('the geniza is explained before its dispersal is told',()=>{
  const h=items('history');
  assert.match(h,/A geniza is a storeroom where papers carrying the name of God are kept/);
  assert.match(h,/none of it is here/);
});

test('the reported 2023 tension is carried as reported with no verdict',()=>{
  const h=items('history');
  assert.match(h,/tension was reported between the remaining Jews and the authority/);
  assert.match(h,/carried as reported, with no verdict/);
});

test('the visit is framed around the room, not the manuscripts',()=>{
  const s=items('see');
  assert.match(s,/The manuscripts are in Cambridge/);
  assert.match(s,/rather than a display case here/);
  assert.match(s,/check the current position/);
  assert.match(s,/The plan is two floors/);
});

test('every history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    assert.equal(a[k].items.length,k==='history'?9:6);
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
  const p=places.find(x=>x.id==='ben-ezra-synagogue');
  assert.ok(p);
  assert.equal(p!.description.en,a.see.en);
  assert.equal(p!.description.ar,a.see.ar);
});

test('reviewedAt records this pass',()=>{assert.equal(a.reviewedAt,'2026-12-23');});
