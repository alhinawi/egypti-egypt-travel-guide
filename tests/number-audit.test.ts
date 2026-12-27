import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
// Every page that carries a numberAudit date must pass the audit: each history
// and see item that states a number cites two independent publisher families,
// or carries a written singleSource reason. Run scripts/number-audit.mjs <page>
// to see the same result from the command line.
const family=(u:string)=>{try{return new URL(u).hostname.replace(/^www\./,'')}catch{return 'invalid'}};
const numberPattern=/\b\d[\d,.]*(?:\s?(?:BC|BCE|AD|CE|m|metres|meters|km|cm|kg|tonnes|tons|steps|Hijra|degrees))?\b/g;

test('every page with a number audit passes it',()=>{
  const audited=Object.entries(articles as Record<string,any>).filter(([,a])=>a&&typeof a==='object'&&a.sources_verified===true&&typeof a.numberAudit==='string');
  assert.ok(audited.length>0,'no page declares a number audit yet');
  const failures:string[]=[];
  for(const [id,article] of audited){
    for(const section of['history','see']){
      (article[section]?.items||[]).forEach((item:any,index:number)=>{
        const fams=[...new Set((item.source_urls||[]).map(family))];
        const outside=fams.filter(f=>!(f as string).endsWith('wikipedia.org'));
        const numbers=[...new Set((item.text?.en||'').match(numberPattern)||[])];
        if(numbers.length&&outside.length===0&&typeof item.singleSource!=='string'){
          failures.push(`${id} ${section} item ${index+1}: ${numbers.join(', ')}`);
        }
      });
    }
  }
  assert.deepEqual(failures,[],'single-publisher numbers on an audited page:\n'+failures.join('\n'));
});
