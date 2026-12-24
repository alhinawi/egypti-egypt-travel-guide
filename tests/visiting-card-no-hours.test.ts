import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
const A=articles as any;
const entries=(id:string)=>Object.values(A[id].visiting as Record<string,any>).map((e:any)=>e.text.en+' '+e.text.ar);
const clock=/\b\d{1,2}:\d\d\b|\b\d{1,2}\s*(?:am|pm)\b|(?:من|لحد|الساعة)\s*\d{1,2}\s*(?:الصبح|العصر|مساء|صباح|الظهر)|(?:last ticket|آخر تذكرة)\s*\d|\d\s*(?:الصبح|العصر)\b/i;

test('no visiting card states a clock time or a last-entry number',()=>{
  let checked=0;
  for(const id of Object.keys(A)){
    const v=A[id]?.visiting;
    if(!v)continue;
    for(const e of Object.values(v) as any[]){
      const text=(e.text?.en||'')+' '+(e.text?.ar||'');
      assert.doesNotMatch(text,clock,id+' visiting card states a time: '+text.slice(0,80));
      checked++;
    }
  }
  assert.ok(checked>=40,'only '+checked+' visiting entries checked');
});

test('the cards that used to carry hours now send the reader to the current position',()=>{
  for(const id of['khan-el-khalili','grand-egyptian-museum','wikalat-al-ghuri','national-museum-egyptian-civilization']){
    const all=entries(id).join(' ');
    assert.match(all,/Check the current position before you go\./,id+' is missing the English line');
    assert.match(all,/اتأكد من الوضع الحالي قبل ما تروح\./,id+' is missing the Arabic line');
  }
});

test('no visiting card quotes a ticket price',()=>{
  for(const id of Object.keys(A)){
    const v=A[id]?.visiting;
    if(!v)continue;
    for(const e of Object.values(v) as any[]){
      const text=(e.text?.en||'')+' '+(e.text?.ar||'');
      assert.doesNotMatch(text,/EGP|جنيه|\bLE\b|£|\$\d/i,id+' visiting card quotes a price');
    }
  }
});
