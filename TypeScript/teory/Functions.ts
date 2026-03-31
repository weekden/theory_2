/* cspell: disable */

/* 
Типы функций в TypeScript позволяют:
    Явно определять параметры и возвращаемые значения.
    Использовать необязательные параметры и параметры по умолчанию.
    Определять перегрузку функций для обработки различных типов входных данных.
    Управлять контекстом this в функциях.

 */

/*
1. Типы функций
    a. Явное указание типа функции
        function add(a: number, b: number): number
    
    b. Использование типов функций
        type MathOperation = (x: number, y: number) => number;

2. Необязательные параметры и параметры по умолчанию
    а. параметры по умолчанию
        function greet(name: string, greeting: string = "Hello"): string

    b. Необязательные параметры
        function logMessage(message: string, user?: string): void

3. Перегрузка функций        

*/

// 3. Перегрузка функций 

function combine(input1: number, input2: number): number;
function combine(input1: string, input2: string): string;
function combine(input1: any, input2: any): any {
    return input1 + input2;
}

console.log(combine(5, 10)); // 15
console.log(combine("Hello, ", "world!")); // "Hello, world!"
//console.log(combine(true, true)); // ошибка



// 4. Контекст this

/*
Эта функция принимает параметр this, который имеет тип { name: string }. 
Это означает, что this должен быть объектом, у которого есть свойство name типа string.
Внутри функции мы выводим значение this.name, что предполагает, что this будет ссылаться на объект, который содержит свойство name.
*/

function showThis(this: { name: string }) {
    console.log(this.name);
}

const obj2 = { name: "Alice", show: showThis };
obj2.show(); // "Alice"


///////////////////////////////////


type TypeChannelReturn = {
    name:string
}

type TypeChannelFunction = (name:string) => TypeChannelReturn;

const getChannel3 = (name:string):TypeChannelReturn => {
    return { name } 
}

const getChannel4:TypeChannelFunction = (name) => {
    return { name } 
}

///////////

const getNumbers = (...numbers: number[]) => {
    return numbers;
}

///////////////////////

// callback: (data: TypeChannelReturn) => void



/*      Передача функции 
- передается как стрелочная
- '() => void' это тип функции, которая не принимает аргументов и не возвращает значения.
*/
// Объявление типа функции, которая принимает строку и ничего не возвращает
let myFunc: (arg: string) => void;

function fn(name: string):void {
    console.log('hi')
}

// Присваивание функции myFunc
myFunc = fn;

// Пример вызова функций
myFunc('Alice'); // Выводит 'hi'

///////////////////////

const fn2: () => void = () => {
    console.log('fn2');
};