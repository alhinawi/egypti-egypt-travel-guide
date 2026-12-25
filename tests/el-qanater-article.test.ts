import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{readFileSync}from'node:fs';
const a=(articles as any)['el-qanater-el-khayreya'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arItems=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;
const atlasRaw=JSON.parse(readFileSync('src/lib/atlas-places.json','utf8'));
const atlas:any[]=Array.isArray(atlasRaw)?atlasRaw:(atlasRaw.places??[]);
const profiles=JSON.parse(readFileSync('src/lib/encyclopedia/governorate-profiles.json','utf8'));
const rows:any[]=[];(function walk(o:any){if(Array.isArray(o)){o.forEach(walk)}else if(o&&typeof o==='object'){if(o.place_id==='el-qanater-el-khayreya')rows.push(o);Object.values(o).forEach(walk)}})(profiles);

test('the barrage history runs from 1833 to the 1939 replacement',()=>{
  assert.equal(a.history.items.length,8);
  const t=(items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en).toLowerCase();
  for(const s of['1833','1862','1867','1936','1939','mcdonald gibbs','check the current position'])assert.ok(t.includes(s),'history misses '+s);
});

test('the failed first barrage and the engineers who repaired it are both carried',()=>{
  const h=items('history');
  assert.match(h,/foundations were found to be of such poor quality/);
  assert.match(h,/Moguel Bey/);
  assert.match(h,/Bahgat Pasha/);
  assert.match(h,/Mr Fowler/);
});

test('the gardens are described from the ministry page with their areas',()=>{
  const s=items('see');
  assert.match(s,/68 feddans/);
  assert.match(s,/10 gardens/);
  assert.match(s,/Afla is the most famous and the largest of the gardens at 13 feddans/);
  assert.match(s,/500 metres/);
  assert.match(s,/saqiya/);
});

test('every history and see item is bilingual and sourced',()=>{
  for(const k of['history','see']){
    assert.equal(a[k].items.length,8);
    for(const i of a[k].items){
      assert.ok(i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>/^https?:\/\//.test(u)));
    }
  }
  assert.ok(a.see.source_urls.some((u:string)=>u.includes('mwri.gov.eg')));
});

test('every count in the English copy reads as a number in the Arabic copy',()=>{
  const en=(items('history')+' '+items('see')).toLowerCase();
  const ar=arItems('history')+' '+arItems('see');
  const pairs:[string,string][]=[
    ['1833','1833'],['1862','1862'],['1867','1867'],['1936','1936'],['1939','1939'],
    ['12,000','12,000'],['68 feddans','68 فدان'],['10 gardens','10 حدائق'],
    ['13 feddans','13 فدان'],['6 feddans','6 فدادين'],['8 feddans','8 فدادين'],
    ['500 metres','500 متر'],['100 years','100 سنة'],['20 kilometres','20 كيلومتر'],
  ];
  for(const [e,arx] of pairs){
    assert.ok(en.includes(e),'English misses '+e);
    assert.ok(ar.includes(arx),'Arabic misses '+arx);
  }
});

test('no prices, no clock times, no money of any kind',()=>{
  const all=items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en;
  assert.doesNotMatch(all,/EGP|\bLE\b|£|\$|\bcost|\bprice|entrance fee|ticket|\d\d:\d\d|\b\d+ ?(?:am|pm)\b|\bdirham|\bdinar|\bpounds\b|\btalents\b|\bmillion\b(?! years)|\+20-/i);
});

test('the Arabic copy is clean of Latin, tatweel, lam-digit, Arabic-Indic digits and question marks',()=>{
  const all=arItems('history')+' '+arItems('see');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/[\u0400-\u04FF]/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/لـ?\d/);
  assert.doesNotMatch(all,/[\u0660-\u0669]/);
  assert.doesNotMatch(all,/؟/);
});

test('the hero blurb and the profile summary match the see lead',()=>{
  const p=atlas.find(x=>x.id==='el-qanater-el-khayreya');
  assert.ok(p);
  assert.equal(p!.description.en,a.see.en);
  assert.equal(p!.description.ar,a.see.ar);
  assert.ok(rows.length>=1);
  for(const row of rows){
    assert.equal(row.summary.en,a.see.en);
    assert.equal(row.summary.ar,a.see.ar);
  }
});
