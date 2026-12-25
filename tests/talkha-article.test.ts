import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{readFileSync}from'node:fs';
const a=(articles as any)['talkha'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arItems=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;
const atlasRaw=JSON.parse(readFileSync('src/lib/atlas-places.json','utf8'));
const atlas:any[]=Array.isArray(atlasRaw)?atlasRaw:(atlasRaw.places??[]);
const profiles=JSON.parse(readFileSync('src/lib/encyclopedia/governorate-profiles.json','utf8'));
const profileRows:any[]=[];(function walk(o:any){if(Array.isArray(o)){o.forEach(walk)}else if(o&&typeof o==='object'){if(o.place_id==='talkha')profileRows.push(o);Object.values(o).forEach(walk)}})(profiles);

test('the town history runs from the name to the two bridges',()=>{
  assert.equal(a.history.items.length,8);
  const t=(items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en).toLowerCase();
  for(const s of['tarkha','ibn mammati','ptolemy iii','shabrabil','1871','1881','1955','1951','1995','check the current position'])assert.ok(t.includes(s),'history misses '+s);
});

test('the vanished village and the moved border are carried with their years',()=>{
  const h=items('history');
  assert.match(h,/1236/);
  assert.match(h,/vanished village of Shabrabil/);
  assert.match(h,/from the Gharbia directorate to the Dakahlia directorate/);
});

test('the town is described as a city, not a village beside one',()=>{
  const s=items('see')+' '+items('history');
  assert.match(s,/115,245/);
  assert.match(s,/12.22 square kilometres/);
  assert.match(s,/13.2 per cent/);
  assert.match(s,/neighbourhoods of Old Market/);
});

test('nothing older than the statue base is invented, and no museum is claimed',()=>{
  const s=items('see');
  assert.match(s,/Neither page lists a museum/);
  assert.match(s,/base of a statue of Ptolemy III/);
  assert.match(s,/does not say where it is now/);
});

test('every history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    assert.equal(a[k].items.length,8);
    for(const i of a[k].items){
      assert.ok(i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
  assert.ok(a.history.source_urls.length>=3);
  assert.ok(a.see.source_urls.some((u:string)=>u.includes('sis.gov.eg')));
});

test('every count in the English copy reads as a number in the Arabic copy',()=>{
  const en=(items('history')+' '+items('see')).toLowerCase();
  const ar=arItems('history')+' '+arItems('see');
  const pairs:[string,string][]=[
    ['1236','1236'],
    ['1871','1871'],
    ['1881','1881'],
    ['1955','1955'],
    ['1951','1951'],
    ['1995','1995'],
    ['115,245','115,245'],
    ['12.22','12.22'],
    ['346,950','346,950'],
    ['13.2','13.2'],
    ['120 kilometres','120 كيلومتر'],
    ['1250','1250'],
    ['16 markazes','16 مركز'],
    ['19 cities','19 مدينة'],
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
  const p=atlas.find(x=>x.id==='talkha');
  assert.ok(p);
  assert.equal(p!.description.en,a.see.en);
  assert.equal(p!.description.ar,a.see.ar);
  assert.ok(profileRows.length>=1);
  for(const row of profileRows){
    assert.equal(row.summary.en,a.see.en);
    assert.equal(row.summary.ar,a.see.ar);
  }
});
