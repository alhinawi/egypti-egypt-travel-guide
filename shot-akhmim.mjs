import{chromium}from'@playwright/test';
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome-stable'});
for(const [lang,w,h] of [['en',1280,900],['ar',390,844]]){
  const p=await b.newPage({viewport:{width:w,height:h}});
  await p.goto(`http://localhost:8787/${lang}/places/akhmim/`,{waitUntil:'networkidle'});
  await p.evaluate(()=>{document.querySelectorAll('details').forEach(d=>d.setAttribute('open',''))});
  await p.waitForTimeout(600);
  const go=async(sel,off,name)=>{
    await p.evaluate(([s,o])=>{const el=s?document.querySelector(s):null;window.scrollTo({top:(el?el.getBoundingClientRect().top+window.scrollY:0)+o,behavior:'instant'})},[sel,off]);
    await p.waitForTimeout(500);
    await p.screenshot({path:`/downloads/akhmim-${lang}-${name}.png`});
  };
  await go(null,0,'hero');
  await go('#article-see',-40,'see');
  await go('#article-see',520,'notes');
  await p.close();
}
await b.close();
console.log('done');
