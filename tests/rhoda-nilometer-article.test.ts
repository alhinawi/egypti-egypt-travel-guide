import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
const a=(articles as any)['rhoda-nilometer'];
const itemTexts=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Nilometer history runs from the first shaft to the end of the flood',()=>{
  assert.equal(a.history.items.length,6);
  const t=(itemTexts('history')+' '+a.history.en).toLowerCase();
  for(const s of['egyptian cubits','715','861','al-farghani','kufic','second half of the ninth century','seven-day celebration','aswan dams','manasterly palace'])assert.ok(t.includes(s),'history copy misses '+s);
  assert.ok(a.history.ar.length>350,'Arabic history lead is thin');
});

test('the Nilometer leads carry no years, so the items own the timeline',()=>{
  for(const s of[a.history.en,a.history.ar,a.see.en,a.see.ar])assert.doesNotMatch(s,/\b1[6-9]\d\d\b|\b20\d\d\b/);
});

test('the history lead does not retell the item facts',()=>{
  assert.doesNotMatch(a.history.en,/al-Mutawakkil|Ibn Tulun|Farghani|cubit|dirham|1937|Aswan/i);
});

test('every history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      assert.ok(i.text.en&&i.text.ar&&i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
});

test('the disagreement over the builder is stated, not resolved',()=>{
  const h=itemTexts('history');
  assert.match(h,/al-Farghani/);
  assert.match(h,/al-Hasib/);
  assert.match(h,/arguing the two are the same man/);
  assert.doesNotMatch(h,/sources disagree/i);
});

test('the erased inscription is given as the references record it',()=>{
  const h=itemTexts('history');
  assert.match(h,/al-Mutawakkil's name was removed from the Kufic inscription/);
  assert.match(h,/did not put his own name/);
});

test('the see copy reads the column, the marks, the walls and the stair',()=>{
  const see=itemTexts('see');
  for(const s of['rectangular at the top','marks on the column','Qur\'anic texts','spiral stairway','Kufic inscription','check the current position'])assert.ok(see.includes(s),'see copy misses '+s);
  assert.match(a.see.en,/an instrument, not a monument/);
  assert.match(arAll('see'),/العمود/);
});

test('the see copy says where the shaft sits relative to living Cairo',()=>{
  const see=itemTexts('see');
  assert.match(see,/southern tip of Roda Island/);
  assert.match(see,/island neighbourhood inside Cairo's Old Cairo district/);
  assert.match(see,/working residential quarter/);
});

test('no prices or hours are stated as current',()=>{
  const see=itemTexts('see');
  assert.doesNotMatch(see,/EGP|ticket price|opening hours|entrance fee|per person|\d\d:\d\d/i);
});

test('the Arabic copy is clean of Latin, hyphen ranges, tatweel and foreign letters',()=>{
  const all=[arAll('history'),arAll('see')].join(' ');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/\d-\d/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/[\u06a9\u06cc\u06af]/);
  assert.doesNotMatch(all,/[٠-٩]/);
});

test('reviewedAt records this pass',()=>{
  assert.equal(a.reviewedAt,'2026-12-26');
  assert.equal(a.numberAudit,'2027-01-01');
});

test('Rhoda drops the figures that one publisher carried or that three publishers contradict',()=>{
  const h=a.history.items.map((i:any)=>i.text.en+' '+i.text.ar).join(' ');
  assert.doesNotMatch(h,/24,000 dirhams|24 ألف درهم/,'the Maqrizi cost is gone');
  assert.doesNotMatch(h,/fourteen cubits|14 ذراع/,'the fourteen-cubit grade is gone');
  assert.doesNotMatch(h,/1201|1202/,'the dry years are gone');
  const see=a.see.items[0].text;
  assert.doesNotMatch(see.en,/nineteen cubits/,'the disputed pillar length is gone in English');
  assert.doesNotMatch(see.ar,/تسعتاشر ذراع/,'the disputed pillar length is gone in Arabic');
});

test('Rhoda declares what it keeps on two publishers',()=>{
  const h2=a.history.items[1].numberSources||{},h3=a.history.items[2].numberSources||{},h5=a.history.items[4].numberSources||{};
  assert.ok(h2['715'],'715 is declared');
  for(const k of['247','861'])assert.ok(h3[k],k+' is declared');
  for(const k of['16','17','18'])assert.ok(h5[k],k+' is declared');
  const hosts=(e:any)=>(e.urls||[]).map((u:string)=>new URL(u).hostname.replace(/^www\./,''));
  assert.ok(hosts(h2['715']).some((x:string)=>x.includes('unesco')),'UNESCO carries 715');
  assert.ok(hosts(h3['861']).some((x:string)=>x.includes('museumwnf')),'Discover Islamic Art carries 861');
  assert.ok(hosts(h5['18']).some((x:string)=>x.includes('islam.museum')),'the islam.museum entry carries the scale');
});
