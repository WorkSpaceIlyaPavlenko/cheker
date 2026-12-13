# Проверка SupportDesk в ЛР4

Нужен Node.js 22 или новее. Из каталога проекта:

    node tests/lr4-runner.mjs results.json
    node --test tests/supportdesk.test.mjs
    node src/web.mjs

Интерфейс: http://127.0.0.1:3000/. Для проверки BUG-01 отправьте тему из трёх emoji и описание «После подключения возникла проблема». Форма должна остаться открытой и показать ошибку. Тема «wifi сеть» с тем же описанием должна сохранить заявку с категорией «Сеть».

Диаграммы: исходники creation-sequence.puml и components.puml. PNG построены PlantUML 1.2025.10. Для повторной сборки с уже установленными Java и Graphviz:

    java -jar plantuml.jar -charset UTF-8 -tpng docs/lr4/creation-sequence.puml docs/lr4/components.puml

Текст запроса и ответа ИИ находятся в ai-request.txt и ai-response.txt. Для защиты вручную разберите TC-02–TC-06 и BUG-01 и сформулируйте оценку предложений.
