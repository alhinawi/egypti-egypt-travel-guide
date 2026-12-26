import{test}from'node:test';import assert from'node:assert/strict';import articles from'../src/lib/encyclopedia/articles.json';import index from'../src/lib/encyclopedia/place-index.json';
const A=articles as any;
const verbs=new Set('distinguish read look notice walk start check compare plan follow see watch keep leave ask use take stand face stop turn explore remember think count measure trace find go listen enter climb cross sit wait judge separate tell identify treat get put hold place begin arrive book bring wear eat buy stay head make give visit choose spend allow expect try avoid'.split(/\s+/));
// Pages whose paragraph leads are still written as commands. This list only shrinks:
// every cluster removes its own ids as it migrates, and nothing new is ever added.
const PENDING=new Set(["abdeen-palace", "abu-serga-church", "ain-sokhna", "al-azhar-mosque", "al-hussein-mosque", "al-muizz-street", "al-rifai-mosque", "amarna", "amr-ibn-al-as-mosque", "amr-ibn-al-as-mosque-damietta", "antoniadis", "bab-al-futuh", "bab-al-nasr", "bab-zuweila", "baltim", "banha", "baron-empain-palace", "bayt-al-suhaymi", "ben-ezra-synagogue", "beni-suef", "bent-pyramid", "bibliotheca", "bilbeis", "bubastis", "buto", "cairo-citadel", "catacombs-of-kom-el-shoqafa", "cavafy", "dahab", "dahab-mountains", "dahshur", "damietta", "deir-el-muharraq", "djoser-step-pyramid", "eel-garden", "egyptian-museum", "el-gouna", "el-mahalla-el-kubra", "ezbet-el-borg", "faiyum-oasis", "farafra-egypt", "friday-market", "fuwwah", "gayer-anderson-museum", "giftun", "giza-pyramids", "grand-egyptian-museum", "great-bitter-lake", "great-pyramid-khufu", "great-sphinx", "hanging-church", "hawara", "hurghada", "hurghada-desert", "hurghada-marina", "hurghada-museum", "khafre-pyramid", "khan-el-khalili", "lake-bardawil", "lake-burullus", "lake-timsah", "manial-palace", "meidum", "menkaure-pyramid", "menouf", "monastery-of-saint-macarius-the-great", "montazah", "mosque-of-ibn-tulun", "mount-sinai", "muhammad-ali-mosque", "museum-islamic-art", "national-museum-egyptian-civilization", "port-fuad", "port-said-lighthouse", "qaitbay", "qalawun-complex", "ras-el-barr", "ras-muhammad-national-park", "rhoda-nilometer", "saint-catherine-s-monastery", "samannud", "sannur-cave", "saqqara", "shibin-el-kom", "shubra-el-kheima", "suez-port", "sultan-barquq-complex", "sultan-hassan-mosque", "talkha", "tanis", "wadi-al-hitan", "wadi-el-gemal-national-park", "wikalat-al-ghuri", "zagazig"]);
const names:any[]=[];
for(const [id,a] of Object.entries<any>(A)){
  for(const sec of ['see','history','nearby','buy','eat','wear','visiting']){
    const v=(a as any)[sec];
    const items=Array.isArray(v)?v:(v&&Array.isArray(v.items)?v.items:[]);
    for(const i of items){if(i&&i.name&&i.name.en)names.push({id,sec,en:i.name.en,ar:i.name.ar})}
  }
}
test('article item headings name the thing under them, they do not instruct the reader',()=>{
  assert.ok(names.length>600,'expected the article headings to be collected');
  const bad=names.filter(n=>{
    const head=n.en.split(/[:—–-]\s*/);
    return head.some((h:string)=>h.trim()&&verbs.has(h.trim().split(/\s+/)[0].toLowerCase().replace(/[,.:]$/,'')));
  });
  assert.deepEqual(bad.map((b:any)=>b.id+': '+b.en),[],'headings written as commands');
});
test('no article paragraph opens by instructing the reader',()=>{
  const opens:any[]=[];
  for(const [id,a] of Object.entries<any>(A)){
    if(PENDING.has(id))continue;
    for(const sec of ['see','history','nearby']){
      const v=(a as any)[sec];
      const items=Array.isArray(v)?v:(v&&Array.isArray(v.items)?v.items:[]);
      for(const i of items){
        const en=String(i?.text?.en||'').split(/\.\s/)[0]||'';
        const first=en.trim().split(/\s+/)[0]?.toLowerCase().replace(/[,.:]$/,'')||'';
        if(verbs.has(first))opens.push(id+' '+sec+': '+en.slice(0,60));
      }
    }
  }
  assert.deepEqual(opens,[],'paragraphs opening as commands');
});

test('every heading is bilingual',()=>{
  for(const n of names)assert.ok(n.ar&&n.ar.length>2,n.id+' heading has no Arabic');
});
