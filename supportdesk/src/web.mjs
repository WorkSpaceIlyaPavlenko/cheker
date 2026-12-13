import {createServer} from 'node:http';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {createApi} from './api.mjs';
const api=createApi(resolve(process.env.SUPPORTDESK_DATA||'data/store-v3.json'));
const html=readFileSync(fileURLToPath(new URL('../web/index.html',import.meta.url)));
const codes={VALIDATION:400,NOT_FOUND:404,NEEDS_CLARIFICATION:409,NO_MATCH:422,STORAGE:500,UNKNOWN_OPERATION:404,INTERNAL:500};
createServer(async(req,res)=>{
 try{
 const url=new URL(req.url,'http://127.0.0.1');
 if(req.method==='GET'&&url.pathname==='/'){res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});res.end(html);return;}
 let operation,input;
 if(req.method==='GET'&&url.pathname==='/api/list'){operation='list';input={ownerId:url.searchParams.get('ownerId')};}
 else if(req.method==='GET'&&url.pathname==='/api/show'){operation='show';input={ownerId:url.searchParams.get('ownerId'),id:Number(url.searchParams.get('id'))};}
 else if(req.method==='POST'&&['/api/create','/api/classifyAuto'].includes(url.pathname)){
 operation=url.pathname.slice(5);let body='';let size=0;
 for await(const part of req){size+=part.length;if(size>16384){res.writeHead(413);res.end();return;}body+=part;}
 try{input=JSON.parse(body);}catch{res.writeHead(400,{'Content-Type':'application/json; charset=utf-8'});res.end(JSON.stringify({ok:false,error:{code:'VALIDATION',message:'Ожидается JSON',details:{}}}));return;}
 }else{res.writeHead(404);res.end();return;}
 const result=api(operation,input);res.writeHead(result.ok?200:codes[result.error.code]||500,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});res.end(JSON.stringify(result));
 }catch{res.writeHead(500,{'Content-Type':'application/json; charset=utf-8'});res.end(JSON.stringify({ok:false,error:{code:'INTERNAL',message:'Ошибка обработки запроса',details:{}}}));}
}).listen(Number(process.env.PORT||3000),'127.0.0.1',()=>console.log('SupportDesk: http://127.0.0.1:'+(process.env.PORT||3000)));
