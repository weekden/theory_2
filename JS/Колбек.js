/* cspell: disable */

/*                        Колбэки
Колбэк — это функция, которую вы передаете в другую функцию в качестве аргумента. 
Эта переданная функция будет вызвана позже, когда произойдет какое-то событие или завершится асинхронная операция.
Колбэки часто используются для обработки асинхронных операций, таких как запросы к серверу, таймеры и события.

*/

// Представьте, что вы заказываете пиццу.
// Вы звоните в пиццерию и говорите, что хотите пиццу, а затем оставляете свой номер телефона.
// Когда пицца будет готова, они вам позвонят.
// В этом примере ваш номер телефона — это колбэк.

function orderPizza(callback) {
  setTimeout(() => {
      const pizza = "Пицца готова!";
      callback(pizza); // Когда пицца готова, вызываем колбэк, т.е console.log с переменной из этой функции
  }, 2000); // Имитация времени приготовления пиццы
}

orderPizza((pizza) => {
  console.log(pizza); // "Пицца готова!"
});


// Колбэк в колбэке "адской пирамидой вызовов".

function fetchData(callback) {
  setTimeout(() => {
      // какие-то вычесления долгие
      const data = { id: 1, name: "John Doe" };
      callback(data); // Передаем данные в колбэк
  }, 1000);
}

function processData(data, callback) {
  setTimeout(() => {
      // какие-то вычесления долгие
      const processedData = { ...data, processed: true };
      callback(processedData); // Передаем обработанные данные
  }, 1000);
}

// Используем колбэки в колбэках (объеденяем)
fetchData((data) => {
  console.log("Полученные данные:", data); // { id: 1, name: "John Doe" }
  processData(data, (processedData) => {
      console.log("Обработанные данные:", processedData); // { id: 1, name: "John Doe", processed: true }
  });
});



// Решение проблемы "адской пирамиды вызовов"

function fetchData() {
  return new Promise((resolve, reject) => {
      setTimeout(() => {
          const data = { id: 1, name: "John Doe" };
          resolve(data); // Успешно полученные данные
      }, 1000);
  });
}

fetchData()
  .then(data => {
      console.log("Полученные данные:", data);
      return processData(data); // Возвращаем обработанные данные
  })
  .then(processedData => {
      console.log("Обработанные данные:", processedData);
  })








// Перехват ошибок
// Когда вы работаете с асинхронными операциями, важно обрабатывать ошибки.
// Один из распространенных способов — передавать ошибку в качестве первого аргумента колбэка.

function fetchData(callback) {
  setTimeout(() => {
      const error = null; // Или new Error("Ошибка загрузки данных");
      const data = { id: 1, name: "John Doe" };
      callback(error, data); // Передаем ошибку и данные
  }, 1000);
}

fetchData((error, data) => {
  if (error) {
      console.error("Ошибка:", error);
  } else {
      console.log("Полученные данные:", data);
  }
});



