import { chromium } from '@playwright/test';
const base='https://6b7279f7.egypti.pages.dev';
const jobs=[
 ['en-history','/en/places/abdeen-palace/','The land under the palace belonged to a man'],
 ['en-see','/en/places/abdeen-palace/','Start outside, at the main facade'],
 ['ar-history','/ar/places/abdeen-palace/','الأرض اللي تحت القصر كانت بتاعة واحد'],
 ['ar-see','/ar/places/abdeen-palace/','ابدأ من بره، عند الواجهة الرئيسية'],
];
const browser=await chromium.launch({executablePath:'/usr/bin/google-chrome-stable',args:['--no-sandbox']});
for(const [tag,path,phrase] of jobs){
  const page=await browser.newPage({viewport:{width:1280,height:1400}});
  await page.goto(base+path+'?z='+Date.now(),{waitUntil:'networkidle',timeout:90000});
  await page.evaluate(()=>{document.querySelectorAll('details').forEach(d=>d.open=true);});
  await page.waitForTimeout(900);
  const body=await page.innerText('body');
  if(!body.includes(phrase)){console.error(tag,'PHRASE MISSING');await page.close();continue;}
  const ok=await page.evaluate((p)=>{
    const el=[...document.querySelectorAll('p,div,li,h3,h2')].find(e=>e.children.length===0&&e.textContent.includes(p));
    if(!el) return false;
    window.scrollTo({top:el.getBoundingClientRect().top+window.scrollY-110,behavior:'instant'});
    return true;
  },phrase);
  await page.waitForTimeout(1200);
  await page.screenshot({path:`/downloads/abdeen-${tag}-1280.png`});
  console.log(tag,'scrolled',ok);
  await page.close();
}
await browser.close();
