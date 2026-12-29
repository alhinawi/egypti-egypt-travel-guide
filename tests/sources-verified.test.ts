import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';

/**
 * A page opts in with `sources_verified: true` once every paragraph that carries a
 * number or a verdict has two independent sites behind it. Arabic and English
 * Wikipedia count as one site, because they are one encyclopedia.
 */
const sites=(urls:string[]|undefined):string[]=>{
  const hosts=new Set<string>();
  for(const url of urls||[]){
    let host:string;
    try{host=new URL(url).hostname.replace(/^www\./,'')}catch{continue}
    hosts.add(/(^|\.)wikipedia\.org$/.test(host)?'wikipedia':host);
  }
  return [...hosts];
};
const numbered=(text:string|undefined):boolean=>/[0-9]/.test(text||'');

/**
 * An item may keep a sourced fact that has only one publisher if the item says why, in writing,
 * in `singleSource`. The reason is required: an exemption without one fails the tests below, and
 * every exemption is listed in docs/qa/single-source-exemptions.md so it stays visible and counted.
 */
const MIN_REASON=40;
const exempt=(item:any):boolean=>typeof item?.singleSource==='string'&&item.singleSource.trim().length>=MIN_REASON;

const pages=Object.entries(articles as Record<string,any>).filter(([,article])=>article?.sources_verified===true);

test('the flag is a boolean true, never a count or a date',()=>{
  for(const [id,article] of Object.entries(articles as Record<string,any>)){
    if('sources_verified' in article)assert.equal(article.sources_verified,true,id+' carries something other than true');
  }
});

test('a verified page carries two independent sites on every numbered item',()=>{
  for(const [id,article] of pages){
    for(const section of ['history','see']){
      const block=article[section];
      if(!block)continue;
      for(const [index,item] of (block.items||[]).entries()){
        if(!numbered(item.text?.en))continue;
        if(exempt(item))continue;
        assert.ok(sites(item.source_urls).length>=2,`${id} ${section} item ${index}: a number on ${sites(item.source_urls).length} site(s)`);
      }
      for(const paragraph of String(block.en||'').split('\n\n')){
        if(!numbered(paragraph))continue;
        assert.ok(sites(block.source_urls).length>=2,`${id} ${section} lead: a number on ${sites(block.source_urls).length} site(s)`);
      }
    }
    for(const section of ['eat','wear','buy','nearby']){
      const list=article[section];
      if(!Array.isArray(list))continue;
      for(const [index,item] of list.entries()){
        if(!numbered(item.text?.en))continue;
        if(exempt(item))continue;
        assert.ok(sites(item.source_urls).length>=2,`${id} ${section} item ${index}: a number on ${sites(item.source_urls).length} site(s)`);
      }
    }
  }
});

test('a verified page is bilingual and dated',()=>{
  for(const [id,article] of pages){
    for(const section of ['history','see']){
      const block=article[section];
      if(!block)continue;
      for(const [index,item] of (block.items||[]).entries()){
        assert.ok(item.text?.en?.length>80&&item.text?.ar?.length>80,`${id} ${section} item ${index} is thin`);
      }
    }
    assert.match(String(article.reviewedAt||''),/^\d{4}-\d{2}-\d{2}$/,id+' has no reviewedAt date');
  }
});

/**
 * A lead paragraph's first clause before a colon is set as a bold lead-in, so it
 * reads as a heading. It names what follows; it does not tell the reader what to do.
 */
const commands=new Set('distinguish read look notice walk start check compare plan follow see watch keep leave ask use take stand face stop turn explore remember think count measure trace find go listen enter climb cross sit wait judge separate tell identify treat get put hold place begin arrive book bring wear eat buy stay head make give visit choose spend allow expect try avoid'.split(' '));

test('a verified page names its lead-ins instead of instructing the reader',()=>{
  for(const [id,article] of pages){
    for(const section of ['history','see']){
      const block=article[section];
      if(!block||typeof block.en!=='string')continue;
      const head=block.en.split(/[:\uFF1A]/)[0].trim();
      if(!head||head.length>=80||head.includes('. '))continue;
      const first=head.split(/\s+/)[0].toLowerCase().replace(/[,.:]$/,'');
      assert.ok(!commands.has(first),`${id} ${section} lead-in is a command: "${head}"`);
    }
  }
});

const allItems=(article:any):[string,any][]=>{
  const out:[string,any][]=[];
  for(const section of ['history','see'])for(const [i,item] of (article?.[section]?.items||[]).entries())out.push([`${section} item ${i}`,item]);
  for(const section of ['eat','wear','buy','nearby'])if(Array.isArray(article?.[section]))article[section].forEach((item:any,i:number)=>out.push([`${section} item ${i}`,item]));
  return out;
};

test('a single-source exemption carries a written reason',()=>{
  for(const [id,article] of Object.entries(articles as Record<string,any>)){
    for(const [where,item] of allItems(article)){
      if(!item||typeof item!=='object'||!('singleSource' in item))continue;
      assert.equal(typeof item.singleSource,'string',`${id} ${where}: singleSource is not a string`);
      assert.ok(item.singleSource.trim().length>=MIN_REASON,`${id} ${where}: singleSource has no usable reason`);
    }
  }
});

test('the single-source exemption list matches the articles',async()=>{
  const fs=await import('node:fs/promises');
  const file=await fs.readFile(new URL('../docs/qa/single-source-exemptions.md',import.meta.url),'utf8');
  const listed=new Set<string>();
  for(const line of file.split('\n')){
    const cells=line.split('|').map(c=>c.trim());
    if(cells.length<4||cells[1]==='Page'||cells[1].startsWith('---')||cells[1]==='')continue;
    listed.add(`${cells[1]} ${cells[2]}`);
    assert.ok(cells[3].length>=MIN_REASON,`${cells[1]} ${cells[2]}: the list has no reason`);
  }
  const actual=new Set<string>();
  for(const [id,article] of Object.entries(articles as Record<string,any>)){
    for(const [where,item] of allItems(article)){
      if(item&&typeof item==='object'&&typeof item.singleSource==='string')actual.add(`${id} ${where}`);
    }
  }
  assert.deepEqual([...listed].sort(),[...actual].sort(),'docs/qa/single-source-exemptions.md is out of date: run node scripts/single-source-exemptions.mjs');
});

test('no page repeats a sentence of sixty characters or more between its lead and its items',()=>{
  const sents=(t:string|undefined)=>String(t||'').split(/(?<=[.!?])\s+/).map(x=>x.trim()).filter(x=>x.length>=60);
  for(const [id,article] of Object.entries(articles as Record<string,any>)){
    for(const section of ['history','see']){
      const block=article?.[section];
      if(!block)continue;
      for(const lang of ['en','ar']){
        const items=(block.items||[]).map((i:any)=>i?.text?.[lang]||'').join(' ');
        for(const sentence of sents(block[lang]))assert.ok(!items.includes(sentence),`${id} ${section} ${lang}: the lead repeats a sentence an item already carries: ${sentence.slice(0,70)}`);
      }
    }
  }
});
