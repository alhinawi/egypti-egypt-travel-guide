import fs from 'node:fs';
import path from 'node:path';

const root=path.dirname(new URL(import.meta.url).pathname);
const articles=JSON.parse(fs.readFileSync(path.join(root,'..','src','lib','encyclopedia','articles.json'),'utf8'));

const rows=[];
const collect=(page,section,items)=>{
  if(!Array.isArray(items))return;
  items.forEach((item,index)=>{
    if(item&&typeof item.singleSource==='string')rows.push({page,where:`${section} item ${index}`,reason:item.singleSource.trim()});
  });
};
for(const [page,article] of Object.entries(articles)){
  if(!article||typeof article!=='object')continue;
  collect(page,'history',article.history?.items);
  collect(page,'see',article.see?.items);
  for(const section of ['eat','wear','buy','nearby'])collect(page,section,article[section]);
}
rows.sort((a,b)=>a.page.localeCompare(b.page)||a.where.localeCompare(b.where));

const lines=[
  '# Single-source exemptions',
  '',
  'Items whose claim rests on one publisher, with the reason written on the item itself in the `singleSource`',
  'field. The rule stays two independent publishers per item; an exemption keeps the sourced fact on the page',
  'instead of dropping it, and it has to say why no second publisher was found. `tests/sources-verified.test.ts`',
  'fails an exemption without a reason and fails when this list and the articles disagree, so nothing here is',
  'hidden. Regenerate with `node scripts/single-source-exemptions.mjs`.',
  '',
  '| Page | Item | Why one publisher |',
  '| --- | --- | --- |',
  ...rows.map(r=>`| ${r.page} | ${r.where} | ${r.reason.replace(/\|/g,'/')} |`),
  '',
];
fs.writeFileSync(path.join(root,'..','docs','qa','single-source-exemptions.md'),lines.join('\n'));
console.log(`${rows.length} exemption(s) written`);
