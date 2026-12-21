import {test,expect} from '@playwright/test';

test('signature composition and all artwork assets load without blocking controls',async({page})=>{
  await page.goto('/');
  const order=await page.locator('main').evaluate(main=>{
    const hero=main.querySelector('.hero-manuscript');
    const yakshi=main.querySelector('.yakshi-signature');
    const timeline=main.querySelector('.heritage-timeline');
    return Boolean(hero.compareDocumentPosition(yakshi)&Node.DOCUMENT_POSITION_FOLLOWING)&&Boolean(yakshi.compareDocumentPosition(timeline)&Node.DOCUMENT_POSITION_FOLLOWING);
  });
  expect(order).toBeTruthy();
  await expect(page.locator('.yakshi-signature').getByRole('link',{name:'Discover the Masterpiece',exact:true})).toHaveAttribute('href','/collections/yakshi');
  await page.locator('.journey-manuscript').scrollIntoViewIfNeeded();
  await expect.poll(()=>page.locator('.journey-manuscript .art-mithila').evaluate(img=>img.complete&&img.naturalWidth>0)).toBeTruthy();
  expect(await page.locator('.heritage-side-art').evaluateAll(imgs=>imgs.every(img=>getComputedStyle(img).pointerEvents==='none'&&img.getAttribute('aria-hidden')==='true'))).toBeTruthy();
  const manifest=await (await page.request.get('/assets/heritage/manifest.json')).json();
  for(const asset of manifest.assets)expect((await page.request.get('/assets/heritage/'+asset.path)).ok(),asset.path).toBeTruthy();
});

test('timeline supports keyboard navigation, drag and chapter links',async({page})=>{
  await page.setViewportSize({width:1440,height:1000});
  await page.goto('/');
  const track=page.locator('.journey-track');
  const chapters=track.getByRole('link');
  await chapters.first().focus();
  await page.keyboard.press('ArrowRight');
  await expect(chapters.nth(1)).toBeFocused();
  await page.keyboard.press('End');
  await expect(chapters.last()).toBeFocused();
  await expect(chapters.last()).toHaveAttribute('href','/modern');
  await page.getByRole('button',{name:'Show Ancient Bihar',exact:true}).click();
  await expect.poll(()=>track.evaluate(e=>e.scrollLeft)).toBeLessThan(10);
  const box=await track.boundingBox();
  await page.mouse.move(box.x+box.width*.8,box.y+70);
  await page.mouse.down();
  await page.mouse.move(box.x+40,box.y+70,{steps:10});
  await page.mouse.up();
  await expect(page).toHaveURL(/\/$/);
  await expect.poll(()=>track.evaluate(e=>e.scrollLeft)).toBeGreaterThan(50);
  await page.getByRole('button',{name:'Show Modern Bihar',exact:true}).click();
  await chapters.last().click();
  await expect(page).toHaveURL(/\/modern$/);
});

test('page artwork adapts to the subject and has no horizontal overflow',async({page})=>{
  const pages=[['/','home'],['/collections/yakshi','sculpture'],['/mauryan','imperial'],['/nalanda','learning'],['/culture','culture'],['/architecture','architecture'],['/research','manuscript'],['/visit','visit']];
  for(const width of [1664,1280,1024,768,390]){
    await page.setViewportSize({width,height:900});
    for(const [path,theme] of pages){
      await page.goto(path);
      await expect(page.locator('.heritage-page-frame')).toHaveAttribute('data-heritage-theme',theme);
      expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),path+' '+width).toBeTruthy();
    }
  }
});
