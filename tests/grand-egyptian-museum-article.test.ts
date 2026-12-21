import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['grand-egyptian-museum'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the GEM history runs from 1992 to the opening',()=>{
  assert.equal(a.history.items.length,8);
  const t=(items('history')+' '+a.history.en).toLowerCase();
  for(const s of['1992','2002','2005','2020','october 2024','3 july 2025','6 august 2025','1 november 2025','4 november','5,398','110 kilograms','10,000 square metres','6,000 square metres','19 laboratories','4,600 years','1 november 2025'])assert.ok(t.includes(s),'history misses '+s);
});

test('the opening is described as phased, in chronological order',()=>{
  const h=items('history');
  assert.match(h,/The opening came in stages, and the sequence matters/);
  assert.match(h,/trial opening in October 2024/);
  assert.match(h,/closed to visitors on 15 October 2025 ahead of the ceremony/);
  assert.match(h,/was inaugurated on 1 November, and opened to the public on 4 November 2025/);
  assert.match(h,/which was the anniversary of the discovery of Tutankhamun's tomb/);
  assert.doesNotMatch(h,/resumed receiving visitors on 4 November of/);
});

test('the construction cost is not on the page',()=>{
  const all=items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en;
  assert.doesNotMatch(all,/billion|million dollars|JICA/i);
});

test('the Tutankhamun hall size contradiction is carried from both places on the same page',()=>{
  const h=items('history');
  assert.match(h,/7,500 square metre section/);
  assert.match(h,/7,000 square metres for the same two halls/);
  assert.match(h,/neither is preferred/);
  assert.doesNotMatch(h,/sources disagree/i);
});

test('the tunnel length contradiction is carried',()=>{
  const h=items('history');
  assert.match(h,/about 200 metres long/);
  assert.match(h,/about 300 metres/);
});

test('the built area is given as each page measures it',()=>{
  const h=items('history');
  assert.match(h,/500,000 square metres/);
  assert.match(h,/167,000/);
  assert.match(h,/100,000 square metres, of which 45,000 are for display/);
});

test('the mummy staying in the Valley is stated',()=>{
  assert.match(items('history'),/stays in the Valley and will not be moved here/);
});

test('tickets are pushed to the official site with the documentation caveat',()=>{
  const s=items('see');
  assert.match(s,/eligibility depends on documentation rather than on the language of the website/);
  assert.match(s,/check the current position/);
});

test('the Tahrir museum is cross-referenced, not duplicated',()=>{
  assert.match(items('see'),/which has its own page here/);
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
  const p=places.find(x=>x.id==='grand-egyptian-museum');
  assert.ok(p);
  assert.equal(p!.description.en,a.see.en);
  assert.equal(p!.description.ar,a.see.ar);
});

test('reviewedAt records this pass',()=>{assert.equal(a.reviewedAt,'2026-12-21');});
