import{test}from'node:test';import assert from'node:assert/strict';import{readFileSync}from'node:fs';
import{stationLabel,hasCamelRun}from'../src/lib/climate-station';
const arts=JSON.parse(readFileSync('src/lib/encyclopedia/articles.json','utf8'));
const profiles=JSON.parse(readFileSync('src/lib/encyclopedia/governorate-profiles.json','utf8'));

type Found={where:string,value:string};
function collect(root:unknown,label:string){
  const out:Found[]=[];
  const walk=(o:any,path:string)=>{
    if(Array.isArray(o)){o.forEach((v,i)=>walk(v,path+'['+i+']'));return}
    if(o&&typeof o==='object'){
      for(const [k,v] of Object.entries(o)){
        if(['station_note','station','reference_location'].includes(k)){
          if(typeof v==='string')out.push({where:label+path+'.'+k,value:v});
          else if(v&&typeof v==='object')for(const [lk,lv] of Object.entries(v as any))if(typeof lv==='string')out.push({where:label+path+'.'+k+'.'+lk,value:lv});
        }else walk(v,path+'.'+k);
      }
    }
  };
  walk(root,'');
  return out;
}

const found=[...collect(arts,'articles'),...collect(profiles,'profiles')];

test('there are station lines to check, so this guard is not vacuous',()=>{
  assert.ok(found.length>=10,`only ${found.length} station lines found`);
  const names=found.map(f=>f.value).join(' ');
  assert.match(names,/Alexandria Nouzha/);
});

test('no station line prints a run-together camel-case name',()=>{
  for(const f of found){
    assert.ok(!hasCamelRun(f.value),`${f.where} prints a camel-case run: ${f.value}`);
  }
});

test('stationLabel spaces a known station and a raw code the same way',()=>{
  assert.equal(stationLabel('AlexandriaNouzha'),'Alexandria Nouzha');
  assert.equal(stationLabel('SharmElSheikhAP'),'Sharm El Sheikh Airport');
  assert.equal(stationLabel('PortSaidElgamil'),'Port Said Elgamil');
  assert.equal(stationLabel('SomewhereNewAP'),'Somewhere New Airport');
  assert.equal(stationLabel(undefined),'');
});

test('hasCamelRun catches the shape that shipped and passes clean text',()=>{
  assert.ok(hasCamelRun('بيانات محطة AlexandriaNouzha على مستوى المنطقة'));
  assert.ok(hasCamelRun('Regional HurghadaAP station data'));
  assert.ok(!hasCamelRun('بيانات محطة Alexandria Nouzha على مستوى المنطقة'));
  assert.ok(!hasCamelRun('Regional Hurghada Airport station data'));
  assert.ok(!hasCamelRun('Climate normals 1991-2020'));
});
