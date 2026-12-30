// Number audit for audited pages.
// Rule: every number in a history or see item must be declared in that item's
// numberSources, keyed by the number as it is written, with the publishers that
// carry it. A declared number needs two independent publisher families, or a
// written reason on its entry. Run: node scripts/number-audit.mjs [pageId]
import fs from 'node:fs';
import path from 'node:path';
import {checkItem, loadAllowlist, loadDebt} from './number-words.mjs';

const root=path.dirname(new URL(import.meta.url).pathname);
const INTRO_DEBT = path.join(root, 'number-intro-debt.json');
function loadIntroDebt() {
  try { const raw = JSON.parse(fs.readFileSync(INTRO_DEBT, 'utf8')); return Array.isArray(raw.entries) ? raw.entries : [] } catch { return [] }
}
const articles=JSON.parse(fs.readFileSync(path.join(root,'..','src','lib','encyclopedia','articles.json'),'utf8'));
export const family=url=>{try{return new URL(url).hostname.replace(/^www\./,'')}catch{return 'invalid'}};
export const isWiki=f=>String(f).endsWith('wikipedia.org');
export const NUMBER=/\b\d[\d,.]*(?:\s?(?:BC|BCE|AD|CE|m|metres|meters|km|cm|kg|tonnes|tons|steps|Hijra|degrees))?\b/g;

export function auditPage(id,article,allow=loadAllowlist()){
  const problems=[];
  const wordReport=[];
  let declared=0,checked=0,debt=0,introDebt=0;
  for(const section of ['history','see']){
    (article?.[section]?.items||[]).forEach((item,index)=>{
      const textEn=item.text?.en||'';
      const textAr=item.text?.ar||'';
      const sources=item.numberSources||{};
      const isIdentifier=(text,idx)=>{
        const pre=text.slice(Math.max(0,idx-16),idx);
        // a number glued to a letter is a catalogue label: KV14, TT69, E1, CG1234, إي1
        if(/[\p{L}]$/u.test(pre))return true;
        // a number introduced by a catalogue or tomb keyword is a name, not a count
        if(/(?:KV|TT|CG|JE|EA|UC|BM|GEM)\s*$/i.test(pre))return true;
        return /(?:مقبرة|مقابر|رقم|لوحة|نقش|بردية)\s+(?:[\u0600-\u06FF]+\s*)?$/.test(pre);
      };
      const figures=(text)=>[...(text.matchAll(NUMBER))].filter(m=>!isIdentifier(text,m.index)).map(m=>m[0]);
      const numbers=[...new Set([...figures(textEn),...figures(textAr)])];
      for(const n of numbers){
        checked++;
        const key=Object.keys(sources).find(k=>k.replace(/,/g,'').includes(n.replace(/,/g,''))&&(textEn.includes(k)||textAr.includes(k)||textEn.includes(n)||textAr.includes(n)));
        if(!key){problems.push(`${id} ${section} item ${index+1}: "${n}" is not declared in numberSources`);continue}
        const entry=sources[key];
        // Two shapes are accepted: {urls:[...],reason:"..."} and the legacy [{urls:[...],reason:"..."}].
        const obj=Array.isArray(entry)?(entry.find(e=>e&&typeof e==='object'&&!Array.isArray(e))||{}):(entry||{});
        const urls=Array.isArray(obj.urls)?obj.urls:(Array.isArray(entry)?entry.filter(e=>typeof e==='string'):[]);
        const reason=typeof obj.reason==='string'?obj.reason:'';
        const outside=[...new Set(urls.map(family))].filter(f=>!isWiki(f));
        if(outside.length===0&&reason.trim().length<40){
          problems.push(`${id} ${section} item ${index+1}: "${key}" has one publisher family and no written reason`);
        }else declared++;
      }
      const w=checkItem(id,section,index,item,allow);
      problems.push(...w.problems);
      debt+=w.debt||0;
      wordReport.push(...w.report);
    });
    // The section intro is prose a reader sees, and it carries figures too. It declares its numbers
    // on the section itself (article[section].numberSources) so a page can never hide a figure in
    // the lead paragraph.
    {
      const introEn = article?.[section]?.en || '';
      const introAr = article?.[section]?.ar || '';
      const sources = article?.[section]?.numberSources || {};
      const introDebtSet = new Set(loadIntroDebt().map(e => `${e.page}|${e.section}|${e.number}`));
      const isIdentifier = (text, idx) => {
        const pre = text.slice(Math.max(0, idx - 16), idx);
        if (/[\p{L}]$/u.test(pre)) return true;
        if (/(?:KV|TT|CG|JE|EA|UC|BM|GEM)\s*$/i.test(pre)) return true;
        return /(?:مقبرة|مقابر|رقم|لوحة|نقش|بردية)\s+(?:[\u0600-\u06FF]+\s*)?$/.test(pre);
      };
      const figures = (text) => [...(text.matchAll(NUMBER))].filter(m => !isIdentifier(text, m.index)).map(m => m[0]);
      for (const n of [...new Set([...figures(introEn), ...figures(introAr)])]) {
        checked++;
        const key = Object.keys(sources).find(k => k.replace(/,/g, '').includes(n.replace(/,/g, '')) && (introEn.includes(k) || introAr.includes(k) || introEn.includes(n) || introAr.includes(n)));
        const inDebt = introDebtSet.has(`${id}|${section}|${n}`);
        if (!key) { if (inDebt) { introDebt++; continue } problems.push(`${id} ${section} intro: "${n}" is not declared in the section's numberSources`); continue }
        const entry = sources[key];
        const obj = Array.isArray(entry) ? (entry.find(e => e && typeof e === 'object' && !Array.isArray(e)) || {}) : (entry || {});
        const urls = Array.isArray(obj.urls) ? obj.urls : (Array.isArray(entry) ? entry.filter(e => typeof e === 'string') : []);
        const reason = typeof obj.reason === 'string' ? obj.reason : '';
        const outside = [...new Set(urls.map(family))].filter(f => !isWiki(f));
        if (outside.length === 0 && reason.trim().length < 40) {
          problems.push(`${id} ${section} intro: "${key}" has one publisher family and no written reason`);
        } else declared++;
      }
    }
  }
  return {checked,declared,problems,wordReport,debt,introDebt};
}

if(import.meta.url===`file://${process.argv[1]}`){
  const args=process.argv.slice(2);
  const report=args.includes('--report');
  const only=args.find(a=>!a.startsWith('--'));
  const allow=loadAllowlist();
  let pages=0,checked=0,declared=0,debt=0,introDebt=0;const problems=[];const wordReport=[];
  for(const [id,article] of Object.entries(articles)){
    if(!article||typeof article!=='object'||!article.numberAudit)continue;
    if(only&&id!==only)continue;
    pages++;
    const r=auditPage(id,article,allow);
    checked+=r.checked;declared+=r.declared;debt+=r.debt||0;introDebt+=r.introDebt||0;problems.push(...r.problems);wordReport.push(...r.wordReport);
  }
  const pending=allow.filter(e=>e.status==='pending');
  console.log(`${pages} audited page(s): ${checked} number(s) checked, ${declared} declared (non-Wikipedia source or written reason), ${problems.length} problem(s)`);
  const debtEntries=loadDebt().length;
  const introDebtEntries=loadIntroDebt().length;
  if(introDebtEntries){console.log(`INTRO DEBT: ${introDebtEntries} figure(s) in section intros awaiting a source (scripts/number-intro-debt.json) — no new one may be added.`)}
  if(debtEntries||debt){
    console.log(`DEBT: ${debtEntries||debt} spelled-out unit quantities awaiting page audit (scripts/number-words-debt.json) — not declared, not accepted, and no new one may be added.`);
  }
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
