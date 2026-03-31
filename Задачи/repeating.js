/* cspell: disable */

// Полифилл для String.repeating

if (!String.prototype.repeating) {
  String.prototype.repeating = function (count) {
    // Приводим контекст к строке
    const str = String(this);

    // Проверяем, является ли count целым числом
    if (typeof count !== "number" || count < 0 || !Number.isInteger(count)) {
      return ""; // Возвращаем пустую строку для некорректных значений
    }

    // Используем метод repeat для повторения строки
    return str.repeat(count);
  };
}

// Пример использования:
console.log("hello world".repeating(3)); // 'hello worldhello worldhello world'
console.log("hello world".repeating(0)); // ''
console.log("hello world".repeating(-1)); // ''
console.log("hello world".repeating(2.5)); // ''
console.log("hello world".repeating(1)); // 'hello world'
