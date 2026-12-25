import{test}from'node:test';import assert from'node:assert/strict';import{readFileSync}from'node:fs';
import{sourceLabel,localizedSourceUrl}from'../src/lib/source-labels';

const files=['src/lib/encyclopedia/articles.json','src/lib/encyclopedia/governorate-profiles.json','src/lib/encyclopedia/governorates.json'];
type Block={where:string,urls:string[]};
const blocks:Block[]=[];
for(const f of files){
  const data=JSON.parse(readFileSync(f,'utf8'));
  (function walk(o:any,path:string){
    if(Array.isArray(o)){o.forEach((v,i)=>walk(v,path+'['+i+']'));return}
    if(o&&typeof o==='object'){
      for(const [k,v] of Object.entries(o)){
        if((k==='source_urls'||k==='sources')&&Array.isArray(v)&&v.every(x=>typeof x==='string'))blocks.push({where:f+path+'.'+k,urls:v as string[]});
        else walk(v,path+'.'+k);
      }
    }
  })(data,'');
}

test('there are source blocks to check, so this guard is not vacuous',()=>{
  assert.ok(blocks.length>100,`only ${blocks.length} source blocks`);
});

test('no source block prints the same label twice in Arabic',()=>{
  const bad:string[]=[];
  for(const b of blocks){
    const seen=new Map<string,string>();
    for(const u of b.urls){
      const key=localizedSourceUrl(u,'ar')+'|'+sourceLabel(u,'ar');
      if(seen.has(key))bad.push(`${b.where}: ${seen.get(key)} and ${u} both read "${sourceLabel(u,'ar')}"`);
      seen.set(key,u);
    }
  }
  assert.deepEqual(bad.slice(0,5),[],bad.slice(0,5).join('\n'));
});

test('no source block prints the same label twice in English',()=>{
  const bad:string[]=[];
  for(const b of blocks){
    const seen=new Set<string>();
    for(const u of b.urls){
      const key=localizedSourceUrl(u,'en')+'|'+sourceLabel(u,'en');
      if(seen.has(key))bad.push(`${b.where}: ${u} repeats "${sourceLabel(u,'en')}"`);
      seen.add(key);
    }
  }
  assert.deepEqual(bad.slice(0,5),[],bad.slice(0,5).join('\n'));
});

test('an Arabic block never links a foreign-language page without saying so',()=>{
  const bad:string[]=[];
  for(const b of blocks){
    for(const u of b.urls){
      if(localizedSourceUrl(u,'ar')!==u)continue;
      const label=sourceLabel(u,'ar');
      const path=new URL(u).pathname;
      const foreign=/^\/(en|it|fr|de|es)\//.test(path);
      if(foreign&&!/\((إنجليزي|إيطالي|فرنسي|ألماني|إسباني)\)/.test(label))bad.push(`${b.where}: ${u} reads "${label}"`);
    }
  }
  assert.deepEqual(bad.slice(0,5),[],bad.slice(0,5).join('\n'));
});

test('the Luxor pair now reads as two different sources',()=>{
  const city='https://www.experienceegypt.eg/en/city/22/luxor';
  const pdf='https://www.experienceegypt.eg/files/Luxor-Eng.pdf';
  assert.equal(sourceLabel(city,'ar'),'Experience Egypt: صفحة الأقصر (إنجليزي)');
  assert.equal(sourceLabel(pdf,'ar'),'Experience Egypt: ملف الأقصر (PDF)');
  assert.notEqual(sourceLabel(city,'ar'),sourceLabel(pdf,'ar'));
});

test('the culture page uses the Arabic page in an Arabic block',()=>{
  const url='https://www.experienceegypt.eg/en/home/culture';
  assert.equal(localizedSourceUrl(url,'ar'),'https://www.experienceegypt.eg/ar/home/culture');
  assert.equal(sourceLabel(url,'ar'),'Experience Egypt: صفحة الثقافة');
});
