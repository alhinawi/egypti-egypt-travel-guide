import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';import debt from'../scripts/number-words-debt.json';
const A:any=articles as any;
const item=(page:string,sec:string,i:number)=>A[page][sec].items[i-1];

test('the spelled-out quantity debt is empty and the ratchet sits at zero',()=>{
  assert.equal((debt as any).entries.length,0,'no spelled-out quantity is left waiting for an audit');
  assert.equal((debt as any).max,0,'the ceiling may only fall, and it has reached zero');
});

// Each dropped figure is checked inside the item it was removed from, which is where the words gate reads.
const dropped:[string,string,number,RegExp,RegExp][]=[
  ['philae','see',1,/few hundred metres/i,/كام مية متر/],
  ['valley-kings','history',6,/thousand feet/i,/ألف قدم/],
  ['suez','see',2,/sixty kilometres/i,/ستين كيلومتر/],
  ['white-monastery','see',5,/four kilometres/i,/أربع كيلومتر/],
  ['red-monastery','see',1,/forty-four metres/i,/أربعة وأربعين متر/],
  ['kharga-oasis','see',1,/two kilometres/i,/كيلومترين/],
  ['meir-egypt','history',1,/thirty to forty miles/i,/تلاتين لأربعين ميل/],
  ['tuna-el-gebel','history',2,/two hundred metres/i,/ميتين متر/],
  ['tuna-el-gebel','see',5,/nine metres/i,/تسعة متر/],
  ['akhmim','see',5,/six kilometres/i,/ست كيلومتر/],
  ['great-pyramid-khufu','see',6,/a few hundred metres/i,/كام مية متر/],
];

test('every figure that had one publisher is gone from both languages',()=>{
  for(const[page,sec,i,en,ar]of dropped){
    const it=item(page,sec,i);
    assert.doesNotMatch(it.text.en,en,`${page} ${sec} ${i} still carries the English figure`);
    assert.doesNotMatch(it.text.ar,ar,`${page} ${sec} ${i} still carries the Arabic figure`);
  }
});

const kept:[string,string,number,string[]][]=[
  ['giza-pyramids','history',10,['two kilometres','كيلومترين']],
  ['karnak','see',4,['اتنين وبضع طن']],
  ['elephantine','history',7,['العشرين متر']],
  ['qena','see',1,['five kilometres','خمس كيلومتر']],
  ['white-desert-national-park','history',3,['half a kilometre','نص كيلومتر']],
];

test('every figure that was kept is declared with its publishers',()=>{
  for(const[page,sec,i,keys]of kept){
    const ns=item(page,sec,i).numberSources||{};
    for(const k of keys){
      const entry=ns[k];
      assert.ok(entry,`${page} ${sec} ${i} does not declare ${k}`);
      const urls=Array.isArray(entry)?entry:(entry.urls||[]);
      const hosts=urls.map((u:string)=>new URL(u).hostname.replace(/^www\./,''));
      assert.ok(hosts.length>0,`${k} on ${page} names no publisher`);
      assert.ok(hosts.some((h:string)=>!h.endsWith('wikipedia.org')),`${k} on ${page} rests on Wikipedia alone`);
    }
  }
});
