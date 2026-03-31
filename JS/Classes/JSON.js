/* cspell: disable */

/*          JSON (JavaScript Object Notation) — это простой формат для обмена данными, основанный на синтаксисе JavaScript.

 - Это строка (не объект!)
 - Используется для передачи данных между клиентом и сервером
 - Легко читается людьми и компьютерами
 - Не зависит от языка программирования

❌ Что НЕЛЬЗЯ в JSON:

 - Функции, методы
 - Комментарии
 - Одинарные кавычки
 - Запятая после последнего элемента
 - Не заключенные в кавычки ключи



JSON.stringify() — преобразует объект JavaScript в строку JSON
JSON.parse() — преобразует строку JSON обратно в объект JavaScript

*/
const user = {
  name: "Alice",
  age: 25,
  password: "secret",
};

// Только определенные свойства
console.log(JSON.stringify(user, ["name", "age"]));
// Результат: '{"name":"Alice","age":25}'

//
//

// С форматированием (для читаемости)
console.log(JSON.stringify(user, null, 4));
/* Результат:
{
    "name": "Alice",
    "age": 25,
    "password": "secret"
}
*/
