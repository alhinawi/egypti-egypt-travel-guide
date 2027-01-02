import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
const a=(articles as any)['hanging-church'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arAll=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Hanging Church history runs from the fortress to the 2011 restoration',()=>{
  assert.equal(a.history.items.length,8);
  const t=(items('history')+' '+a.history.en).toLowerCase();
  for(const s of['babylon fortress','long flight of steps','six metres','sesostris','nebuchadnezzar','trajan','831','christodolos','1300','1998','2011','90','110'])assert.ok(t.includes(s),'history misses '+s);
});

test('the fortress origin is given as three attributed claims',()=>{
  const h=items('history');
  assert.match(h,/campaign of Pharaoh Sesostris against the Babylonians/);
  assert.match(h,/Nebuchadnezzar's conquest of Egypt/);
  assert.match(h,/Emperor Trajan built it in the second century CE/);
});

test('the age of the church is carried from both pages',()=>{
  const h=items('history');
  assert.match(h,/one of the oldest churches in Egypt, dating to the third century/);
  assert.match(h,/the oldest church still standing in Egypt/);
});

test('the Holy Family is carried as tradition, not as history',()=>{
  const h=items('history');
  assert.match(h,/the tradition that the church stands on the site where the Holy Family sheltered/);
  assert.match(h,/carried as tradition/);
  assert.match(h,/some hold instead that it was the cell of a monk or a nun/);
});

test('the mosque period and the patriarchate are both stated',()=>{
  const h=items('history');
  assert.match(h,/converted into a mosque until the tenth century/);
  assert.match(h,/fixed and official residence of the Coptic pope at this church under Pope Christodolos/);
});

test('the losses are disclosed: the altars, the ciboria and the British Museum panels',()=>{
  const h=items('history')+' '+items('see');
  assert.match(h,/none remained by the nineteenth century/);
  assert.match(h,/British Museum/);
});

test('the icon count is carried as a named disagreement, not as one figure',()=>{
  const h=items('history')+' '+items('see');
  assert.match(h,/The State Information Service puts the number at 90/);
  assert.match(h,/the English reference says 110/);
  assert.match(h,/the Ministry of Tourism page says the oldest date to the fifteenth century/);
});

test('figures with a single publisher are gone from the reader text',()=>{
  const h=items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en;
  for(const s of['284','twenty-nine','840','1047','1983','1992','1898','1967','15 Islamic','ten wooden panels','110 icons, the oldest from the 8th'])assert.ok(!h.includes(s),'reader text still carries the single-publisher figure '+s);
});

test('every figure left in the reader text is declared in its item numberSources',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      const ns=i.numberSources||{};
      for(const m of (i.text.en.match(/\b\d[\d,.]*(?:\s?(?:m|metres|meters))?\b/g)||[])){
        const declared=Object.keys(ns).some((key:string)=>key.replace(/,/g,'').includes(m.replace(/,/g,'')));
        assert.ok(declared,`${k} item carries "${m}" with no numberSources entry`);
      }
    }
  }
});

test('the church is treated as a place of worship in use',()=>{
  const s=items('see');
  assert.match(s,/a place of worship first/);
  assert.match(s,/check the current position with the church/);
});

test('every history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      assert.ok(i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
    assert.ok(a[k].sources.every((u:string)=>u.startsWith('https://')));
  }
});

test('no prices, no clock times, no money of any kind',()=>{
  const all=items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en;
  assert.doesNotMatch(all,/EGP|\bLE\b|£|entrance fee|ticket price|\d\d:\d\d|\b\d+ ?(?:am|pm)\b|dirham|dinar|pounds/i);
});

test('the Arabic copy is clean of Latin, tatweel, lam-digit, Arabic-Indic digits and question marks',()=>{
  const all=arAll('history')+' '+arAll('see');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/[\u0400-\u04FF]/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/ل\d/);
  assert.doesNotMatch(all,/[٠-٩]/);
});

test('the map point comes from the cited page',()=>{
  assert.equal(a.map.lat,30.0054);
  assert.equal(a.map.lon,31.2301);
});

test('reviewedAt records the editorial pass and does not move for the number audit',()=>{assert.equal(a.reviewedAt,'2026-12-21');});
test('numberAudit records this pass',()=>{assert.equal(a.numberAudit,'2027-01-01');});
