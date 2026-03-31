/* cspell: disable */

// Реализация функции для деления массива на чанки

function chunkArray(array, size) {
  const result = []; // Массив для хранения чанков

  for (let i = 0; i < array.length; i += size) {
    // Используем метод slice для получения чанка и добавляем его в результат
    const chunk = array.slice(i, i + size);
    result.push(chunk);
  }

  return result; // Возвращаем массив чанков
}

// Примеры использования
console.log(chunkArray([1, 2, 3, 4, 5], 2)); // [[1, 2], [3, 4], [5]]
console.log(chunkArray([1, 2, 3, 4, 5], 3)); // [[1, 2, 3], [4, 5]]
console.log(chunkArray([1, 2, 3, 4, 5], 1)); // [[1], [2], [3], [4], [5]]
console.log(chunkArray([], 2)); // []
