/* cspell: disable */

// Реализация функции customFilter

function customFilter(array, callback) {
  const result = []; // Массив для хранения отфильтрованных элементов

  // Проходим по каждому элементу входного массива
  for (let i = 0; i < array.length; i++) {
    // Проверяем, является ли текущий элемент "истинным" по условию колбэк-функции
    if (callback(array[i], i, array)) {
      result.push(array[i]); // Если да, добавляем его в результат
    }
  }

  return result; // Возвращаем массив отфильтрованных элементов
}

// Примеры использования
const numbers = [1, 2, 3, 4, 5, 6];

// Фильтруем четные числа
const evenNumbers = customFilter(numbers, (num) => num % 2 === 0);
console.log(evenNumbers); // [2, 4, 6]

// Фильтруем числа больше 3
const greaterThanThree = customFilter(numbers, (num) => num > 3);
console.log(greaterThanThree); // [4, 5, 6]

// Фильтруем числа меньше 0 (не будет найдено)
const lessThanZero = customFilter(numbers, (num) => num < 0);
console.log(lessThanZero); // []
