# Трассировка
ФТ-01,02 → validateText → Validation → validation.mjs.
ФТ-03,04 → нормализация и Set → Categorizer → categorizer.mjs assess.
ФТ-05 версия 2 CR-01 → >=2 разных признаков → Categorizer/Service → assess/classifyAuto.
ФТ-06,07 → альтернативные категории → Categorizer/TicketService.create → categorizer.mjs/service.mjs.
ФТ-08 → validate, assess, save → TicketService/Repository → create/save.
ФТ-09 → владелец, список, карточка → TicketService → list/show.
ЛР1 шаги 1–2: validateText; 3–5: нормализация и токены; 6–7: evidence; 8–9: категория, причина, версия. Сохранено уточнение CR-01 из ЛР2.
