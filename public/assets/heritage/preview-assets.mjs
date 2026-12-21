import {chromium} from '@playwright/test';
import {readFileSync,writeFileSync} from 'node:fs';
const root='public/assets/heritage';const manifest=JSON.parse(readFileSync(root+'/manifest.json','utf8'));
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1600,height:1500}});
await p.setContent('<html><body style="background:#f7f3e9;margin:25px;font-family:Georgia;display:grid;grid-template-columns:repeat(4,1fr);gap:25px">'+manifest.assets.filter(a=>!a.alias_of).map(a=>'<figure style="margin:0;border:1px solid #d9c7a9;padding:15px"><div style="height:230px;display:flex;justify-content:center">'+readFileSync(root+'/'+a.path,'utf8').replace('<svg ','<svg style="max-height:100%;max-width:100%" ')+'</div><figcaption style="font-size:12px;color:#713d32;margin-top:10px">'+a.path+'</figcaption></figure>').join('')+'</body></html>');
await p.screenshot({path:root+'/asset-preview.png',fullPage:true});await b.close();
