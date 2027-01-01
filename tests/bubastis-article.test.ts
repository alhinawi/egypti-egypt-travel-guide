import{test}from'node:test';import assert from'node:assert/strict';import{readFileSync}from'node:fs';import articles from'../src/lib/encyclopedia/articles.json';
const a=(articles as any).bubastis;
const hEn:string=a.history.en,hAr:string=a.history.ar,seeEn:string=a.see.en,seeAr:string=a.see.ar;
test('the Bubastis history is three paragraphs that build the story',()=>{assert.equal(hEn.split('\n\n').length,3);assert.equal(hAr.split('\n\n').length,3);assert.ok(hEn.length>1400);assert.ok(hAr.length>1100);for(const w of['Tell Basta','Bastet','Per-Bast','Zagazig','Pelusiac','Shoshenq I','Herodotus'])assert.ok(hEn.includes(w),'missing '+w);assert.match(hEn.split('\n\n')[2],/bishopric/)});
test('the city is placed as a gate on the eastern road, not a backwater',()=>{assert.match(hEn,/Wadi Tumilat/);assert.match(hEn,/Sinai and the Levant/);assert.match(a.history.items[3].text.en,/eighteenth nome/);assert.match(hAr,/وادي الطميلات/)});
test('every history and see item is bilingual and carries its own sources',()=>{for(const i of [...a.history.items,...a.see.items]){assert.ok(i.text.en&&i.text.ar,'item missing a language');assert.ok(i.text.en.length>120&&i.text.ar.length>120,'item too thin');assert.ok(i.source_urls.length>=1);assert.ok(i.source_urls.every((s:string)=>s.startsWith('https://')))}assert.equal(a.history.items.length,5);assert.equal(a.see.items.length,7);assert.match(seeEn,/field of foundations/)});
test('the Ramesside granite is stated as one reign, not the whole city',()=>{assert.match(a.see.items[3].text.en,/one reign's building programme/);assert.match(a.history.items[2].text.en,/largely Ramesside/);assert.match(a.history.items[2].text.ar,/أمنمحات الأول/)});
test('the 700,000 pilgrims figure names Herodotus and stays unsettled, on the page',()=>{const n=a.see.items[4].note;assert.ok(n?.en&&n?.ar,'the doubt must stay visible as a note');assert.match(n.en,/Herodotus's own/);assert.match(n.en,/No modern count supports or refutes it/);assert.match(n.ar,/هيرودوت نفسه/);for(const lang of['en','ar']){const html=readFileSync(`out/${lang}/places/bubastis/index.html`,'utf8').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ');assert.ok(html.includes(n[lang].slice(0,50)),`${lang}: the note is not rendered on the page`)} });
test('no current-visit logistics are claimed',()=>{const all=[hEn,seeEn,...a.history.items.map((i:any)=>i.text.en),...a.see.items.map((i:any)=>i.text.en)].join(' ');assert.doesNotMatch(all,/ticket|opening hours|entrance fee|EGP|guided tour|price|open daily/i)});
test('the Arabic copy is Egyptian, Latin free, tatweel free and hyphen free',()=>{const all=[hAr,seeAr,...a.history.items.map((i:any)=>i.text.ar+(i.note?i.note.ar:'')),...a.see.items.map((i:any)=>i.text.ar)].join(' ');assert.doesNotMatch(all,/[A-Za-z]{2,}/);assert.ok(!all.includes('\u0640'));assert.doesNotMatch(all,/\d-|-\d/);for(const bad of['بغرضه','بوظيفته','في إطار','بشكل متعمد','بصورة'])assert.ok(!all.includes(bad),'calque: '+bad)});
test('every source is https and the article records its review date',()=>{assert.ok(a.history.source_urls.every((s:string)=>s.startsWith('https://')));assert.ok(a.see.source_urls.every((s:string)=>s.startsWith('https://')));assert.equal(a.reviewedAt,'2026-12-28');assert.equal(a.numberAudit,'2027-01-01')});

test('Bubastis declares the canal width on two publishers in both languages',()=>{
  const it=a.see.items[1];const ns=it.numberSources||{};
  for(const k of['about a hundred feet','احدة حوالي مية قدم']){
    assert.ok(ns[k],'missing declaration: '+k);
    const hosts=(ns[k].urls||ns[k]).map((u:string)=>new URL(u).hostname.replace(/^www\./,''));
    assert.ok(hosts.some((h:string)=>h.includes('perseus')),'Herodotus carries the width');
    assert.ok(hosts.some((h:string)=>h.includes('copernicus')),'the EGQSJ paper carries the width');
  }
  assert.ok((a.see.items[5].numberSources||{})['تسع متر'],'the Arabic height of the colossus is declared');
});
