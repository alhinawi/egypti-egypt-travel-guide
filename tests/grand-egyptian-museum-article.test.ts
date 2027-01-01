import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['grand-egyptian-museum'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the GEM history runs from 1992 to the opening',()=>{
  assert.equal(a.history.items.length,8);
  const t=(items('history')+' '+a.history.en).toLowerCase();
  for(const s of['1992','1 november 2025','5,398','10,000 square metres','11 metres','4,600 years'])assert.ok(t.includes(s),'history misses '+s);
});

test('the opening is described as phased, with only the date two publishers carry',()=>{
  const h=items('history');
  assert.match(h,/The opening came in stages, and the sequence matters/);
  assert.match(h,/announced the date and postponed it more than once/);
  assert.match(h,/inaugurated on 1 November 2025/);
  assert.doesNotMatch(h,/4 November|15 October 2025|3 July 2025|6 August 2025|October 2024/,'the postponement chain rests on one publisher');
});

test('the construction cost is not on the page',()=>{
  const all=items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en;
  assert.doesNotMatch(all,/billion|million dollars|JICA/i);
});

test('the Tutankhamun hall size is reported as a disagreement with no figure printed',()=>{
  const h=items('history');
  assert.match(h,/give different figures for the same two halls/);
  assert.match(h,/No figure is printed here for that reason/);
  assert.doesNotMatch(h,/7,500|7,000 square/,'both hall figures rest on one publisher');
});

test('the tunnel length and the centre depth are reported without figures',()=>{
  const h=items('history');
  assert.match(h,/disagree on the tunnel that connects the centre to the museum and on how deep the centre sits/);
  assert.doesNotMatch(h,/200 metres|300 metres|32,000|10 metres below/,'the tunnel and depth figures rest on one publisher');
});

test('the site area is the one two publishers give',()=>{
  const h=items('history');
  assert.match(h,/500,000 square metres/);
  assert.doesNotMatch(h,/167,000|81,000|45,000|117 feddans|5 million visitors|2 kilometres/,'the other areas and the visitor forecast rest on one publisher');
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

test('reviewedAt records this pass and the number audit is on',()=>{
  assert.equal(a.reviewedAt,'2026-12-21');
  assert.equal(a.numberAudit,'2027-01-01');
});

test('the figures this pass dropped stay out of both languages',()=>{
  const all=items('history')+' '+items('see')+' '+arAll('history')+' '+arAll('see');
  assert.doesNotMatch(all,/110 kilograms|83 tons|19 laboratories|6,000 square metres|5,000 square metres|18,000|1.5 million|4,000 visitors/,'a dropped figure is back');
  assert.doesNotMatch(all,/2021|2024/,'the move and the children museum dates rest on one publisher');
});
