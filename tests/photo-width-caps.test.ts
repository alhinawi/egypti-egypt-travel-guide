import{test}from'node:test';import assert from'node:assert/strict';import{existsSync}from'node:fs';
import{imageCredits,photoPath,photoMaxWidth,photoSrcSet}from'../src/lib/photos';

const photos=Object.entries(imageCredits);
const onDisk=(url:string)=>existsSync('public'+url);

test('a photograph never asks for a width larger than the file that ships',()=>{
  const capped=photos.filter(([,p])=>photoMaxWidth(p)<1400);
  assert.ok(capped.length>0,'expected some photographs to be capped below 1400');
  for(const[id,p]of capped){
    const url=photoPath(p,1400);
    assert.ok(!url.endsWith('-1400.webp'),id+' still asks for a 1400 file that does not ship');
    assert.ok(url.endsWith('-'+photoMaxWidth(p)+'.webp'),id+' should fall back to its widest shipped file');
    assert.ok(onDisk(url),id+' falls back to '+url+' which is not on disk');
  }
});

test('every URL the srcset builder emits exists on disk',()=>{
  const missing:string[]=[];
  for(const[id,p]of photos){
    for(const candidate of photoSrcSet(p).split(',').filter(Boolean)){
      const url=candidate.trim().split(' ')[0];
      if(!onDisk(url))missing.push(id+' -> '+url);
    }
  }
  assert.deepEqual(missing,[],'srcset candidates missing from public/: '+missing.slice(0,5).join(', '));
});

test('the governorate profile hero falls back instead of 404ing',()=>{
  const gov=photos.filter(([id])=>id.startsWith('governorate-'));
  assert.ok(gov.length>0,'expected governorate photographs in the gallery');
  for(const[id,p]of gov){
    assert.equal(photoMaxWidth(p),780,id+' should be capped at 780');
    assert.equal(photoPath(p,1400),'/photos/places/'+p.file+'-780.webp');
    assert.ok(onDisk(photoPath(p,1400)),id+' 780 file missing');
    assert.ok(!onDisk('/photos/places/'+p.file+'-1400.webp'),id+' unexpectedly ships a 1400 file');
  }
});
