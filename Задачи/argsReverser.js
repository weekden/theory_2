/* cspell: disable */

// Реализация функции argumentsReverser

function argumentsReverser(fn) {
  return function (...args) {
    // Переворачиваем порядок аргументов
    const reversedArgs = args.reverse();
    // Вызываем оригинальную функцию с перевернутыми аргументами
    return fn(...reversedArgs);
  };
}

// Пример функции, которую будем использовать
function greet(firstName, lastName) {
  return `Привет, ${firstName} ${lastName}!`;
}

// Создаем новую функцию с перевернутыми аргументами
const reversedGreet = argumentsReverser(greet);

// Примеры использования
console.log(reversedGreet("Иван", "Иванов")); // Привет, Иванов Иван!
console.log(reversedGreet("Мария", "Петрова")); // Привет, Петрова Мария!
