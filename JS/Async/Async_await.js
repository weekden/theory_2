/* cspell: disable */

/*      async/await

- "async/await" - синтаксический сахар для работы с промисами
- обработка ошибок через "try/catch"

async: 
  - используется для объявления функции как асинхронной
  - всегда возвращает промис. 
  - если функция возвращает значение, оно автоматически оборачивается в промис.
  - если функция выбрасывает ошибку, она будет отклонена.
await: 
  - используется для ожидания выполнения промиса
  - приостанавливает выполнение функции до завершения промиса.
  - он может использоваться только внутри функции, объявленной с async.
  - если промис, ожидаемый с помощью await, отклоняется, управление передается в блок catch.

! Если вы используете await последовательно для нескольких независимых операций, это может привести к задержкам. 
! В таких случаях лучше использовать Promise.all().

*/

async function example() {
  return "Hello, World!";
}

example(); // Promise { [[PromiseStatus]]:resolved, [[PromiseValue]]:Hello, World! }
example().then((result) => console.log(result)); // Hello, World!

////////////////////////////////

async function fetchData() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!response.ok) {
      throw new Error("Ошибка сети: " + response.status); // передаем в catch
    }

    const data = await response.json();
    return data; // (10) [{…}, {…}, {…}, {…}, {…}, {…}, {…}, {…}, {…}, {…}]
  } catch (error) {
    // Error: Ошибка сети: 404
    throw new Error(error.message); // передаем в catch
  }
}

fetchData()
  .then((result) => console.log(result)) // (10) [{…}, {…}, {…}, {…}, {…}, {…}, {…}, {…}, {…}, {…}]
  .catch((error) => console.log("Можно обработать ошибку:", error)); // выводим ошибку Error: Ошибка сети: 404

////////////////////////////////

const obj = {
  async myMethod() {
    // method body
  },
};

(async function () {
  // async function body
})();

const myAsyncFunction = async () => {
  // function body
};