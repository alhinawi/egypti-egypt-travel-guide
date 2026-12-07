import{test}from'node:test';import assert from'node:assert/strict';import profiles from'../src/lib/encyclopedia/governorate-profiles.json';
const layers=Object.values(profiles).flatMap((p:any)=>['history','geography'].flatMap(sec=>p?.[sec]?.items??[])) as {text:{ar:string}}[];
test('governorate Arabic copy carries no literal renderings of institutional English',()=>{const all=layers.map(i=>i.text.ar).join('\n');for(const calque of ['بغرضه','بوظيفته','في إطار','بشكل متعمد','بشكل موثوق','بشكل صارم','بشكل متصل','بشكل كبير','بصورة كبيرة'])assert.ok(!all.includes(calque),'calque present: '+calque)});
test('the Saint Catherine layer says the monastery keeps its original role',()=>{const all=layers.map(i=>i.text.ar).join('\n');assert.ok(all.includes('وبيشتغل بدوره الأصلي من غير انقطاع'))});
