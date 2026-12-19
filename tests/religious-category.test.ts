import{test}from'node:test';import assert from'node:assert/strict';
import{places,categoryNames}from'../src/lib/data';
import atlas from'../src/lib/atlas-places.json';
import placeIndex from'../src/lib/encyclopedia/place-index.json';

const religious=/mosque|church|monastery|convent|synagogue|shrine|جامع|مسجد|كنيسة|دير|مقام/i;

test('religious sites is a published category with both languages',()=>{
  assert.ok('religious' in categoryNames);
  assert.equal(categoryNames.religious.en,'Religious sites');
  assert.equal(categoryNames.religious.ar,'مواقع دينية');
  assert.doesNotMatch(categoryNames.religious.ar,/[A-Za-z]/);
});

test('Deir el-Muharraq is filed as a religious site, not a market',()=>{
  const p=places.find(x=>x.id==='deir-el-muharraq');
  assert.ok(p,'place missing');
  assert.equal(p!.category,'religious');
  const a=(atlas as any[]).find(x=>x.id==='deir-el-muharraq');
  assert.equal(a.category,'religious');
  assert.deepEqual((placeIndex as any)['deir-el-muharraq'].vibes,['historic']);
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
