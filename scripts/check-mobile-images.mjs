import {chromium} from '@playwright/test';
const b=await chromium.launch();const p=await b.newPage({reducedMotion:'reduce'});
for(const width of [320,390,768,1440]){
 await p.setViewportSize({width,height:900});await p.goto('http://localhost:4173');await p.evaluate(()=>document.fonts.ready);
 await p.locator('.hero-manuscript').screenshot({path:`artifacts/mobile-fix-hero-${width}.png`});
 await p.locator('.yakshi-signature').screenshot({path:`artifacts/mobile-fix-yakshi-${width}.png`});
 await p.locator('.journey-manuscript').scrollIntoViewIfNeeded();await p.locator('.journey-manuscript img.art-mithila').evaluateAll(images=>Promise.all(images.filter(e=>e.getBoundingClientRect().width>0).map(e=>{e.loading='eager';return e.decode()})));
 await p.locator('.journey-manuscript').screenshot({path:`artifacts/mobile-fix-timeline-${width}.png`});
 await p.locator('.museum-footer-bottom').screenshot({path:`artifacts/mobile-fix-footer-${width}.png`});
 console.log(width,await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
}
await p.setViewportSize({width:390,height:844});await p.goto('http://localhost:4173/collections/yakshi');await p.locator('.zoom-stage img').evaluate(e=>e.decode());await p.locator('.image-viewer').screenshot({path:'artifacts/mobile-fix-sculpture-detail.png'});await b.close();
