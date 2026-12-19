import{test}from'node:test';import assert from'node:assert/strict';
import{places,categoryNames,inCategory}from'../src/lib/data';
import atlas from'../src/lib/atlas-places.json';
import placeIndex from'../src/lib/encyclopedia/place-index.json';

const religious=/mosque|church|monastery|convent|synagogue|shrine|جامع|مسجد|كنيسة|دير|مقام/i;

test('religious sites is a published category with both languages',()=>{
  assert.ok('religious' in categoryNames);
  assert.equal(categoryNames.religious.en,'Religious sites');
  assert.equal(categoryNames.religious.ar,'مواقع دينية');
  assert.doesNotMatch(categoryNames.religious.ar,/[A-Za-z]/);
});

test('Deir el-Muharraq is filed as a religious site, not a market, and keeps culture',()=>{
  const p=places.find(x=>x.id==='deir-el-muharraq');
  assert.ok(p,'place missing');
  assert.equal(p!.category,'religious');
  assert.ok(inCategory(p!,'culture'),'the monastery must stay in culture too');
  const a=(atlas as any[]).find(x=>x.id==='deir-el-muharraq');
  assert.equal(a.category,'religious');
  assert.ok((a.categories||[]).includes('culture'));
  assert.deepEqual((placeIndex as any)['deir-el-muharraq'].vibes,['historic']);
});

test('the religious category is additive: every place of worship is in it and none leaves its old category',()=>{
  // Hatshepsut is a mortuary temple whose Arabic name carries the word دير; it is not a place of worship.
  const worship=places.filter(p=>p.id!=='hatshepsut'&&religious.test(p.name.en+' '+p.name.ar));
  for(const p of worship){
    assert.ok(inCategory(p,'religious'),p.id+' is not in religious');
    if(p.id!=='deir-el-muharraq')assert.ok(inCategory(p,'culture'),p.id+' lost culture');
  }
  assert.ok(worship.length>=19,'expected at least 19 places of worship, found '+worship.length);
});

test('no place of worship is filed under the market-and-walk category',()=>{
  const wrong=places.filter(p=>p.category==='city'&&religious.test(p.name.en+' '+p.name.ar)).map(p=>p.id);
  assert.deepEqual(wrong,[],'religious places filed as city: '+wrong.join(', '));
});

test('the religious category is not empty and every place in it has a photo',async()=>{
  const inCategory=places.filter(p=>p.category==='religious');
  assert.ok(inCategory.length>=1);
  const photos=(await import('../src/lib/place-photos.json',{with:{type:'json'}})).default as Record<string,unknown>;
  for(const p of inCategory)assert.ok(photos[p.id],'no photo for '+p.id);
});
