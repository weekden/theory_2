/* cspell: disable */

// Реализация функции мемоизации

function memoize(fn) {
  const cache = {}; // Объект для хранения кэшированных результатов

  return function (...args) {
    const key = JSON.stringify(args); // Создаем уникальный ключ на основе аргументов

    // Проверяем, есть ли результат в кэше
    if (cache[key]) {
      return cache[key]; // Возвращаем кэшированный результат
    }

    // Вызываем оригинальную функцию и сохраняем результат в кэше
    const result = fn(...args);
    cache[key] = result; // Кэшируем результат

    return result; // Возвращаем результат
  };
}

// Пример использования:
function expensiveFunction(num) {
  console.log("Выполняется дорогостоящая функция...");
  // Имитация долгих вычислений
  for (let i = 0; i < 1e9; i++) {}
  return num * 2;
}

const memoizedFunction = memoize(expensiveFunction);

console.log(memoizedFunction(5)); // Выполняется дорогостоящая функция... 10
console.log(memoizedFunction(5)); // 10 (результат из кэша)
console.log(memoizedFunction(10)); // Выполняется дорогостоящая функция... 20
console.log(memoizedFunction(10)); // 20 (результат из кэша)
