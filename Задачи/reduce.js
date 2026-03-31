/* cspell: disable */

// Полифилл для Array.reduce

if (!Array.prototype.reduce) {
  Array.prototype.reduce = function (callback, initialValue) {
    // Проверяем, является ли callback функцией
    if (typeof callback !== "function") {
      throw new TypeError(callback + " is not a function");
    }

    // Проверяем, является ли массив пустым
    if (this == null) {
      throw new TypeError("Array.prototype.reduce called on null or undefined");
    }

    const array = Object(this); // Приводим контекст к объекту
    const length = array.length >>> 0; // Получаем длину массива
    let accumulator = initialValue; // Инициализируем аккумулятор
    let startIndex = 0; // Начальный индекс

    // Если начальное значение не передано, используем первый элемент массива
    if (arguments.length === 1) {
      // Ищем первый элемент, который не является "пустым"
      while (startIndex < length && !(startIndex in array)) {
        startIndex++;
      }

      // Если не найдено ни одного элемента, выбрасываем ошибку
      if (startIndex === length) {
        throw new TypeError("Reduce of empty array with no initial value");
      }

      accumulator = array[startIndex++]; // Устанавливаем аккумулятор в первый найденный элемент
    }

    // Проходим по массиву и применяем callback
    for (let i = startIndex; i < length; i++) {
      if (i in array) {
        // Проверяем, существует ли элемент
        accumulator = callback(accumulator, array[i], i, array);
      }
    }

    return accumulator; // Возвращаем итоговое значение аккумулятора
  };
}

// Пример использования:
const array = [1, 2, 3, 4];
const sum = array.reduce((acc, current) => acc + current, 0);
console.log(sum); // 10

const product = array.reduce((acc, current) => acc * current);
console.log(product); // 24
