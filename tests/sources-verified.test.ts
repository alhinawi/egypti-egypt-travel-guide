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
