import {chromium} from '@playwright/test';
import {mkdirSync} from 'node:fs';
mkdirSync('artifacts',{recursive:true});
const browser=await chromium.launch();
const page=await browser.newPage({viewport:{width:1440,height:1000},reducedMotion:'reduce'});
for(const [route,name,selector] of [['/','desktop-home','.hero'],['/history','history','.scroll-history'],['/mauryan','empire','.empire-explorer'],['/nalanda','nalanda','.nalanda-module']]){await page.goto('http://localhost:4173'+route);await page.evaluate(()=>document.fonts.ready);if(route!=='/')await page.locator(selector).scrollIntoViewIfNeeded();await page.waitForTimeout(500);await page.screenshot({path:`artifacts/${name}.png`});}
await page.setViewportSize({width:390,height:844});await page.goto('http://localhost:4173/');await page.screenshot({path:'artifacts/mobile-home.png'});await browser.close();
