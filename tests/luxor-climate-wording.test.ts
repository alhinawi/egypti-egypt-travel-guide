import{test}from'node:test';import assert from'node:assert/strict';import{readFileSync}from'node:fs';
import articles from'../src/lib/encyclopedia/articles.json';
const arts=articles as any;

test('the broken Arabic word is gone from the shared climate copy',()=>{
  for(const f of['src/lib/encyclopedia/articles.json','src/lib/encyclopedia/governorate-profiles.json']){
    assert.ok(!readFileSync(f,'utf8').includes('للفات'),f+' still has the broken word');
  }
});

test('the Luxor climate sentence reads properly in Arabic',()=>{
  for(const id of['hatshepsut','karnak','luxor-museum','luxor-temple','valley-kings']){
    const w=arts[id]?.weather;
    if(!w)continue;
    assert.match(w.ar,/الشتا أحسن وقت للزيارات الطويلة بين الآثار/,'climate wording missing on '+id);
  }
});

test('the English side of that sentence still says the same thing',()=>{
  const w=arts.karnak.weather;
  assert.match(w.en,/Winter is best for sustained sightseeing/i);
});
