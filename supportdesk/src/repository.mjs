import {readFileSync,writeFileSync,mkdirSync,renameSync} from 'node:fs';
import {dirname} from 'node:path';
import {initialStore} from './catalog.mjs';
import {AppError} from './validation.mjs';
function validate(d){
 if(!d||!['users','categories','ruleSets','tickets'].every(k=>Array.isArray(d[k])))throw Error('Неверные коллекции');
 for(const name of ['users','categories','ruleSets','tickets'])if(new Set(d[name].map(x=>x?.id)).size!==d[name].length||d[name].some(x=>x?.id===undefined))throw Error('Некорректные ключи');
 const users=new Set(d.users.map(x=>x.id)),cats=new Set(d.categories.map(x=>x.id)),rules=new Set(d.ruleSets.map(x=>x.id));
 for(const t of d.tickets)if(!Number.isSafeInteger(t.id)||t.id<1||!users.has(t.ownerId)||!cats.has(t.categoryId)||!rules.has(t.ruleSetId)||typeof t.title!=='string'||typeof t.description!=='string'||!t.assessment)throw Error('Некорректная заявка или ссылка');
 return d;
}
export class JsonRepository{
 constructor(file){this.file=file;}
 read(){try{let raw;try{raw=readFileSync(this.file,'utf8');}catch(e){if(e.code==='ENOENT')return initialStore();throw e;}return validate(JSON.parse(raw));}catch(e){throw new AppError('STORAGE','Не удалось прочитать хранилище');}}
 save(data){try{validate(data);mkdirSync(dirname(this.file),{recursive:true});writeFileSync(this.file+'.tmp',JSON.stringify(data,null,2));renameSync(this.file+'.tmp',this.file);}catch(e){throw new AppError('STORAGE','Не удалось сохранить хранилище');}}
}
