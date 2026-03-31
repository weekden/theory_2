/* cspell: disable */

// Полифилл для String.padStart

if (!String.prototype.padStart) {
  String.prototype.padStart = function (targetLength, padString = " ") {
    // Приводим targetLength к целому числу
    const len = parseInt(targetLength, 10);

    // Если длина строки уже больше или равна целевой длине, возвращаем строку как есть
    if (str.length >= len) {
      return str;
    }

    // Вычисляем, сколько символов нужно добавить
    const totalPadLength = len - str.length;

    // Вычисляем, сколько раз нужно повторить padString
    const repeatCount = Math.ceil(totalPadLength / padString.length);

    // Создаем строку с добавлением padString
    const paddedString = padString.repeat(repeatCount).slice(0, totalPadLength);

    // Возвращаем результирующую строку
    return paddedString + str;
  };
}

// Пример использования:
console.log("hello".padStart(10)); // '     hello'
console.log("hello".padStart(10, "*")); // '*****hello'
console.log("hello".padStart(10, "abc")); // 'abcabhello'
console.log("hello".padStart(3)); // 'hello' (длина уже больше)
console.log("hello".padStart(10, "")); // 'hello' (пустая строка как padString)
