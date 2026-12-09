import{test}from'node:test';import assert from'node:assert/strict';import{readFileSync}from'node:fs';import articles from'../src/lib/encyclopedia/articles.json';
const arts=articles as any;
const atlasRaw=JSON.parse(readFileSync('src/lib/atlas-places.json','utf8'));
const atlas:any[]=Array.isArray(atlasRaw)?atlasRaw:(atlasRaw.places??[]);
const profiles=JSON.parse(readFileSync('src/lib/encyclopedia/governorate-profiles.json','utf8'));
const profilePlaces:any[]=[];(function walk(o:any){if(Array.isArray(o)){o.forEach(walk)}else if(o&&typeof o==='object'){if(o.place_id&&o.summary&&typeof o.summary==='object')profilePlaces.push(o);Object.values(o).forEach(walk)}})(profiles);
const built=(id:string)=>arts[id]&&Array.isArray(arts[id].history?.items)&&arts[id].history.items.length>=3;
const builtAtlas=atlas.filter(p=>built(p.id));
test('there are built-out places to check, so this guard is not vacuous',()=>{assert.ok(builtAtlas.length>=2,`only ${builtAtlas.length} built-out places in the atlas`)});
test('every atlas hero blurb is drawn from the article and long enough to say something',()=>{for(const p of builtAtlas){const a=arts[p.id];for(const lang of['en','ar']as const){const d=p.description[lang];assert.ok(typeof d==='string'&&d.length>=90,`${p.id} ${lang} blurb is ${d?.length} chars`);assert.ok(a.see[lang].includes(d),`${p.id} ${lang} blurb is not drawn from the article's see lead`)}}});
test('every governorate profile summary for a built-out place matches the article',()=>{const builtIds=new Set(builtAtlas.map(p=>p.id));const rows=profilePlaces.filter(o=>builtIds.has(o.place_id));assert.ok(rows.length>=1);for(const o of rows){const a=arts[o.place_id];for(const lang of['en','ar']as const){const d=o.summary[lang];assert.ok(typeof d==='string'&&d.length>=90,`${o.place_id} ${lang} summary is ${d?.length} chars`);assert.ok(a.see[lang].includes(d),`${o.place_id} ${lang} summary is not drawn from the article's see lead`)}}});
test('the stale one-liners that #417 and this guard exist for are gone',()=>{const all=readFileSync('src/lib/atlas-places.json','utf8')+readFileSync('src/lib/encyclopedia/governorate-profiles.json','utf8');for(const bad of['A major ancient Delta city with temple remains and royal burials','مدينة قديمة مهمة في الدلتا'])assert.ok(!all.includes(bad),'stale blurb: '+bad)});

test('every built-out place keeps a source list on its governorate profile summary',()=>{const builtIds=new Set(builtAtlas.map(p=>p.id));const rows=profilePlaces.filter(o=>builtIds.has(o.place_id));for(const o of rows){assert.ok(Array.isArray(o.summary.sources)&&o.summary.sources.length>=1,`${o.place_id} summary lost its sources`);assert.ok(o.summary.sources.every((u:string)=>u.startsWith('https://')),`${o.place_id} summary has a non-https source`)}});
