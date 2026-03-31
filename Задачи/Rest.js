/* cspell: disable */

// Реализация функции для суммы с использованием параметров остатка

function sum(...numbers) {
  // Используем метод reduce для вычисления суммы
  return numbers.reduce((accumulator, current) => accumulator + current, 0);
}

// Примеры использования
console.log(sum(1, 2, 3)); // 6
console.log(sum(10, 20, 30, 40)); // 100
console.log(sum(5, 15, 25, 35, 45)); // 125
console.log(sum()); // 0 (если не переданы аргументы)
