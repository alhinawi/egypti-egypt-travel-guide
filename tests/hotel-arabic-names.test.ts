import{test}from'node:test';import assert from'node:assert/strict';import hotels from'../src/lib/hotels.json';

const BIDI=/[\u200e\u200f\u202a-\u202e\u2066-\u2069]/;
const cards=Object.entries(hotels.places).flatMap(([placeId,e])=>e.hotels.map(h=>({placeId,...h})));

test('every Arabic hotel name is clean of hidden bidi marks',()=>{
  const dirty=cards.filter(h=>h.name_ar&&BIDI.test(h.name_ar));
  assert.deepEqual(dirty.map(h=>h.wikidata_id),[],'hotel names carrying hidden direction marks');
});

test('every hotel card says where its Arabic name came from, or why it has none',()=>{
  const undocumented=cards.filter(h=>!h.name_ar_status||h.name_ar_status.trim()==='');
  assert.deepEqual(undocumented.map(h=>h.wikidata_id),[],'hotel cards with no name_ar_status');
  const arabic=cards.filter(h=>h.name_ar);
  assert.ok(arabic.length>=100,'expected the Arabic names to be filled for most cards, got '+arabic.length);
  for(const h of arabic){
    assert.ok(!/^not found in Wikidata\/OSM/.test(h.name_ar_status),h.wikidata_id+' still carries the empty-name placeholder status');
    assert.ok(/Wikidata label|listing title/.test(h.name_ar_status),h.wikidata_id+' does not name the source of its Arabic name');
  }
});

test('a hotel without an Arabic source stays in English rather than inventing one',()=>{
  const englishOnly=cards.filter(h=>!h.name_ar);
  for(const h of englishOnly){
    assert.ok(h.name_en&&h.name_en.trim().length>0,h.wikidata_id+' has neither an English nor an Arabic name');
    assert.ok(/no Arabic name/.test(h.name_ar_status),h.wikidata_id+' is English-only without saying why');
  }
  assert.ok(englishOnly.length>0,'the English-only path should be exercised by real cards');
});
