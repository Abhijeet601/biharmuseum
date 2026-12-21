import {chromium} from '@playwright/test';
const browser=await chromium.launch();
const page=await browser.newPage({viewport:{width:1664,height:1000},reducedMotion:'reduce'});
for(const width of [1664,1280,1024,768,390]){
 await page.setViewportSize({width,height:1000});
 await page.goto('http://localhost:4173/');
 await page.evaluate(()=>document.fonts.ready);
 await page.screenshot({path:`artifacts/frame-home-${width}.png`});
 await page.locator('.journey-manuscript').scrollIntoViewIfNeeded();
 await page.locator('.journey-manuscript .art-mithila').evaluate(img=>img.decode());
 await page.locator('.journey-manuscript').screenshot({path:`artifacts/frame-timeline-${width}.png`});
 if(width===1664){await page.locator('.yakshi-signature').screenshot({path:'artifacts/frame-yakshi-desktop.png'});}
 console.log(width,await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth,broken:[...document.querySelectorAll('img')].filter(i=>i.complete&&!i.naturalWidth).map(i=>i.src)})));
}
await page.setViewportSize({width:1440,height:1000});
for(const route of ['collections/yakshi','mauryan','nalanda','culture','architecture','research','visit']){await page.goto('http://localhost:4173/'+route);await page.evaluate(()=>document.fonts.ready);await page.screenshot({path:`artifacts/frame-page-${route.replace('/','-')}.png`});}
await browser.close();
