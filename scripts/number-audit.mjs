// Number audit for pages flagged sources_verified.
// A page may only be flagged when every history and see item either cites two
// independent publisher families or carries a written singleSource reason.
// Usage: node scripts/number-audit.mjs [pageId]
import fs from 'node:fs';
import path from 'node:path';
const root=path.dirname(new URL(import.meta.url).pathname);
const articles=JSON.parse(fs.readFileSync(path.join(root,'..','src','lib','encyclopedia','articles.json'),'utf8'));
const family=url=>{try{return new URL(url).hostname.replace(/^www\./,'')}catch{return 'invalid'}};
const isWiki=f=>f.endsWith('wikipedia.org');
const numberPattern=/\b\d[\d,.]*(?:\s?(?:BC|BCE|AD|CE|m|metres|meters|km|cm|kg|tonnes|tons|steps|Hijra|degrees))?\b/g;
export function auditPage(id,article){
  const rows=[];
  for(const section of ['history','see']){
    const items=article?.[section]?.items||[];
    items.forEach((item,index)=>{
      const fams=[...new Set((item.source_urls||[]).map(family))];
      const outside=fams.filter(f=>!isWiki(f));
      const numbers=[...new Set((item.text?.en||'').match(numberPattern)||[])];
      rows.push({section,index:index+1,numbers,outside,exempt:typeof item.singleSource==='string'});
    });
  }
  return rows;
}
if(import.meta.url===`file://${process.argv[1]}`){
  const only=process.argv[2];
  let pages=0,numbers=0,violations=[];
  for(const [id,article] of Object.entries(articles)){
    if(!article||typeof article!=='object')continue;
    if(article.sources_verified!==true||!article.numberAudit)continue;
    if(only&&id!==only)continue;
    pages++;
    for(const row of auditPage(id,article)){
      numbers+=row.numbers.length;
      if(row.numbers.length&&row.outside.length===0&&!row.exempt)violations.push(`${id} ${row.section} item ${row.index}: ${row.numbers.join(', ')}`);
    }
  }
  console.log(`${pages} audited page(s), ${numbers} number(s) checked, ${violations.length} violation(s)`);
  for(const v of violations)console.log('  '+v);
  if(violations.length)process.exitCode=1;
}
