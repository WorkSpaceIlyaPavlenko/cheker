import {resolve} from 'node:path';import {createApi} from './api.mjs';
const [operation,a,b,c]=process.argv.slice(2);
const input=operation==='classifyAuto'?{title:a,description:b}:operation==='create'?{ownerId:a,title:b,description:c}:operation==='show'?{ownerId:a,id:Number(b)}:{ownerId:a};
const result=createApi(resolve(process.env.SUPPORTDESK_DATA||'data/store-v3.json'))(operation,input);
console.log(JSON.stringify(result,null,2));if(!result.ok)process.exitCode=1;
