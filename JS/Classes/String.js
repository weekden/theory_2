/* cspell: disable */

let str = "Hello, world!";
str.length; // 13

str.charAt(0); // "H"              charAt(index)
"abc".charCodeAt(0); // 97 (код символа 'a')
str.indexOf("world"); // 7         indexOf(searchValue, fromIndex?)
str.lastIndexOf("world"); // 8     lastIndexOf(searchValue, fromIndex?)

str.startsWith();
str.endsWith();

str.slice(0, 5); // "Hello"        slice(start, end)
str.substring(0, 5); // "Hello"    substring(start, end) ---- не принимает -1
// substr(start, length) - УСТАРЕЛ, но работает
console.log(str.substr(6, 5)); // "World" (с 6 индекса 5 символов)

str.toLowerCase(); // "hello, world!"
str.toUpperCase(); // "HELLO, WORLD!"

str.trim(); // " Hello, world! " => "Hello, world!"
str.trimStart();
str.trimEnd();

str.split(", "); // ["Hello", "world!"]    split(separator)

str.repeat(3);
str.replace("world", "JavaScript"); // "Hello, JavaScript!"
str.replaceAll("l", "L"); // // "HeLLo, JavaScript!"

str.includes("HeLLo"); // true

"5".padStart(3, "0"); // "005" (дополняет слева)
"5".padEnd(3, "0"); // "500" (дополняет справа)
"hi".padStart(5, "-"); // "---hi"

// Регулярные выражения со строками:

str = "My email is test@example.com and phone is 123-456-7890";

// match - найти совпадения
let emails = str.match(/\S+@\S+\.\S+/g); // ["test@example.com"]
let phones = str.match(/\d{3}-\d{3}-\d{4}/g); // ["123-456-7890"]

// search - найти позицию
let pos = str.search(/@/); // 13 (позиция символа @)

// test - проверить наличие
let hasEmail = /\S+@\S+\.\S+/.test(str); // true

//
//
/*    Строковые шаблоны (Template Literals)
  Многострочные строки ``
  Интерполяция выражений ${}

заключаются в обратные кавычки (``).

*/

let multiLineString = `Это первая строка.

Это вторая строка.`;

let greeting = `Привет, меня зовут ${name}, и мне ${age} лет.`;




//        localeCompare() - сравнение строк с учетом локали

// localeCompare() учитывает правила языка
console.log("ä".localeCompare("z", "de")); // -1 (ä идет перед z в немецком)
console.log("ä".localeCompare("z", "sv")); // 1 (ä идет после z в шведском)

// Сортировка массива с учетом локали
let words = ["äpple", "zebra", "apple"];
words.sort((a, b) => a.localeCompare(b, "en"));
console.log(words); // ["apple", "äpple", "zebra"]