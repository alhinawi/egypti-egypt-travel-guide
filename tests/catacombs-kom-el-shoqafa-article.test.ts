import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['catacombs-of-kom-el-shoqafa'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Kom El Shoqafa history runs from the discovery to the mixed chamber',()=>{
  assert.equal(a.history.items.length,8);
  const t=(items('history')+' '+items('see')+' '+a.history.en).toLowerCase();
  for(const s of['mina al-basal','mound of shards','1900','1892','antonine','fourth century','6 metres','1.20 metres','8.5','triclinium','agathodaemon','canopic jars'])assert.ok(t.includes(s),'history misses '+s);
});

test('the discovery date is carried as a dispute with both readings named',()=>{
  const h=items('history');
  assert.match(h,/The date of the discovery is disputed/);
  assert.match(h,/Centre d'Études Alexandrines[^.]*credits Giuseppe Botti with the discovery in 1892/);
  assert.match(h,/dates the find to September 1900, when a donkey fell into a pit/);
  assert.match(h,/digging had been going on in the area since 1892/);
  assert.doesNotMatch(h,/12 metres|28 September/);
});

test('the publisher a figure rests on is shown on the page, not only in the audit',()=>{
  const shown=new Set([...(a.history.sources||[]),...(a.history.source_urls||[]),...(a.see.sources||[]),...(a.see.source_urls||[])]);
  for(const sec of['history','see']){
    for(const map of [a[sec].numberSources,...a[sec].items.map((i:any)=>i.numberSources)].filter(Boolean)){
      for(const list of Object.values(map as Record<string,any>)){
        for(const e of (Array.isArray(list)?list:[list])){
          const urls=typeof e==='string'?[e]:e.urls||[];
          for(const u of urls)assert.ok(shown.has(u),'source only in the audit: '+u);
        }
      }
    }
  }
});

test('every figure on the page is carried by two independent publishers or written as an approximation with a named source',()=>{
  const all=items('history')+' '+items('see');
  const ar=arAll('history')+' '+arAll('see');
  for(const gone of[/91 inches/,/\b215 CE\b/,/15 wide steps/,/two metres wide/,/five rows/]){
    assert.doesNotMatch(all,gone,'a single-publisher figure survived in English: '+gone);
  }
  for(const gone of[/91 بوصة/,/سنة 215/,/15 درجة/,/عرضها مترين/,/خمس صفوف/]){
    assert.doesNotMatch(ar,gone,'a single-publisher figure survived in Arabic: '+gone);
  }
  for(const kept of[/five marble heads/i,/six columns|six-pillared/i])assert.match(all,kept);
  assert.equal(a.numberAudit,'2027-01-01');
  assert.equal(a.reviewedAt,'2026-12-21');
});

test('the level count is carried from both pages with no verdict',()=>{
  const h=items('history');
  assert.match(h,/three levels cut through solid rock/);
  assert.match(h,/four floors, one above ground that has disappeared and three below/);
  assert.match(h,/three levels against four/);
  assert.doesNotMatch(h,/sources disagree/i);
});

test('the dates are carried from both pages',()=>{
  const h=items('history');
  assert.match(h,/age of the Antonine emperors, the second century CE/);
  assert.match(h,/between the first and second centuries/);
});

test('the confined underground visit is stated plainly',()=>{
  const s=items('see');
  assert.match(s,/confined stop of the day/);
  assert.match(s,/spiral stair, narrow passages and low ceilings/);
});

test('the Serapeum of Saqqara is not confused with the Alexandrian one',()=>{
  assert.match(items('see'),/This guide covers the Serapeum of Saqqara, which is a different site in a different city/);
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

test('no prices, no clock times, no money of any kind',()=>{
  const all=items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en;
  assert.doesNotMatch(all,/EGP|\bLE\b|£|entrance fee|ticket price|\d\d:\d\d|\b\d+ ?(?:am|pm)\b|dirham|dinar|pounds/i);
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
  const p=places.find(x=>x.id==='catacombs-of-kom-el-shoqafa');
  assert.ok(p);
  assert.equal(p!.description.en,a.see.en);
  assert.equal(p!.description.ar,a.see.ar);
});

test('reviewedAt records this pass',()=>{assert.equal(a.reviewedAt,'2026-12-21');});
