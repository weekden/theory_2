/* cspell: disable */

if (!Array.prototype.flat) {
  Array.prototype.flat = function(depth = 1) {
    // Преобразуем depth в целое число
    const d = Math.floor(depth) || 0;

    // Функция для рекурсивного сглаживания массива
    const flatten = (arr, depth) => {
        return arr.reduce((acc, item) => {
            // Если item - массив и depth больше 0, продолжаем сглаживание
            if (Array.isArray(item) && depth > 0) {
                return acc.concat(flatten(item, depth - 1));
            }
            // В противном случае добавляем элемент в аккумулятор
            return acc.concat(item);
        }, []);
    };

    // Вызываем flatten с текущим массивом и заданной глубиной
    return flatten(this, d);
  };
}
