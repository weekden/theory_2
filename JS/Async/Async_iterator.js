/* cspell: disable */

/*      Async iterator --- for await...of

Async iterator — это объект, который позволяет итерировать асинхронные данные с помощью for await...of
В отличие от обычного итератора, который возвращает значения синхронно, async iterator возвращает промисы

"async function*" --- указывает на то, что это асинхронный генератор.
"yield" --- каждое выражение yield возвращает промис. 
  Когда вы вызываете асинхронный генератор, он не выполняет код сразу, 
  а возвращает объект-итератор, который можно использовать для получения значений.

*/

async function* asyncGenerator() {
  yield Promise.resolve(1);
  yield Promise.resolve(2);
  yield Promise.resolve(3);
}

(async () => {
  for await (const value of asyncGenerator()) {
    console.log(value); // 1, 2, 3
  }
})();
