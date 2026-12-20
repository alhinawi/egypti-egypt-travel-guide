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
