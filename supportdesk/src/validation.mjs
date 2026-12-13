export class AppError extends Error{constructor(code,message,details={}){super(message);this.code=code;this.details=details;}}
export function validateText(title,description){
 if(typeof title!=='string'||typeof description!=='string')throw new AppError('VALIDATION','Тема и описание должны быть строками');
 title=title.trim();description=description.trim();
 if(Array.from(title).length<5||Array.from(title).length>100)throw new AppError('VALIDATION','Тема: 5–100 символов',{field:'title'});
 if(Array.from(description).length<10||Array.from(description).length>2000)throw new AppError('VALIDATION','Описание: 10–2000 символов',{field:'description'});
 return {title,description};
}
export function validateId(id){if(!Number.isSafeInteger(id)||id<1)throw new AppError('VALIDATION','Номер должен быть положительным целым');return id;}
