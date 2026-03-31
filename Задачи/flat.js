/* cspell: disable */

// Полифилл для Array.flat

if (!Array.prototype.flat) {
  Array.prototype.flat = function (depth = 1) {
    // Убедимся, что depth — это неотрицательное целое число
    if (depth < 0) {
      throw new RangeError("Глубина должна быть неотрицательным целым числом");
    }

    // Преобразуем depth в целое число
    depth = Math.floor(depth);

    // Вспомогательная функция для "разглаживания" массива
    const flatten = (arr, currentDepth) => {
      // Если текущая глубина равна 0, возвращаем массив как есть
      if (currentDepth === 0) {
        return arr.slice();
      }

      return arr.reduce((acc, item) => {
        // Если элемент — это массив и мы еще не достигли текущей глубины
        if (Array.isArray(item) && currentDepth > 0) {
          // Конкатенируем "разглаженный" элемент в аккумулятор
          return acc.concat(flatten(item, currentDepth - 1));
        } else {
          // В противном случае просто добавляем элемент в аккумулятор
          return acc.concat(item);
        }
      }, []);
    };

    return flatten(this, depth);
  };
}

// Пример использования:
const nestedArray = [1, [2, [3, 4], 5], 6];
console.log(nestedArray.flat()); // [1, 2, [3, 4], 5, 6]
console.log(nestedArray.flat(1)); // [1, 2, [3, 4], 5, 6]
console.log(nestedArray.flat(2)); // [1, 2, 3, 4, 5, 6]
console.log(nestedArray.flat(Infinity)); // [1, 2, 3, 4, 5, 6]
