import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import debt from'../scripts/source-visibility-debt.json';

const urlsOf=(e:any):string[]=>typeof e==='string'?[e]:Array.isArray(e)?e.flatMap(urlsOf):e&&Array.isArray(e.urls)?e.urls:[];

// A number whose publisher only lives in the audit is not documented for the reader.
export function hiddenNumberSources(article:any):string[]{
  const shown=new Set<string>();
  for(const sec of['history','see']){
    const s=article?.[sec]; if(!s)continue;
    for(const u of [...(s.sources||[]),...(s.source_urls||[])])shown.add(u);
    for(const it of s.items||[])for(const u of it.source_urls||[])shown.add(u);
  }
  const hidden:string[]=[];
  for(const sec of['history','see']){
    const s=article?.[sec]; if(!s)continue;
    const maps=[s.numberSources,...(s.items||[]).map((i:any)=>i.numberSources)].filter(Boolean);
    // An http-only publisher cannot be shown (the page only links https), so it stays audit-only.
    for(const map of maps)for(const list of Object.values(map as Record<string,any>))for(const u of urlsOf(list)){if(!u.startsWith('https://'))continue;if(!shown.has(u))hidden.push(u);}
  }
  return [...new Set(hidden)];
}

test('every migrated audited page carries its numbers\u2019 publishers on the page itself',()=>{
  const owed=new Set((debt as any).pages as string[]);
  const problems:string[]=[];
  for(const[id,art]of Object.entries(articles as Record<string,any>)){
    if(!art?.numberAudit||owed.has(id))continue;
    for(const u of hiddenNumberSources(art))problems.push(id+' → '+u);
  }
  assert.deepEqual(problems,[],'sources declared for a number but never shown to the reader:\n'+problems.join('\n'));
});

test('the debt list only shrinks: a listed page that is already clean must be removed from it',()=>{
  const stale:string[]=[];
  for(const id of (debt as any).pages as string[]){
    const art=(articles as Record<string,any>)[id];
    if(!art?.numberAudit)stale.push(id+' (not an audited page any more)');
    else if(hiddenNumberSources(art).length===0)stale.push(id+' (already clean)');
  }
  assert.deepEqual(stale,[],'remove these from scripts/source-visibility-debt.json:\n'+stale.join('\n'));
});

test('the check catches a source that only the audit carries',()=>{
  const probe={
    history:{
      sources:['https://en.wikipedia.org/wiki/X'],
      source_urls:['https://en.wikipedia.org/wiki/X'],
      items:[{text:{en:'It was found in 1900.',ar:'اتلقت سنة 1900.'},source_urls:['https://en.wikipedia.org/wiki/X'],
        numberSources:{'1900':[{urls:['https://example.org/hidden'],reason:'audit only'}]}}],
    },
  };
  assert.deepEqual(hiddenNumberSources(probe),['https://example.org/hidden']);
});
