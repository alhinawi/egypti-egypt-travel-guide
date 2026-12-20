import {chromium} from '@playwright/test';
const pages=['mosque-of-ibn-tulun','wikalat-al-ghuri','monastery-of-saint-macarius-the-great','hurghada','lake-timsah','qaitbay','great-bitter-lake','bilbeis','tanta','ismailia'];
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome-stable',args:['--no-sandbox']});
const out=[];
for(const id of pages){
  const p=await b.newPage({viewport:{width:1280,height:900}});
  await p.goto(`https://egypti.pages.dev/ar/places/${id}/`,{waitUntil:'networkidle',timeout:60000});
  await p.evaluate(()=>{document.querySelectorAll('details').forEach(d=>d.open=true)});
  await p.waitForTimeout(600);
  const res=await p.evaluate(()=>{
    const re=/\d+(?:[.,:\/\-\u2013\u2014]\d+)+/g;
    const bad=[],seen=new Set();
    const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
    let n;
    while(n=walker.nextNode()){
      const t=n.nodeValue||'';
      let m;
      while((m=re.exec(t))){
        const start=m.index,end=m.index+m[0].length;
        const r=document.createRange();
        r.setStart(n,start);r.setEnd(n,start+1);
        const first=r.getBoundingClientRect();
        r.setStart(n,end-1);r.setEnd(n,end);
        const last=r.getBoundingClientRect();
        if(!first.width||!last.width)continue;
        const key=m[0]+'|'+Math.round(first.left);
        if(seen.has(key))continue;seen.add(key);
        const reversed=first.left>last.left+0.5;
        bad.push({token:m[0],reversed,firstLeft:+first.left.toFixed(1),lastLeft:+last.left.toFixed(1),ctx:t.slice(Math.max(0,start-25),end+25)});
      }
    }
    return bad;
  });
  out.push({id,checked:res.length,reversed:res.filter(x=>x.reversed)});
  await p.close();
}
await b.close();
for(const r of out)console.log(r.id,'tokens',r.checked,'reversed',r.reversed.length,JSON.stringify(r.reversed.slice(0,4)));
