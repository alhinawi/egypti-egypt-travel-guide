import{test}from'node:test';import assert from'node:assert/strict';import{readFileSync}from'node:fs';import articles from'../src/lib/encyclopedia/articles.json';
const a=(articles as any).hawara;
const hEn:string=a.history.en,hAr:string=a.history.ar,seeEn:string=a.see.en,seeAr:string=a.see.ar;
test('the Hawara history is three paragraphs that build the story',()=>{assert.equal(hEn.split('\n\n').length,3);assert.equal(hAr.split('\n\n').length,3);assert.ok(hEn.length>1400);assert.ok(hAr.length>1100);for(const w of['Amenemhat III','twelfth dynasty','Dahshur','Neferuptah','Herodotus','Strabo','Diodorus Siculus','Ptolemy II','Fayum portraits'])assert.ok(hEn.includes(w),'missing '+w)});
test('the pyramid is described as a stripped shell, not a standing monument',()=>{assert.match(hEn,/eroded mudbrick mound/);assert.match(hEn,/foundation bed/);assert.match(hAr,/تل من الطوب المأكول/)});
test('every history and see item is bilingual and carries its own sources',()=>{for(const i of [...a.history.items,...a.see.items]){assert.ok(i.text.en&&i.text.ar,'item missing a language');assert.ok(i.text.en.length>120&&i.text.ar.length>120,'item too thin');assert.ok(i.source_urls.length>=1);assert.ok(i.source_urls.every((s:string)=>s.startsWith('https://')))}assert.equal(a.history.items.length,5);assert.equal(a.see.items.length,6);assert.match(seeEn,/mudbrick mound/)});
test('the labyrinth identification names who says what and stays unsettled, on the page',()=>{const n=a.see.items[1].note;assert.ok(n?.en&&n?.ar,'the doubt must stay visible as a note');assert.match(n.en,/not something the site itself proves/);assert.match(n.en,/Diodorus Siculus/);assert.match(n.en,/no historical basis/);assert.match(n.ar,/ديودوروس الصقلي/);for(const lang of['en','ar']){const html=readFileSync(`out/${lang}/places/hawara/index.html`,'utf8').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ');assert.ok(html.includes(n[lang].slice(0,50)),`${lang}: the labyrinth note is not rendered on the page`)} });
test('the open trapdoors are Petrie\'s three explanations, none of them chosen, on the page',()=>{const n=a.see.items[2].note;assert.ok(n?.en&&n?.ar);assert.match(n.en,/Petrie found the trapdoors never slid into place/);assert.match(n.en,/settled on none/);for(const lang of['en','ar']){const html=readFileSync(`out/${lang}/places/hawara/index.html`,'utf8').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ');assert.ok(html.includes(n[lang].slice(0,50)),`${lang}: the trapdoor note is not rendered on the page`)} });
test('the flooded entrance is explained by the canal, not left as a closure',()=>{assert.match(a.see.items[4].text.en,/Abdul Wahbi canal/);assert.match(a.see.items[4].text.en,/not a closure notice/)});
test('no current-visit logistics are claimed',()=>{const all=[hEn,seeEn,...a.history.items.map((i:any)=>i.text.en),...a.see.items.map((i:any)=>i.text.en)].join(' ');assert.doesNotMatch(all,/ticket|opening hours|entrance fee|EGP|guided tour|price|open daily/i)});
test('the Arabic copy is Egyptian, Latin free, tatweel free and hyphen free',()=>{const all=[hAr,seeAr,...a.history.items.map((i:any)=>i.text.ar+(i.note?i.note.ar:'')),...a.see.items.map((i:any)=>i.text.ar+(i.note?i.note.ar:''))].join(' ');assert.doesNotMatch(all,/[A-Za-z]{2,}/);assert.ok(!all.includes('\u0640'));assert.doesNotMatch(all,/\d-|-\d/);for(const bad of['بغرضه','بوظيفته','في إطار','بشكل متعمد','بصورة'])assert.ok(!all.includes(bad),'calque: '+bad)});
test('every source is https and the article records its review date',()=>{assert.ok(a.history.source_urls.every((s:string)=>s.startsWith('https://')));assert.ok(a.see.source_urls.every((s:string)=>s.startsWith('https://')));assert.equal(a.reviewedAt,'2026-12-28');assert.equal(a.numberAudit,'2026-12-28')});

test('the Arabic carries every number the English carries, item by item',()=>{
  const nums=(t:string)=>new Set((t.match(/\d[\d,.]*/g)||[]).map(x=>x.replace(/[.,]$/,'')));
  for(const k of['history','see']){
    assert.deepEqual([...nums(a[k].en)].sort(),[...nums(a[k].ar)].sort(),k+' lead numbers differ between languages');
    for(const i of a[k].items){
      assert.deepEqual([...nums(i.text.en)].sort(),[...nums(i.text.ar)].sort(),k+' item numbers differ between languages: '+i.text.en.slice(0,60));
      if(i.note)assert.deepEqual([...nums(i.note.en)].sort(),[...nums(i.note.ar)].sort(),k+' note numbers differ between languages');
    }
  }
});
