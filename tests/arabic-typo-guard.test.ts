import{test}from'node:test';import assert from'node:assert/strict';
import{readFileSync}from'node:fs';
const files=['src/lib/encyclopedia/articles.json','src/lib/encyclopedia/governorate-profiles.json','src/lib/atlas-places.json','src/lib/data.ts'];
const BAD=[/\u0645\u0639\u064A\u062F/,/\u0645\u0639\u0627\u064A\u062F/,/\u0645\u0639[\u0649\u064A]\u062F/];

test('no Arabic content misspells معبد as معيد or معايد',()=>{
  const hits:string[]=[];
  for(const f of files){
    const s=readFileSync(f,'utf8');
    for(const r of BAD){const m=s.match(r);if(m)hits.push(f+' -> '+m[0]);}
  }
  assert.deepEqual(hits,[],'temple words must be معبد/معابد/معبدين, not '+hits.join(', '));
});

test('the Abu Simbel Arabic leads really say معبدين',()=>{
  const a=JSON.parse(readFileSync('src/lib/encyclopedia/articles.json','utf8'))['abu-simbel'];
  assert.match(a.history.ar,/^\u0645\u0639\u0628\u062F\u064A\u0646/);
  assert.match(a.see.ar,/^\u0645\u0639\u0628\u062F\u064A\u0646/);
});
