/* cspell: disable */

five(plus(seven(minus(three()))))

/*
Таким образом, вызов seven(minus(three())):
  three() возвращает 3
  minus(3) возвращает функцию left => left - 3
  seven(minus(3)) вызывает minus(3) с аргументом 7, возвращая 7 - 3 = 4
*/

// Функции для чисел от 0 до 9
function three(fn) { return fn ? fn(3) : 3; }
function five(fn) { return fn ? fn(5) : 5; }
function seven(fn) { return fn ? fn(7) : 7; }

// Функции для операций: каждая принимает правый операнд и возвращает функцию,
// которая ожидает левый операнд и выполняет операцию
function plus(num) {
    return function(arg) {
        return arg + num;
    }
}

function minus(num) {
    return function(arg) {
        return arg - num;
    }
}