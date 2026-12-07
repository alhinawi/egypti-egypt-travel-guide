import{test,expect}from'@playwright/test';
import type{Page}from'@playwright/test';
const rail=(page:Page)=>page.locator('.profile-nav-rail');
async function state(page:Page){return page.evaluate(()=>{const el=document.querySelector('.profile-nav-rail') as HTMLElement;const nav=el.closest('nav') as HTMLElement;return{overflow:el.scrollWidth>el.clientWidth+1,start:!!nav.querySelector('[data-clip="start"]'),end:!!nav.querySelector('[data-clip="end"]')}})}
for(const lang of['ar','en'])for(const width of[390,1280])test(`Governorate nav fade sits on the clipped edge only ${lang} ${width}`,async({page})=>{await page.setViewportSize({width,height:1000});await page.goto('/'+lang+'/governorates/cairo/');await page.evaluate(()=>document.fonts.ready);await expect(rail(page)).toBeVisible();await expect.poll(async()=>(await state(page)).overflow).toBe(true);
  await expect.poll(async()=>(await state(page)).end).toBe(true);
  expect((await state(page)).start).toBe(false);
  await page.evaluate(()=>{const el=document.querySelector('.profile-nav-rail') as HTMLElement;const rtl=getComputedStyle(el).direction==='rtl';el.scrollLeft=rtl?-el.scrollWidth:el.scrollWidth});
  await expect.poll(async()=>(await state(page)).start).toBe(true);
  expect((await state(page)).end).toBe(false);
});
test('No fade at all when the rail fits',async({page})=>{await page.setViewportSize({width:1280,height:1000});await page.goto('/ar/governorates/cairo/');await page.evaluate(()=>document.fonts.ready);await expect.poll(async()=>(await state(page)).end).toBe(true);
  await page.evaluate(()=>{const el=document.querySelector('.profile-nav-rail') as HTMLElement;[...el.querySelectorAll('a')].slice(3).forEach(a=>a.remove())});
  await expect.poll(async()=>(await state(page)).overflow).toBe(false);
  const after=await state(page);expect(after.start).toBe(false);expect(after.end).toBe(false);
  expect(await page.locator('nav#profile-overview [data-clip]').count()).toBe(0);
});
test('Nav overlays do not change the rail geometry',async({page})=>{await page.setViewportSize({width:1280,height:1000});await page.goto('/ar/governorates/cairo/');await page.evaluate(()=>document.fonts.ready);const box=await rail(page).boundingBox();await expect.poll(async()=>(await state(page)).end).toBe(true);const after=await rail(page).boundingBox();expect(after!.width).toBe(box!.width);expect(after!.height).toBe(box!.height)});
