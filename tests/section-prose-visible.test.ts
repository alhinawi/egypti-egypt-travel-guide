import{test}from'node:test';import assert from'node:assert/strict';import{readFileSync}from'node:fs';import articles from'../src/lib/encyclopedia/articles.json';
const A=articles as any;
function pageText(html:string){return html.replace(/<script[\s\S]*?<\/script>/g,' ').replace(/<!--[\s\S]*?-->/g,' ').replace(/<[^>]+>/g,' ').replace(/&quot;/g,'"').replace(/&#x27;|&#39;/g,"'").replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&nbsp;/g,' ').replace(/\s+/g,' ')}
function probe(s:string){const flat=s.replace(/\s+/g,' ').trim();return flat.slice(0,60)}
function page(lang:string,id:string){return pageText(readFileSync(`out/${lang}/places/${id}/index.html`,'utf8')).replace(/[\u2066\u2069\u200e\u200f]/g,'')}
test('see-section prose in the data reaches the page, with its items, in both languages',()=>{
 let prose=0,itemChecks=0;
 for(const id of Object.keys(A)){
  const s=A[id]?.see;if(!s?.items?.length||!s.en||!s.ar)continue;
  for(const lang of['en','ar']){
   const html=page(lang,id);
   const h=probe(s[lang]);
   assert.ok(html.includes(h),`${id} ${lang}: see prose is in the data but not on the page: ${h}`);
   prose++;
   const item=s.items[0]?.text?.[lang];
   if(item){assert.ok(html.includes(probe(item)),`${id} ${lang}: see item missing once prose is shown: ${probe(item)}`);itemChecks++}
  }
 }
 assert.ok(prose>=100,`only ${prose} see-prose checks ran`);
 assert.ok(itemChecks>=100,`only ${itemChecks} see-item checks ran`);
});
test('nearby-section prose in the data reaches the page, with its items, in both languages',()=>{
 let prose=0,items=0;
 for(const id of Object.keys(A)){
  const s=A[id]?.nearby;if(!s)continue;
  for(const lang of['en','ar']){
   const html=page(lang,id);
   if(s[lang]&&s[lang].trim()){assert.ok(html.includes(probe(s[lang])),`${id} ${lang}: nearby prose is in the data but not on the page: ${probe(s[lang])}`);prose++}
   if(s.items?.length){const item=s.items[0]?.text?.[lang];if(item){assert.ok(html.includes(probe(item)),`${id} ${lang}: nearby item missing: ${probe(item)}`);items++}}
  }
 }
 assert.ok(prose>=90,`only ${prose} nearby-prose checks ran`);
 assert.ok(items>=200,`only ${items} nearby-item checks ran`);
});
test('history prose and items still render together',()=>{
 let n=0;
 for(const id of Object.keys(A)){
  const s=A[id]?.history;if(!s?.items?.length||!s.en)continue;
  for(const lang of['en','ar']){
   const html=page(lang,id);
   assert.ok(html.includes(probe(s[lang])),`${id} ${lang}: history prose missing`);
   const item=s.items[0]?.text?.[lang];if(item)assert.ok(html.includes(probe(item)),`${id} ${lang}: history item missing`);
   n++;
  }
 }
 assert.ok(n>=8,`only ${n} history checks ran`);
});
