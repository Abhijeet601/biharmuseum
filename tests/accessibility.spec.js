import {test,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
for(const route of ['/','/history','/collections','/map','/visit','/children','/studio']){
 test(`automated accessibility ${route}`,async({page})=>{await page.goto(route);const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();expect(result.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)}))).toEqual([])});
}
