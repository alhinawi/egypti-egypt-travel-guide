import{test}from'node:test';import assert from'node:assert/strict';import{readFileSync}from'node:fs';
const src=readFileSync('src/components/place-gallery.tsx','utf8');

test('a place with one photograph shows it plainly, with no gallery button and no lightbox',()=>{
  assert.match(src,/if\(items\.length===1\)\{/,'the single-photo branch is missing');
  const at=src.indexOf('if(items.length===1){');
  const branch=src.slice(at,src.indexOf('</section>}',at));
  assert.match(branch,/gallery-single-photo/);
  assert.match(branch,/if\(triggerLabel&&!imageTrigger\)return null/,'a one-photo set trigger must not cover the caller\'s own link');
  assert.doesNotMatch(branch,/aria-haspopup="dialog"/,'a single photo must not open a dialog');
  assert.doesNotMatch(branch,/setActive/,'a single photo must not open the lightbox');
});

test('no copy promises a gallery for one photograph',()=>{
  assert.doesNotMatch(src,/'صورة واحدة · افتح المعرض'/);
  assert.doesNotMatch(src,/'1 photo · open gallery'/);
  assert.doesNotMatch(src,/'صورة · افتح المعرض'/);
  assert.doesNotMatch(src,/'photograph · open gallery'/);
});
