import { chromium } from '@playwright/test';
const base='https://4180c9fb.egypti.pages.dev';
const jobs=[
 ['en-history','/en/places/al-rifai-mosque/','Before there was a mosque there was a small shrine'],
 ['en-see','/en/places/al-rifai-mosque/','Stand on the square and read the pairing'],
 ['ar-history','/ar/places/al-rifai-mosque/','قبل ما يبقى فيه جامع كان فيه مقام صغير'],
 ['ar-see','/ar/places/al-rifai-mosque/','قف في الميدان واقرا المواجهة'],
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
  await page.screenshot({path:`/downloads/rifai-${tag}-1280.png`});
  console.log(tag,'scrolled',ok);
  await page.close();
}
await browser.close();
