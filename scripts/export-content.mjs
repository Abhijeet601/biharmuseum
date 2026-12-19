import {writeFileSync} from 'node:fs';
import {pages,galleries,objects,sources} from '../src/data.js';
const records=[...Object.entries(pages).map(([slug,payload])=>({slug,kind:'page',payload})),...galleries.map(payload=>({slug:`galleries/${payload.id}`,kind:'gallery',payload})),...objects.map(payload=>({slug:`collections/${payload.id}`,kind:'artefact',payload}))].map(record=>({...record,published:false,payload:{...record.payload,sourceUrl:sources[record.payload.source||'collection'],imageCredit:'Bihar Museum; publication permission requires review'}}));
writeFileSync(new URL('../backend/seed.json',import.meta.url),JSON.stringify(records,null,2));
console.log(`Exported ${records.length} draft records.`);
