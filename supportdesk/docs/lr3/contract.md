# Локальный API v1
Фабрика createApi(file) возвращает функцию (operation,input) -> Envelope.
Успех: {ok:true,data:object|array}; отказ: {ok:false,error:{code:string,message:string,details:object}}.
classifyAuto({title:string[5..100],description:string[10..2000]}) -> assessment {categoryId,candidates,evidence,reason,ruleSetId:2}. Пробелы по краям удаляются. Ошибки VALIDATION, NEEDS_CLARIFICATION, NO_MATCH. Не обращается к файлу.
create({ownerId:string,title,description}) -> Ticket. Ошибки VALIDATION, NOT_FOUND, STORAGE. Неоднозначность и отсутствие признаков не являются отказом создания: сохраняются специальные категории.
list({ownerId:string}) -> Ticket[]. Ошибки VALIDATION, NOT_FOUND, STORAGE. Возвращает записи только учебного владельца.
show({ownerId:string,id:positiveSafeInteger}) -> Ticket. Ошибки VALIDATION, NOT_FOUND, STORAGE. Чужой и отсутствующий номер возвращают одинаковый NOT_FOUND.
Неизвестная операция: UNKNOWN_OPERATION; непредвиденная ошибка: INTERNAL без внутренних деталей. CLI отражает ok=false ненулевым кодом процесса.
Внутренний API работает внутри одного процесса. HTTP-обёртка web.mjs: POST /api/classifyAuto и /api/create; GET /api/list и /api/show. Успех 200; VALIDATION 400; NEEDS_CLARIFICATION 409; NO_MATCH 422; NOT_FOUND 404; STORAGE/INTERNAL 500. Неверный JSON 400, тело более 16384 байт 413, неизвестный маршрут 404.
