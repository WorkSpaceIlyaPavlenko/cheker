import {AppError} from './validation.mjs';
import {TicketService} from './service.mjs';
import {JsonRepository} from './repository.mjs';
export function createApi(file){const service=new TicketService(new JsonRepository(file));return (operation,input)=>{try{if(!['classifyAuto','create','list','show'].includes(operation))throw new AppError('UNKNOWN_OPERATION','Неизвестная операция');return {ok:true,data:service[operation](input)};}catch(e){return {ok:false,error:{code:e instanceof AppError?e.code:'INTERNAL',message:e instanceof AppError?e.message:'Внутренняя ошибка',details:e instanceof AppError?e.details:{}}};}};}
