/* cspell: disable */

// Реализация приватного счетчика с использованием замыканий

function createCounter() {
  let count = 0; // Приватная переменная для хранения значения счетчика

  return {
    increment: function () {
      count++; // Увеличиваем счетчик
    },
    decrement: function () {
      count--; // Уменьшаем счетчик
    },
    getValue: function () {
      return count; // Возвращаем текущее значение счетчика
    },
  };
}

// Пример использования
const counter = createCounter();

console.log(counter.getValue()); // 0
counter.increment();
console.log(counter.getValue()); // 1
counter.increment();
console.log(counter.getValue()); // 2
counter.decrement();
console.log(counter.getValue()); // 1
