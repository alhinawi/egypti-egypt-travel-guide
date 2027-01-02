import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';
import{places}from'../src/lib/data';
const a=(articles as any)['menkaure-pyramid'];
const items=(k:string)=>a[k].items.map((i:any)=>i.text.en).join(' ');
const arItems=(k:string)=>a[k].items.map((i:any)=>i.text.ar).join(' ')+' '+a[k].ar;

test('the Menkaure history runs from the size to the lost sarcophagus',()=>{
  assert.equal(a.history.items.length,8);
  const t=(items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en).toLowerCase();
  for(const s of['menkaure','2500 bc','netjeri menkaure','65 metres','102.2','104.6','108.5','51 degrees','aswan','muhammad ali','alexandria','al-aziz uthman','stepped structure','shepseskaf','mudbrick','howard vyse','portcullis','chevron','canopic','basalt','beatrice','british museum','prisse'])assert.ok(t.includes(s),'history misses '+s);
});

test('the base measurement is carried three ways',()=>{
  const h=items('history');
  assert.match(h,/The measurements are given differently by different sources, so the copy keeps the ones they agree on and names the rest/);
  assert.match(h,/the range 102 to 109 named/);
});

test('the gash is read as a failed demolition and as a section',()=>{
  const h=items('history');
  assert.match(h,/The gash on the north face is a failed demolition/);
  assert.match(h,/the only easy section through a pyramid/);
});

test('the sarcophagus loss is stated plainly',()=>{
  const h=items('history');
  assert.match(h,/the Beatrice went down with all its cargo in a storm/);
  assert.match(h,/radiocarbon dated to a range that shows the tomb was entered and refitted/);
});

test('the visit is framed around the casing, the gash and the queens pyramids',()=>{
  const s=items('see');
  assert.match(s,/Start at the base, where the granite casing still stands/);
  assert.match(s,/check the current position/);
  assert.match(a.see.en,/quieter than its two neighbours/);
});

test('every history and see item is bilingual and sourced to https',()=>{
  for(const k of['history','see']){
    assert.equal(a[k].items.length,k==='history'?8:6);
    for(const i of a[k].items){
      assert.ok(i.text.en.length>80&&i.text.ar.length>80,k+' item is thin');
      assert.ok(Array.isArray(i.source_urls)&&i.source_urls.length>=1);
      assert.ok(i.source_urls.every((u:string)=>u.startsWith('https://')));
    }
  }
});

test('no prices, no clock times, no money of any kind',()=>{
  const all=items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en;
  assert.doesNotMatch(all,/EGP|\bLE\b|£|\$|entrance fee|ticket price|\d\d:\d\d|\b\d+ ?(?:am|pm)\b|dirham|dinar|pounds|dirhems|talents/i);
});

test('the Arabic copy is clean of Latin, tatweel, lam-digit, Arabic-Indic digits and question marks',()=>{
  const all=arItems('history')+' '+arItems('see');
  assert.doesNotMatch(all,/[A-Za-z]{1,}/);
  assert.doesNotMatch(all,/[\u0400-\u04FF]/);
  assert.doesNotMatch(all,/ـ/);
  assert.doesNotMatch(all,/ل\d/);
  assert.doesNotMatch(all,/[٠-٩]/);
  assert.doesNotMatch(all,/؟/);
});

test('the hero blurb matches the see lead in the catalogue',()=>{
  const p=places.find(x=>x.id==='menkaure-pyramid');
  assert.ok(p);
  assert.equal(p!.description.en,a.see.en);
  assert.equal(p!.description.ar,a.see.ar);
});

test('reviewedAt records this pass',()=>{assert.equal(a.reviewedAt,'2026-12-24');});

test('every figure in the reader text is declared with its publishers',()=>{
  for(const k of['history','see']){
    for(const i of a[k].items){
      const ns=i.numberSources||{};
      for(const m of (i.text.en.match(/\b\d[\d,.]*(?:\s?(?:m|metres|meters|degrees|BC))?\b/g)||[])){
        assert.ok(Object.keys(ns).some((key:string)=>key.replace(/,/g,'').includes(m.replace(/,/g,''))),`${k} item carries "${m}" with no numberSources entry`);
      }
    }
  }
  assert.deepEqual(a.history.items[1].numberSources['65 metres'].urls.length,4);
});

test('figures with a single publisher are gone from the reader text',()=>{
  const all=items('history')+' '+items('see')+' '+a.history.en+' '+a.see.en;
  for(const f of['125 cubits','200 cubits','235,183','sixteen courses','seven remaining','1196','eight months','4.2 metres','1837','eleven niches','six storerooms','1212','846 BC','1838','twenty metres','20 metres'])assert.ok(!all.includes(f),'reader text still carries the single-publisher figure '+f);
});

test('numberAudit records this pass and reviewedAt does not move',()=>{
  assert.equal(a.numberAudit,'2027-01-01');
  assert.equal(a.reviewedAt,'2026-12-24');
});

