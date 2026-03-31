/* cspell: disable */

if (!Array.prototype.reduce) {
    Array.prototype.reduce = function(callback, initialValue) {
        if (this == null) {
            throw new TypeError('Array.prototype.reduce called on null or undefined');
        }
        if (typeof callback !== 'function') {
            throw new TypeError(callback + ' is not a function');
        }

        const O = Object(this); // Преобразуем this в объект
        const len = O.length >>> 0; // Получаем длину массива
        let accumulator = initialValue; // Начальное значение аккумулятора
        let k = 0; // Индекс для перебора элементов

        // Если начальное значение не передано, используем первый элемент массива
        if (arguments.length === 1) {
            while (k < len && !(k in O)) {
                k++; // Пропускаем "пустые" элементы
            }
            if (k >= len) {
                throw new TypeError('Reduce of empty array with no initial value');
            }
            accumulator = O[k++]; // Устанавливаем аккумулятор на первый элемент
        }

        // Перебираем оставшиеся элементы массива
        for (; k < len; k++) {
            if (k in O) {
                accumulator = callback(accumulator, O[k], k, O); // Применяем функцию-аккумулятор
            }
        }

        return accumulator; // Возвращаем результат
    };
}
