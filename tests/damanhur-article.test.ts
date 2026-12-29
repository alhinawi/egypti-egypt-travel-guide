import{test}from'node:test';import assert from'node:assert/strict';import{readFileSync}from'node:fs';import articles from'../src/lib/encyclopedia/articles.json';
const a=(articles as any)['damanhur'];
const hEn:string=a.history.en,hAr:string=a.history.ar,seeEn:string=a.see.en,seeAr:string=a.see.ar;
const page=(lang:string)=>readFileSync(`out/${lang}/places/damanhur/index.html`,'utf8').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ');
test('the Damanhur history is three paragraphs that build the story',()=>{assert.equal(hEn.split('\n\n').length,3);assert.equal(hAr.split('\n\n').length,3);assert.ok(hEn.length>1400);assert.ok(hAr.length>1100);for(const w of['Butic Canal','Fatimid','Barquq','French','Zewail'])assert.ok(hEn.includes(w)||JSON.stringify(a).includes(w),'missing '+w)});
test('the city is described as a working capital with the ancient city under it',()=>{assert.match(seeEn,/working Delta capital rather than a monument town/);assert.match(seeEn,/ancient city is under the modern one/);assert.match(seeEn,/Kom el-Ahmer/);assert.match(seeAr,/عاصمة دلتا شغالة/);assert.match(seeAr,/المدينة القديمة تحت الحديثة/);assert.match(a.see.items[1].text.en,/a layer, not a site with a gate/)});
test('every history and see item is bilingual and carries its own sources',()=>{for(const i of [...a.history.items,...a.see.items]){assert.ok(i.text.en&&i.text.ar,'item missing a language');assert.ok(i.text.en.length>120&&i.text.ar.length>120,'item too thin');assert.ok(i.source_urls.length>=1);assert.ok(i.source_urls.every((s:string)=>s.startsWith('https://')))}assert.equal(a.history.items.length,5);assert.equal(a.see.items.length,5)});
test('the Horus and Hermes discrepancy is given as unsettled, on the page in both languages',()=>{const n=a.history.items[0].note;assert.ok(n?.en&&n?.ar,'the naming note must stay visible');assert.match(n.en,/nobody has settled/);assert.match(n.en,/misinterpretation/);assert.match(n.ar,/محدش حسمه/);for(const lang of['en','ar'])assert.ok(page(lang).includes(n[lang].slice(0,50)),`${lang}: the naming note is not rendered on the page`)});
test('the Metelis location is given as disputed, on the page in both languages',()=>{const n=a.see.items[2].note;assert.ok(n?.en&&n?.ar);assert.match(n.en,/Disputed location/);assert.match(n.en,/Fuwwah/);assert.match(n.en,/does not settle it/);assert.match(n.ar,/مكان عليه خلاف/);for(const lang of['en','ar'])assert.ok(page(lang).includes(n[lang].slice(0,50)),`${lang}: the Metelis note is not rendered on the page`)});
test('the 2023 collapse is reported with its date and toll',()=>{assert.match(a.history.items[4].text.en,/10 February 2023/);assert.match(a.history.items[4].text.en,/six people, three of them boys/);assert.match(a.history.items[4].text.ar,/10 فبراير 2023/)});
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

test('the lead introduces and the items detail, with no sentence repeated between them',()=>{
  const sents=(t:string)=>[t].flatMap(x=>x.split(/(?<=[.!?])\s+/)).map(x=>x.trim()).filter(x=>x.length>=60);
  for(const k of['history','see']){
    for(const lang of['en','ar']){
      const lead=sents(a[k][lang]||'');
      const items=(a[k].items||[]).map((i:any)=>i.text[lang]).join(' ');
      for(const s of lead)assert.ok(!items.includes(s),k+' '+lang+' repeats a lead sentence in an item: '+s.slice(0,70));
    }
  }
});
