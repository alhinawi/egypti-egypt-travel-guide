import{test}from'node:test';import assert from'node:assert/strict';
import{ltrNumbers}from'../src/lib/ltr-numbers';
const L='\u2066',P='\u2069';
test('multi-part numbers are isolated left to right',()=>{
  assert.equal(ltrNumbers('2026-12-19'),L+'2026-12-19'+P);
  assert.equal(ltrNumbers('1878-1880 و1940-1964'),L+'1878-1880'+P+' و'+L+'1940-1964'+P);
  assert.equal(ltrNumbers('11.34 كيلومتر'),L+'11.34'+P+' كيلومتر');
  assert.equal(ltrNumbers('214,247 نسمة'),L+'214,247'+P+' نسمة');
  assert.equal(ltrNumbers('09:00'),L+'09:00'+P);
  assert.equal(ltrNumbers('2026/12'),L+'2026/12'+P);
});
test('single numbers and ordinary words are left alone',()=>{
  assert.equal(ltrNumbers('866 و747'),'866 و747');
  assert.equal(ltrNumbers('مفيش أرقام هنا'),'مفيش أرقام هنا');
  assert.equal(ltrNumbers(''),'');
  assert.equal(ltrNumbers(undefined),'');
});
test('the isolate characters are invisible and balanced',()=>{
  const out=ltrNumbers('1972-73 و1,934');
  assert.equal((out.match(/\u2066/g)||[]).length,(out.match(/\u2069/g)||[]).length);
  assert.doesNotMatch(out.replace(/[\u2066\u2069]/g,''),/[\u2066\u2069]/);
});

test('no Arabic place page leaves a multi-part number unisolated in prose',async()=>{
  const fs=await import('node:fs/promises');
  const ids=Object.keys(JSON.parse(await fs.readFile(new URL('../src/lib/encyclopedia/place-index.json',import.meta.url),'utf8')));
  const pattern=/\d+(?:[.,:\/\-\u2010\u2013\u2014]\d+)+/g;
  let checked=0;
  for(const id of ids){
    let html:string;
    try{html=await fs.readFile(new URL('../out/ar/places/'+id+'/index.html',import.meta.url),'utf8')}catch{continue}
    // <time> elements are already isolated in CSS (unicode-bidi: isolate; direction: ltr), so they are not prose risk.
    const stripped=html.replace(/<svg[\s\S]*?<\/svg>/g,' ').replace(/<time[\s\S]*?<\/time>/g,' ').replace(/<script[\s\S]*?<\/script>/g,' ');
    const blocks=[...stripped.matchAll(/<(p|h2|h3|li)\b[^>]*>([\s\S]*?)<\/\1>/g)].map(m=>m[2]);
    const bare:string[]=[];
    for(const block of blocks){
      const text=block.replace(/<[^>]+>/g,' ').replace(/&#x27;|&#39;/g,"'").replace(/&amp;/g,'&');
      for(const match of text.matchAll(pattern)){
        const before=text[(match.index??0)-1]??' ';
        if(before.isDigit?.()||/[0-9]/.test(before)||before==='\u2066')continue;
        bare.push(match[0]);
      }
    }
    assert.deepEqual([...new Set(bare)],[],id+' has a multi-part number with no LTR isolate: '+[...new Set(bare)].join(', '));
    checked++;
  }
  assert.ok(checked>100,'only '+checked+' Arabic place pages were checked');
});
