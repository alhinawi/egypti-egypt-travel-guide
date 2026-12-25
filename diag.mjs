import { chromium } from '@playwright/test';
const browser=await chromium.launch({executablePath:'/usr/bin/google-chrome-stable',args:['--no-sandbox']});
for(const w of [1280,390]){
  const page=await browser.newPage({viewport:{width:w,height:1000}});
  await page.goto('https://egypti.pages.dev/ar/places/talkha?z=21',{waitUntil:'networkidle'});
  await page.waitForTimeout(1500);
  const info=await page.evaluate(async()=>{
    const imgs=[...document.querySelectorAll('img')];
    const hero=imgs.find(i=>(i.currentSrc||'').includes('491882156'));
    if(!hero)return {found:false,imgs:imgs.map(i=>i.currentSrc).slice(0,6)};
    if(!hero.complete)await new Promise(r=>{hero.addEventListener('load',r,{once:true});setTimeout(r,4000)});
    const r=hero.getBoundingClientRect();
    const cs=getComputedStyle(hero);
    const parent=hero.parentElement, pcs=getComputedStyle(parent), pr=parent.getBoundingClientRect();
    return {found:true,naturalWidth:hero.naturalWidth,naturalHeight:hero.naturalHeight,currentSrc:hero.currentSrc,
      rect:[r.x,r.y,r.width,r.height],opacity:cs.opacity,objectFit:cs.objectFit,display:cs.display,visibility:cs.visibility,
      parentTag:parent.tagName,parentRect:[pr.x,pr.y,pr.width,pr.height],parentBg:pcs.backgroundColor,parentOverflow:pcs.overflow,
      imgCount:imgs.length};
  });
  console.log(w, JSON.stringify(info,null,1));
  await page.screenshot({path:`/downloads/diag-talkha-${w}.png`});
  await page.close();
}
await browser.close();
