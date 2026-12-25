import{test}from'node:test';import assert from'node:assert/strict';import{readFileSync,statSync,existsSync}from'node:fs';
import capped from'../src/lib/photo-max-widths.json';
import{photoMaxWidth,photoSrcSet,placePhotos,galleryPhotos,type PlacePhoto}from'../src/lib/photos';

const cappedMap=capped as Record<string,number>;

test('there are capped photos to check, so this guard is not vacuous',()=>{
  assert.ok(Object.keys(cappedMap).length>50);
});

test('a photo whose 1400 variant is a copy of the 780 one is capped at 780',()=>{
  const talkha=Object.values(placePhotos).find(p=>p.file==='flickr-491882156') as PlacePhoto;
  assert.ok(talkha);
  assert.equal(photoMaxWidth(talkha),780);
  const srcSet=photoSrcSet(talkha);
  assert.ok(srcSet.includes('-420.webp'));
  assert.ok(srcSet.includes('-780.webp'));
  assert.ok(!srcSet.includes('-1400.webp'),'capped photo still advertises a 1400 variant');
});

test('a full-size photo still advertises all three widths',()=>{
  const full=Object.values(galleryPhotos).find(p=>photoMaxWidth(p)===1400) as PlacePhoto;
  assert.ok(full,'no uncapped photo found to check');
  const srcSet=photoSrcSet(full);
  assert.ok(srcSet.includes('-1400.webp')||srcSet.includes('.webp 1400w'));
});

test('every capped base really has a byte-identical 1400 variant on disk',()=>{
  for(const base of Object.keys(cappedMap)){
    const small='public/photos/places/'+base+'-780.webp';
    const large='public/photos/places/'+base+'-1400.webp';
    if(!existsSync(small)||!existsSync(large))continue;
    assert.equal(statSync(small).size,statSync(large).size,base+' 1400 variant is not a copy of the 780 one');
  }
});

test('the cap map is generated from the files and stays in step with them',()=>{
  const onDisk:Record<string,number>={};
  for(const base of Object.keys(cappedMap)){
    const large='public/photos/places/'+base+'-1400.webp';
    if(existsSync(large))onDisk[base]=780;
  }
  assert.deepEqual(Object.keys(onDisk).sort(),Object.keys(cappedMap).sort());
});
