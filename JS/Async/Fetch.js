/* cspell: disable */

/*        Fetch API

Позволяет выполнять сетевые запросы для получения ресурсов

-> использует метод fetch(url) для отправки запроса 
  -> автоматически создает промис (для выполнения кода асинхронно)
    -> Fulfilled => возвращается объект Response с результатом
      -> дальше нужно проверить был ли запрос успешным (Response.ok или Response.status):
        -> true: методы для работы с ответами, такие как response.json(), text(), blob() и другие
        -> false: обрабатываем ошибку сами (напрмиер, throw new Error())
    -> Rejected => если запрос завершится с ошибкой (проблемы с сетью, неправильного URL), промис будет отклонен.
      -> переходим в .catch()


Метод fetch(url), автоматически создает промис и обрабатывает запрос асинхронно
При завершении выполнения, возвращает результат в объекте Response.

- использовать then() и catch() для обработки результатов и ошибок.
- выполнения запросов с различными методами, такими как GET, POST, PUT, DELETE и другими.
- , что упрощает обработку данных.

Метод fetch(), возвращает промис, разрешающийся в объект Response, что позволяет обрабатывать ответ асинхронно.

fetch(url, options)
  url: Строка, представляющая URL, к которому будет выполнен запрос.
  options: (необязательный) Объект, содержащий настройки запроса, такие как метод (GET, POST и т.д.), заголовки, тело запроса и другие параметры.

Объект Response:

Свойства:
  - status: Код состояния HTTP (200, 404)
  - statusText: Текстовое описание статуса ("OK" для 200).
  - headers: Заголовки ответа, доступные через объект Headers.
  - ok: Булевое значение, указывающее, был ли запрос успешным (код состояния в диапазоне 200-299).
  - url: URL, по которому был выполнен запрос

Методы:
  - json(): Преобразует ответ в JSON-формат. Возвращает промис, который разрешается в объект JavaScript.
  - text(): Преобразует ответ в текст. Возвращает промис, который разрешается в строку.
  - blob(): Преобразует ответ в объект Blob, который представляет собой бинарные данные.
  - formData(): Преобразует ответ в объект FormData, который представляет собой данные формы.

Response 
  body: ReadableStream {locked: false}
  bodyUsed: false
  headers: Headers {}
  ok: true
  redirected: false
  status: 200
  statusText: ""
  type: "cors"
  url: "https://jsonplaceholder.typicode.com/users/1"
  [[Prototype]]: Response 

*/

// Простой GET-запрос --- fetch(url)
fetch("https://jsonplaceholder.typicode.com/users/1")
  .then((response) => {
    console.log(
      "🚀 ~ response.ok response.status:",
      response.ok,
      response.status
    );
    if (!response.ok) {
      throw new Error("Ошибка сети: " + response.status); // 404 ('https://jsonplaceholder.typicode.com/users/11')
    }
    return response.json(); // Promise
  })
  .then((data) => {
    console.log("Полученные данные:", data); // {id: 1, name: 'Leanne Graham', …}
  })
  .catch((error) => {
    console.error("Ошибка при получении данных:", error); // Ошибка при получении данных:{ Ошибка сети: 404 } ('.../users/11')
  })
  .finally(() => console.log("Делаем что-то сделать независимо от результата"));

//  POST-запрос --- fetch(url, options)
fetch("https://jsonplaceholder.typicode.com/posts", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    title: "foo",
    body: "bar",
    userId: 1,
  }),
})
  .then((response) => {
    if (!response.ok) {
      throw new Error("Ошибка сети: " + response.status);
    }
    return response.json();
  })
  .then((data) => {
    console.log("Данные успешно отправлены:", data);
  })
  .catch((error) => {
    console.error("Ошибка при отправке данных:", error);
  });
