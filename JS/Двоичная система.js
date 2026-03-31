/* cspell: disable */

/*  
number.toString(radix) - число в строку
  radix - основание системы счисления (от 2 до 36):

parseInt(string, radix) - строка в число

*/

//                      Для преобразования целых чисел ( number => string )

const num = 255;

// В разные системы счисления
console.log(num.toString(2)); // "11111111" (двоичная)
console.log(num.toString(8)); // "377"      (восьмеричная)
console.log(num.toString(10)); // "255"      (десятичная)
console.log(num.toString(16)); // "ff"       (шестнадцатеричная)

// Можно и для дробных чисел
console.log((10.5).toString(2)); // "1010.1"

// Можно и для дробных чисел
console.log((10.5).toString(2)); // "1010.1"

//                        Преобразование двоичных строк ( string => number )

console.log(parseInt("11111111", 2));  // 255
console.log(parseInt("377", 8));       // 255  
console.log(parseInt("255", 10));      // 255
console.log(parseInt("ff", 16));       // 255


// Без указания radix - может быть неожиданное поведение!
console.log(parseInt("08"));    // 8 в старых браузерах, 0 в новых
console.log(parseInt("08", 10)); // Всегда 8 (правильно)