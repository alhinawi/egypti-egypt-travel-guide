import{test}from'node:test';import assert from'node:assert/strict';import{readFileSync,readdirSync}from'node:fs';
import{join}from'node:path';
import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';

const read=(p:string)=>readFileSync(p,'utf8');

test('the Dahab site is spelled one way everywhere',()=>{
  const p=places.find(x=>x.id==='lighthouse');
  assert.ok(p);
  assert.equal(p!.name.ar,'منطقة اللايت هاوس');
  const files=['src/lib/data.ts','src/lib/tours.json','src/lib/gallery-photos.json','src/lib/place-photos.json','src/lib/encyclopedia/articles.json'];
  for(const f of files){
    const text=read(f);
    assert.ok(!text.includes('اللايتهاوس'),f+' still joins the name');
  }
});

test('the article copy uses the separated name in both layers',()=>{
  const a=(articles as any)['lighthouse'];
  assert.match(a.see.ar,/اللايت هاوس/);
  assert.ok(!JSON.stringify(a).includes('اللايتهاوس'));
});

test('the travel caution says plainly that the advice is a foreign government\'s',()=>{
  const src=read('src/components/travel-caution.tsx');
  assert.match(src,/مش تحذير من جهة مصرية/);
  assert.match(src,/not from an Egyptian authority/);
  assert.match(src,/cdws\.travel/);
});
