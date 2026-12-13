import {mkdtempSync,readFileSync,writeFileSync,rmSync,existsSync} from 'node:fs';
import {tmpdir} from 'node:os';import {join,resolve} from 'node:path';
import {createApi} from '../src/api.mjs';
const cases=JSON.parse(readFileSync(new URL('../docs/lr4/test-cases.json',import.meta.url),'utf8'));
const results=[];
for(const c of cases){
 const dir=mkdtempSync(join(tmpdir(),'sd4-')),file=join(dir,'store.json');
 try{
 const api=createApi(file);
 if(c.id==='TC-17')writeFileSync(file,'{bad');
 if(c.id==='TC-18')api('create',{ownerId:'demo',title:'wifi сеть',description:'После подключения возникла проблема'});
 const before=existsSync(file)?readFileSync(file,'utf8'):null;
 const result=api(c.operation,c.input);
 const actual=result.ok?'OK:'+result.data.categoryId:result.error.code;
 const unchanged=result.ok||before===(existsSync(file)?readFileSync(file,'utf8'):null);
 results.push({...c,actual,status:actual===c.expected&&unchanged?'PASS':'FAIL',storageUnchangedOnFailure:unchanged,response:result});
 }finally{rmSync(dir,{recursive:true,force:true});}
}
const summary={total:results.length,passed:results.filter(x=>x.status==='PASS').length,failed:results.filter(x=>x.status==='FAIL').length};
const output={summary,results};
if(process.argv[2])writeFileSync(resolve(process.argv[2]),JSON.stringify(output,null,2));
console.log(JSON.stringify(summary));
for(const r of results)console.log(r.id+' '+r.status+' expected='+r.expected+' actual='+r.actual);
if(summary.failed)process.exitCode=1;
