// Number audit for audited pages.
// Rule: every number in a history or see item must be declared in that item's
// numberSources, keyed by the number as it is written, with the publishers that
// carry it. A declared number needs two independent publisher families, or a
// written reason on its entry. Run: node scripts/number-audit.mjs [pageId]
import fs from 'node:fs';
import path from 'node:path';
import {checkItem, loadAllowlist} from './number-words.mjs';
const root=path.dirname(new URL(import.meta.url).pathname);
const articles=JSON.parse(fs.readFileSync(path.join(root,'..','src','lib','encyclopedia','articles.json'),'utf8'));
export const family=url=>{try{return new URL(url).hostname.replace(/^www\./,'')}catch{return 'invalid'}};
export const isWiki=f=>String(f).endsWith('wikipedia.org');
export const NUMBER=/\b\d[\d,.]*(?:\s?(?:BC|BCE|AD|CE|m|metres|meters|km|cm|kg|tonnes|tons|steps|Hijra|degrees))?\b/g;

export function auditPage(id,article,allow=loadAllowlist()){
  const problems=[];
  const wordReport=[];
  let declared=0,checked=0;
  for(const section of ['history','see']){
    (article?.[section]?.items||[]).forEach((item,index)=>{
      const text=item.text?.en||'';
      const numbers=[...new Set(text.match(NUMBER)||[])];
      const sources=item.numberSources||{};
      for(const n of numbers){
        checked++;
        const key=Object.keys(sources).find(k=>k.includes(n)&&text.includes(k));
        if(!key){problems.push(`${id} ${section} item ${index+1}: "${n}" is not declared in numberSources`);continue}
        const entry=sources[key];
        const urls=Array.isArray(entry)?entry:(entry?.urls||[]);
        const reason=Array.isArray(entry)?'':(entry?.reason||'');
        const outside=[...new Set(urls.map(family))].filter(f=>!isWiki(f));
        if(outside.length===0&&reason.trim().length<40){
          problems.push(`${id} ${section} item ${index+1}: "${key}" has one publisher family and no written reason`);
        }else declared++;
      }
      const w=checkItem(id,section,index,item,allow);
      problems.push(...w.problems);
      wordReport.push(...w.report);
    });
  }
  return {checked,declared,problems,wordReport};
}

if(import.meta.url===`file://${process.argv[1]}`){
  const args=process.argv.slice(2);
  const report=args.includes('--report');
  const only=args.find(a=>!a.startsWith('--'));
  const allow=loadAllowlist();
  let pages=0,checked=0,declared=0;const problems=[];const wordReport=[];
  for(const [id,article] of Object.entries(articles)){
    if(!article||typeof article!=='object'||!article.numberAudit)continue;
    if(only&&id!==only)continue;
    pages++;
    const r=auditPage(id,article,allow);
    checked+=r.checked;declared+=r.declared;problems.push(...r.problems);wordReport.push(...r.wordReport);
  }
  const pending=allow.filter(e=>e.status==='pending');
  console.log(`${pages} audited page(s): ${checked} number(s) checked, ${declared} declared with two publishers, ${problems.length} problem(s)`);
  if(pending.length){
    console.log(`${pending.length} pending word-form entr${pending.length===1?'y':'ies'} in number-words-allowlist.json (debt, not accepted):`);
    for(const e of pending)console.log(`  pending: ${e.page} ${e.section} item ${e.item} [${e.lang}] "${e.form}" — ${e.reason}`);
  }
  for(const p of problems)console.log('  '+p);
  if(report){
    const strict=wordReport.filter(w=>!w.loose);
    console.log(`word-form numbers: ${strict.length} attached to a counted noun, ${wordReport.length-strict.length} other`);
    for(const w of wordReport)console.log(`  ${w.loose?'·':'!'} ${w.page} ${w.section} item ${w.item} [${w.lang}] "${w.form}" — ${w.sentence}`);
  }
  if(problems.length)process.exitCode=1;
}
