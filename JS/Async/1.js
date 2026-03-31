/* cspell: disable */

/*     Асинхронное программирование

В JS всегда один поток
Event loop (цикл событий) — это механизм, который позволяет JavaScript выполнять асинхронные операции.
Когда выполняется код, он помещается в стек вызовов (call stack).
Стек вызовов - это: "LIFO" (Last In, First Out) что выполняется прямо сейчас
Если встречается асинхронная операция, она передается в соответствующий API (например, Web API).
Когда асинхронная операция завершается, колбэк помещается в очередь колбеков (callback queue).
Event loop постоянно проверяет стек вызовов и очередь. 
Если стек пуст, он берет колбэк из очереди и помещает его в стек для выполнения.

"Race condition" (состояние гонки) 
— это ситуация, когда два или более асинхронных процесса пытаются изменить одно и то же состояние одновременно.

Промисы, async/await, обработка ошибок, работа с API и запросами (например, с использованием fetch) позволяет выполнять задачи, не блокируя основной поток выполнения.

включают:
- "Promise" - микротаск — это объект, который представляет результат асинхронной операции. , 
- "async/await" - микротаск -, что упрощает синтаксис работы с промисами и делает код более читаемым. Функция всегда возвращает промис.
- Fetch .then() -  Микрозадачи
- Сам fetch запрос -  Макрозадача
- SetTimeout() SetInterval() - webapi -> макротаски

AJAX — это фундаментальная технология веб-разработки, которая позволяет обновлять данные на странице без её полной перезагрузки.

  AJAX = Asynchronous JavaScript And XML
  (Асинхронный JavaScript и XML)

  Проще говоря: технология, которая позволяет отправлять запросы к серверу и получать ответы "в фоне", не перезагружая страницу.

*/

//console: 1, constructor, 4, 6, q1, q3, p2, p3, q3.1, q3.2, q3.3, q3.4, 3,  q2, q4, p1, 5, 2
//stack: t1
//micro:
//macro:
//webapi

console.log("1");

queueMicrotask(() => {
  //q1
  console.log("q1");
});

setTimeout(() => {
  //t1
  console.log("2");
}, 100);

setTimeout(() => {
  //t2
  console.log("3");
  queueMicrotask(() => {
    //q2
    console.log("q2");
  });
}, 0);

new Promise((resolve, reject) => {
  console.log("constructor");
  queueMicrotask(() => {
    //q3
    console.log("q3");

    queueMicrotask(() => {
      //q3.1
      console.log("q3.1");
      queueMicrotask(() => {
        //q3.2
        console.log("q3.2");
        queueMicrotask(() => {
          //q3.3
          console.log("q3.3");
          queueMicrotask(() => {
            //q3.4
            console.log("q3.4");
          });
        });
      });
    });
  });

  console.log("4");

  setTimeout(() => {
    // t3
    queueMicrotask(() => {
      //q4
      console.log("q4");
    });

    resolve("p1");
  }, 0);
}).then(console.log); //p1

Promise.resolve("p2").then(console.log); //p2

setTimeout(() => {
  //t4
  console.log("5");
}, 0);

Promise.reject("p3").catch(console.log); //p3

console.log("6");
