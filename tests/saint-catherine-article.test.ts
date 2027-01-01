import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places,inCategory}from'../src/lib/data';
const a=(articles as any)['saint-catherine-s-monastery'];
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Saint Catherine history runs from Justinian to the 2025 ruling',()=>{
  assert.equal(a.history.items.length,9);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['548 to 565','justinian','2002','954','egeriae','burning bush','well of moses','eleventh century','seventh century','king post truss','fatimid','1106','felix fabri','guinness','codex sinaiticus','1844','1859','1933','british library','april 2017','may 2025','great transfiguration','symeon vi'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>300,'Arabic history lead is thin');
});

test('the history leads carry no years, so the items own the timeline',()=>{
  for(const s of[a.history.en,a.history.ar])assert.doesNotMatch(s,/\b1[6-9]\d\d\b|\b20\d\d\b/);
});

test('every history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      assert.ok(i.text.en&&i.text.ar&&i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
  for(const u of a.history.sources)assert.ok(u.startsWith('https://'));
  for(const u of a.see.sources)assert.ok(u.startsWith('https://'));
});

test('the religious traditions are carried as traditions, never as record',()=>{
  const h=itemTexts('history')+' '+a.history.en;
  assert.match(h,/the copy carries them as traditions/);
  assert.match(h,/Moses is said to have seen the bush/);
  assert.match(h,/is said to be that bush/);
  assert.match(h,/the copy gives them as the reference has them/);
});

test('the two dates for Catherine are given with no verdict',()=>{
  const h=itemTexts('history');
  assert.match(h,/it puts her birth in Alexandria/);
  assert.match(h,/three centuries after her death/);
  assert.match(h,/eleventh century/);
  assert.doesNotMatch(h,/sources disagree/i);
});

test('the 2025 court case is attributed and left open',()=>{
  const h=itemTexts('history');
  assert.match(h,/Ismailia Court of Appeal/);
  assert.match(h,/the court issued a final verdict/);
});

test('the Codex is placed in London, so the visitor is not misled',()=>{
  const s=itemTexts('see');
  assert.match(s,/the famous manuscript left in the nineteenth century and is now in the British Library in London/);
  assert.match(s,/do not come expecting to see it/);
});

test('the visitor is told to check the current position and no security advice is invented',()=>{
  const s=itemTexts('see')+' '+a.see.en;
  assert.match(s,/Check the current position on visiting/);
  assert.doesNotMatch(s,/safe|dangerous|avoid travel|security situation/i);
});

test('no prices or hours are stated as current',()=>{
  const all=itemTexts('history')+' '+itemTexts('see')+' '+a.see.en;
  assert.doesNotMatch(all,/EGP|ticket price|opening hours|entrance fee|per person|\d\d:\d\d|\bLE\b/i);
});

test('the Arabic copy is clean of Latin, Cyrillic, question marks, hyphen ranges and tatweel',()=>{
  const all=[arAll('history'),arAll('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/[\u0400-\u04FF]/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/[٠-٩]/);
});

test('the hero blurb matches the see lead in the profile and the catalogue',()=>{
  const p=places.find(x=>x.id==='saint-catherine-s-monastery');
  assert.ok(p);
  assert.equal(p!.description.en,a.see.en);
  assert.equal(p!.description.ar,a.see.ar);
});

test('the place keeps culture and carries religious',()=>{
  const p=places.find(x=>x.id==='saint-catherine-s-monastery');
  assert.ok(inCategory(p!,'culture'));
  assert.ok(inCategory(p!,'religious'));
});

test('reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-26');
});

test('every numbered item outside the leftovers list rests on two independent sites',()=>{
  const sites=(urls:string[])=>{const hosts=new Set<string>();for(const u of urls){let h:string;try{h=new URL(u).hostname.replace(/^www\./,'')}catch{continue}hosts.add(/(^|\.)wikipedia\.org$/.test(h)?'wikipedia':h)}return [...hosts]};
  for(const k of['history','see']){
    for(const [i,it] of a[k].items.entries()){
      if(!/[0-9]/.test(it.text.en))continue;
      if(k==='history'&&i===6)continue; // 1505 sacking and Baumgarten 1507: logged in docs/qa/single-source-leftovers.md
      assert.ok(sites(it.source_urls).length>=2,k+' item '+i+' on one site');
    }
  }
});

test('Saint Catherine drops the years and distances one publisher carried',()=>{
  const h=a.history.items.map((i:any)=>i.text.en+' '+i.text.ar).join(' ');
  assert.doesNotMatch(h,/1505|1507/,'the sack year and the Baumgarten visit rest on one publisher');
  assert.doesNotMatch(h,/1869|2003/,'the donation act and its discovery rest on one publisher');
  const s1=a.see.items.map((i:any)=>i.text.en+' '+i.text.ar).join(' ');
  assert.doesNotMatch(s1,/two kilometres|kilometre west|kilometre south|كيلومترين|كيلومتر غرب|كيلومتر جنوب/,'the peak distances rest on one publisher');
  assert.ok((a.history.items[0].numberSources||{})['548'],'the Justinian pair is declared');
  assert.ok((a.see.items[3].numberSources||{})['1106'],'the mosque year is declared');
});
