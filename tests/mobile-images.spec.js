import {test,expect} from '@playwright/test';

const widths=[320,360,375,390,414,430,480,768,1024,1280,1440,1920];
const routes=['/','/collections/yakshi','/collections','/galleries','/galleries/history-art','/history','/mauryan','/nalanda','/vikramshila','/culture','/madhubani','/architecture','/personalities','/research','/publications','/exhibitions','/events','/visit'];

for(const width of widths)test(`responsive images and footer at ${width}px in English and Hindi`,async({page})=>{
  test.setTimeout(180000);
  await page.setViewportSize({width,height:900});
  for(const lang of ['en','hi']){
    await page.goto('/');
    await page.evaluate(lang=>localStorage.setItem('museum-language',lang),lang);
    for(const route of routes){
      await page.goto(route);
      await expect(page.locator('main h1')).toBeVisible();
      await page.evaluate(()=>document.fonts.ready);
      expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),`${lang} ${route} ${width}`).toBeTruthy();
      const credit=page.locator('.footer-management');
      await expect(credit).toContainText(lang==='en'?'Managed by':'प्रबंधन:');
      await expect(credit.getByRole('link',{name:'Alpenrose Digital Solutions',exact:true})).toHaveAttribute('href','https://ards.in/');
      expect(await credit.evaluate(e=>e.getBoundingClientRect().right<=innerWidth+1&&e.scrollWidth<=e.clientWidth+1)).toBeTruthy();
      await expect(page.locator('.footer-copyright')).toContainText(String(new Date().getFullYear()));
      if(width<768){
        const images=await page.locator('main img.responsive-image').evaluateAll(async nodes=>{
          const visible=nodes.filter(image=>image.getBoundingClientRect().width>0);
          await Promise.all(visible.map(async image=>{image.loading='eager';try{await image.decode();}catch{}}));
          return Promise.all(visible.map(async image=>{
            const style=getComputedStyle(image);
            const box=image.getBoundingClientRect();
            const original=new Image();original.src=image.currentSrc||image.src;
            try{await original.decode();}catch{}
            return {src:image.currentSrc||image.src,loaded:image.complete&&image.naturalWidth>0,fit:style.objectFit,ratio:box.width/box.height,natural:original.naturalWidth/original.naturalHeight,mask:style.maskImage,clip:style.clipPath};
          }));
        });
        for(const image of images){
          expect(image.loaded,image.src).toBeTruthy();
          expect(image.fit,image.src).toBe('contain');
          // Browsers round intrinsic SVG dimensions to integer pixels.
          expect(Math.abs(image.ratio/image.natural-1),image.src).toBeLessThan(image.src.endsWith('.svg')?.02:.005);
          expect(image.mask,image.src).toBe('none');
          expect(image.clip,image.src).toBe('none');
        }
        await expect(page.locator('.responsive-image-error')).toHaveCount(0);
      }
    }
  }
});

test('mobile hero order and complete cultural artwork',async({page})=>{
  await page.setViewportSize({width:375,height:812});
  await page.goto('/');
  const positions=await page.evaluate(()=>{
    const box=selector=>document.querySelector(selector).getBoundingClientRect();
    return {headline:box('.heritage-copy h1'),visual:box('.hero-mobile-composition'),description:box('.heritage-copy>p:not(.atlas-kicker)'),actions:box('.heritage-actions')};
  });
  expect(positions.headline.bottom).toBeLessThanOrEqual(positions.visual.top);
  expect(positions.visual.bottom).toBeLessThanOrEqual(positions.description.top);
  expect(positions.description.bottom).toBeLessThanOrEqual(positions.actions.top);
  await page.locator('.journey-manuscript .heritage-mobile-artwork').scrollIntoViewIfNeeded();
  const artwork=page.locator('.journey-manuscript .heritage-mobile-artwork img');
  await artwork.evaluate(image=>image.decode());
  expect(await artwork.evaluate(e=>{const b=e.getBoundingClientRect(),p=e.parentElement.getBoundingClientRect();return b.left>=0&&b.right<=innerWidth&&b.top>=p.top&&b.bottom<=p.bottom;})).toBeTruthy();
});

test('complete Yakshi canvas at default zoom, with working zoom and reset',async({page})=>{
  await page.setViewportSize({width:360,height:800});
  await page.goto('/collections/yakshi');
  const image=page.locator('.zoom-stage img');
  await image.evaluate(e=>e.decode());
  const canvas=await image.evaluate(e=>{const b=e.getBoundingClientRect(),p=e.parentElement.getBoundingClientRect();return {ratio:b.width/b.height,natural:e.naturalWidth/e.naturalHeight,fits:b.top>=p.top-1&&b.bottom<=p.bottom+1};});
  expect(canvas.ratio).toBeCloseTo(canvas.natural,2);
  expect(canvas.fits).toBeTruthy();
  await page.getByRole('button',{name:'Zoom in',exact:true}).click();
  await expect(page.locator('.image-viewer')).toHaveClass(/is-zoomed/);
  await page.getByRole('button',{name:'Reset',exact:true}).click();
  await expect(page.locator('output')).toHaveText('100%');
  await expect(page.locator('.image-viewer')).not.toHaveClass(/is-zoomed/);
});

test('responsive image error exposes readable fallback',async({page})=>{
  await page.setViewportSize({width:390,height:844});
  await page.route(/\/images\/(?:responsive\/)?gallery(?:-\d+)?\.webp/,route=>route.abort());
  await page.goto('/galleries/orientation');
  await expect(page.locator('.gallery-detail .responsive-image-error')).toContainText('Image unavailable');
  await expect(page.locator('main h1')).toBeVisible();
});
