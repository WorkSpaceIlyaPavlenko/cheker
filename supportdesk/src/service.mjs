import {AppError,validateText,validateId} from './validation.mjs';
import {assess} from './categorizer.mjs';
export class TicketService{
 constructor(repo){this.repo=repo;}
 classifyAuto(input){const result=assess(validateText(input?.title,input?.description));if(result.categoryId==='Требует уточнения')throw new AppError('NEEDS_CLARIFICATION',result.reason,{assessment:result});if(result.categoryId==='Прочее')throw new AppError('NO_MATCH','Признаки не найдены',{assessment:result});return result;}
 create(input){const text=validateText(input?.title,input?.description);const d=this.repo.read();this.user(d,input?.ownerId);const result=assess(text);const id=Math.max(0,...d.tickets.map(x=>x.id))+1;validateId(id);const ticket={id,ownerId:input.ownerId,...text,status:'Новая',createdAt:new Date().toISOString(),categoryId:result.categoryId,ruleSetId:result.ruleSetId,assessment:result};d.tickets.push(ticket);this.repo.save(d);return ticket;}
 user(d,id){if(typeof id!=='string'||!id.trim())throw new AppError('VALIDATION','Не указан владелец');if(!d.users.some(u=>u.id===id))throw new AppError('NOT_FOUND','Учебный пользователь не найден');}
 list(input){const d=this.repo.read();this.user(d,input?.ownerId);return d.tickets.filter(t=>t.ownerId===input.ownerId);}
 show(input){validateId(input?.id);const rows=this.list(input);const t=rows.find(x=>x.id===input.id);if(!t)throw new AppError('NOT_FOUND','Заявка не найдена или недоступна');return t;}
}
