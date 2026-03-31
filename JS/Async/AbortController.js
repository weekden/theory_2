/* cspell: disable */

/*          AbortController --- прерывание запроса

AbortController, который можно использовать для отмены не только fetch, но и других асинхронных задач.
Шаг 1: создаём контроллер: let controller = new AbortController();
Шаг 2: передайте свойство signal опцией в метод fetch:
Шаг 3: чтобы прервать выполнение fetch, вызовите controller.abort():

*/

const controller = new AbortController();
const signal = controller.signal;

fetch("https://jsonplaceholder.typicode.com/users/1", { signal })
  .then()
  .then()
  .catch();

// Отмена запроса
controller.abort();
