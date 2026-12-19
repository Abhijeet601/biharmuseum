import {test,expect} from '@playwright/test';

test('hero plays the complete video frame across screen sizes',async({page})=>{
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.goto('/');
  const video=page.locator('.heritage-hero-video');
  await expect(video).toHaveAttribute('src','/video.mp4');
  await expect.poll(()=>video.evaluate(v=>v.readyState)).toBeGreaterThanOrEqual(2);
  await expect.poll(()=>video.evaluate(v=>!v.paused)).toBeTruthy();
  const time=await video.evaluate(v=>v.currentTime);
  await expect.poll(()=>video.evaluate(v=>v.currentTime)).toBeGreaterThan(time);
  for(const width of [1440,768,390]){
    await page.setViewportSize({width,height:900});
    const frame=await video.evaluate(v=>{
      const style=getComputedStyle(v);
      return {fit:style.objectFit,ratio:v.clientWidth/v.clientHeight,intrinsic:v.videoWidth/v.videoHeight,mask:style.maskImage,transform:style.transform};
    });
    expect(frame.fit).toBe('contain');
    expect(frame.ratio).toBeCloseTo(frame.intrinsic,1);
    expect(frame.mask).toBe('none');
    expect(frame.transform).toBe('none');
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
  }
  await page.getByRole('button',{name:'Pause video',exact:true}).click();
  await expect.poll(()=>video.evaluate(v=>v.paused)).toBeTruthy();
  await page.getByRole('button',{name:'Play video',exact:true}).click();
  await expect.poll(()=>video.evaluate(v=>v.paused)).toBeFalsy();
  await page.getByRole('button',{name:'Unmute video',exact:true}).click();
  await expect.poll(()=>video.evaluate(v=>v.muted)).toBeFalsy();
});

test('reduced motion starts paused and allows manual playback',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/');
  const video=page.locator('.heritage-hero-video');
  await expect.poll(()=>video.evaluate(v=>v.readyState)).toBeGreaterThanOrEqual(1);
  expect(await video.evaluate(v=>v.paused)).toBeTruthy();
  await page.getByRole('button',{name:'Play video',exact:true}).click();
  await expect.poll(()=>video.evaluate(v=>v.paused)).toBeFalsy();
});
