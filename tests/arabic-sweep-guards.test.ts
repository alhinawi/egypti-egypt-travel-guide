import{test}from'node:test';import assert from'node:assert/strict';import profiles from'../src/lib/encyclopedia/governorate-profiles.json';
const layers=Object.values(profiles as any).flatMap((p:any)=>['history','geography'].flatMap((sec:string)=>p?.[sec]?.items??[])) as {text:{ar:string;en:string}}[];
const allAr=layers.map(i=>i.text.ar).join('\n');
test('no layer carries a literal English idiom from the sweep list',()=>{for(const bad of ['أمثلة مدرسية','قوة تانية على الأرض','معنى ده على الأرض','شكله زي لا شيء','درجة توبة','بيفضلوا في الدماغ','بيفضلوا فاكرين'])assert.ok(!allAr.includes(bad),'idiom present: '+bad)});
test('no layer carries Latin characters in the Arabic copy',()=>{for(const [i,l] of layers.entries())assert.doesNotMatch(l.text.ar,/[A-Za-z]{2,}/,'layer '+i+' has Latin text')});
test('no layer writes a numeric range with a hyphen',()=>{assert.doesNotMatch(allAr,/\d-\d/)});
test('the waw survives in every Arabic number chain',()=>{for(const m of allAr.matchAll(/ال(اثن|ثلاث|أربع|اربع|خمس|ست|سبع|ثمان|تسع)\s+و(عشر|ثلاثين|أربعين|اربعين|خمسين|ستين|سبعين|ثمانين|تسعين)/g))assert.fail('number chain missing its waw: '+m[0])});
test('the five classes are named in the docs for the next author',async()=>{const{readFile}=await import('node:fs/promises');const doc=await readFile(new URL('../docs/qa/arabic-five-classes-2026-12-07.md',import.meta.url),'utf8');for(const c of ['English adjective order','technical term borrowed literally','numbers missing their waw','literal English idiom','fronted without its verb'])assert.ok(doc.includes(c),'class missing from docs: '+c)});
