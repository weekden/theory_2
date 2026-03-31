/* cspell: disable */

//                                            Number
/*    Правила использования методов у чисел:

// После целой части числа ставим ДВЕ точки:
  5..toString();      // "5"
  123..toFixed(2);    // "123.00"

  5.toString();     // SyntaxError!

// Или в скобках:
  (5).toString();     // "5"
  (3.14).toFixed(1);  // "3.1"

*/

// Все методы возвращают СТРОКИ (кроме valueOf)

(10).toString(); // "10"
(10).toString(2); // "1010" (двоичная)
(3.14159).toFixed(2); // "3.14" округление до N знаков
(3.14159).toPrecision(3); // "3.14" точность (общее количество цифр)

// isNaN() пытается преобразовать аргумент в число.
Number.isNaN(NaN); // true (проверка на NaN)
Number.isNaN("hello"); // true

// конечное число
Number.isFinite(123); // true
Number.isFinite(Infinity); // false

// целое число
Number.isInteger(5.0); // true
Number.isInteger(5.5); // false

// Number.parseFloat() и Number.parseInt()
Number.parseInt("42px"); // 42
Number.parseInt("101", 2); // 5 (из двоичной)
Number.parseFloat("3.14cm"); // 3.14

// локализация
(1234567.89).toLocaleString("ru-RU"); // "1 234 567,89"
(1234567.89).toLocaleString("en-US"); // "1,234,567.89"
(1234.56).toLocaleString("de-DE", {
  style: "currency",
  currency: "EUR",
}); // "1.234,56 €"

// valueOf() - примитивное значение
let num = new Number(5);
num.valueOf(); // 5
