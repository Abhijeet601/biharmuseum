import {test,expect} from '@playwright/test';

test.use({reducedMotion:'no-preference'});

test('navigation cancels old scroll momentum and opens the next page at the top',async({page})=>{
  await page.setViewportSize({width:1440,height:1000});
  await page.goto('/');
  await page.mouse.wheel(0,2200);
  await expect.poll(()=>page.evaluate(()=>scrollY)).toBeGreaterThan(1000);
  await page.getByRole('button',{name:'Explore History',exact:true}).click();
  await page.locator('.mega-menu').getByRole('link',{name:/History of Bihar/}).click();
  await expect(page).toHaveURL(/\/history$/);
  await expect.poll(()=>page.evaluate(()=>scrollY)).toBeLessThan(2);
  await page.waitForTimeout(350);
  expect(await page.evaluate(()=>scrollY)).toBeLessThan(2);
  await page.mouse.wheel(0,500);
  await expect.poll(()=>page.evaluate(()=>scrollY)).toBeGreaterThan(200);
});

test('Home on the current route resets the page and browser Back restores its position',async({page})=>{
  await page.setViewportSize({width:1440,height:1000});
  await page.goto('/');
  await page.evaluate(()=>scrollTo({top:1400,behavior:'instant'}));
  await expect.poll(()=>page.evaluate(()=>scrollY)).toBeGreaterThan(1300);
  await page.locator('.desktop-nav').getByRole('link',{name:'Home',exact:true}).click();
  await expect.poll(()=>page.evaluate(()=>scrollY)).toBeLessThan(2);
  await page.evaluate(()=>scrollTo({top:1100,behavior:'instant'}));
  await page.waitForTimeout(100);
  await page.getByRole('banner').getByRole('link',{name:'Plan Your Visit',exact:true}).click();
  await expect(page).toHaveURL(/\/visit$/);
  await expect.poll(()=>page.evaluate(()=>scrollY)).toBeLessThan(2);
  await page.goBack();
  await expect.poll(()=>page.evaluate(()=>scrollY)).toBeGreaterThan(1000);
});

test('hero scroll link stops below the sticky header',async({page})=>{
  await page.setViewportSize({width:1664,height:1000});
  await page.goto('/');
  await page.locator('.manuscript-scroll').click();
  await expect(page).toHaveURL(/#heritage-highlights$/);
  const top=await page.locator('#heritage-highlights').evaluate(e=>e.getBoundingClientRect().top);
  expect(top).toBeGreaterThanOrEqual(96);
  expect(top).toBeLessThan(135);
});

test.describe('touch navigation',()=>{
  test.use({hasTouch:true,viewport:{width:390,height:844}});
  test('drawer scrolls independently, closes on one tap and does not restore an old page position',async({page})=>{
    await page.goto('/');
    await page.evaluate(()=>scrollTo({top:1500,behavior:'instant'}));
    await page.getByRole('button',{name:'Toggle menu',exact:true}).tap();
    const panel=page.locator('.mobile-panel');
    await expect(panel).toBeVisible();
    await panel.evaluate(e=>e.scrollTo({top:e.scrollHeight,behavior:'instant'}));
    await expect.poll(()=>panel.evaluate(e=>e.scrollTop)).toBeGreaterThan(100);
    await page.getByRole('button',{name:'Toggle menu',exact:true}).tap();
    await expect(panel).toHaveCount(0);
    await expect.poll(()=>page.evaluate(()=>scrollY)).toBeGreaterThan(1400);
    await page.getByRole('button',{name:'Toggle menu',exact:true}).tap();
    await panel.getByRole('link',{name:'Art & Culture',exact:true}).tap();
    await expect(page).toHaveURL(/\/culture$/);
    await expect(panel).toHaveCount(0);
    await expect.poll(()=>page.evaluate(()=>document.body.style.position)).toBe('');
    await expect.poll(()=>page.evaluate(()=>scrollY)).toBeLessThan(2);
    await page.mouse.wheel(0,450);
    await expect.poll(()=>page.evaluate(()=>scrollY)).toBeGreaterThan(150);
  });
});
