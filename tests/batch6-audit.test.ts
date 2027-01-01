import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
const A:any=articles as any;
const pages=['saqqara','mount-sinai','wadi-el-gemal-national-park','saint-catherine-s-monastery','djoser-step-pyramid','fuwwah','wadi-degla','petrified-forest-cairo'];

test('every page in batch 6 carries a number audit',()=>{
  for(const p of pages)assert.equal(A[p].numberAudit,'2027-01-01',p+' has no number audit');
});

const text=(p:string)=>['history','see'].flatMap((s:string)=>[A[p][s].en,A[p][s].ar,...A[p][s].items.map((i:any)=>i.text.en+' '+i.text.ar)]).join(' ');

test('the figures this batch dropped stay out of both languages',()=>{
  const drops:[string,RegExp,string][]=[
    ['saqqara',/30 kilometres|40 kilometres|30 كيلومتر|40 كيلومتر/,'the two Cairo distances'],
    ['mount-sinai',/2,287|2,629/,'the rounding variant and Mount Catherine height'],
    ['wadi-el-gemal-national-park',/4,770|4770|2,100|2100|450 species|1,200 species/,'the land-marine split and species counts'],
    ['saint-catherine-s-monastery',/1505|1507|1869|two kilometres|كيلومترين/,'the sack year, the donation act and the peak distances'],
    ['djoser-step-pyramid',/109 by 121|2006|2011/,'the base dimensions and the restoration dates'],
    ['fuwwah',/365 historic mosques|9,902|181 kilometres/,'the exact counts and distances'],
    ['wadi-degla',/50 metres|60 million years|17 January 1999|1983 protected areas law/,'the valley dimensions and decree details'],
    ['petrified-forest-cairo',/28 metres|about 30 kilometres/,'the trunk length and the city distance'],
  ];
  for(const[p,re,what]of drops)assert.doesNotMatch(text(p),re,p+' still carries '+what);
});

test('the figures this batch kept are declared with a publisher that is not Wikipedia alone',()=>{
  const kept:[string,string,string,number,string][]=[
    ['saqqara','history','1979',0,'1979'],
    ['mount-sinai','history','2,285',4,'2,285 metres'],
    ['wadi-el-gemal-national-park','history','7,450',0,'7,450'],
    ['saint-catherine-s-monastery','history','548',0,'548'],
    ['djoser-step-pyramid','see','62',0,'62 metres'],
    ['fuwwah','history','300',4,'300'],
    ['wadi-degla','see','1999',2,'1999'],
    ['petrified-forest-cairo','see','70',0,'70'],
  ];
  for(const[p,sec,key,idx,label]of kept){
    const ns=A[p][sec].items[idx].numberSources||{};
    const entry=ns[key];
    assert.ok(entry,p+' does not declare '+label);
    const urls=Array.isArray(entry)?entry:(entry.urls||[]);
    const hosts=urls.map((u:string)=>new URL(u).hostname.replace(/^www\./,''));
    assert.ok(hosts.some((h:string)=>!h.endsWith('wikipedia.org')),label+' on '+p+' rests on Wikipedia alone');
  }
});
