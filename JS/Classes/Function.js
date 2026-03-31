/* cspell: disable */

/*    
Функции:
  Чистые - всегда возвращают один и тот же результат при одним и тех же входных данных (из можно кешировать)
  Нечистые - разный результат. Например в функции Math.random


Три типа функций в JavaScript являются экземплярами класса Function, 
  что позволяет им использовать методы и свойства, определенные в Function.prototype. 

Обычные функции : выполнение операция
  - определяются с помощью ключевого слова 'function' (кроме стрелочных)
  - могут быть вызваны напрямую  // greet();

  Function Declaration  ---  function name() {}
    - всплывают, т.е. могут быть использованы до ее объявление
    - всегда именованы
    - this зависит от того как фукция вызвана (в строгом this = undefined, в несрогом = window)
  Function Expression  ---  const fn = function() {} (в перемнную) | fn: function () {} (как метод)
    - становится доступной после присваивания переменной
    - могут быть именнованными или анонимными 
    - this зависит от того как фукция вызвана
  Arrow Function --- сonst fn = () => {} // () => {}
    - не всплывают
    - могут быть именнованными или анонимными
    - нет своего this, определяется во время создания, и больше не меняется
    - нет arguments

Функции-конструкторы: создание объектов
  - определяются с помощью ключевого слова 'function'
  - Они вызываются с помощью оператора 'new'
  - предназначены для создания объектов // functoin Person(name) { this.name = ''; ... }
  - возвращают объект

new Function(...): создание функций
  - не определяются
  - Они вызываются с помощью new Function(...)
  - предназначены для создания функций из строк
  - возвращают функцию


Лексическое окружение - структура с информацией о переменных,  доступных в определенном контексте
  - создается при создании функции
  - хранит ссылку на родительске лексическое окружение
  - хранит переменные, объявленние в текущем контексте.

  Контекст: 
    - определяет к какому объекту относится this
    - изменяется
  Лексическое окружение:
    - определяет какие переменные доступны
    - неизменно

Функциональные шаблоны (паттерны) :

  1. Калбэки (Callbacks) - это функции, которые передаются в качестве аргумента другой функции 
    и выполняются в определенный момент времени, когда это необходимо. 
    Калбэки используются для асинхронного программирования

    doSomething(function() {
      console.log("Задача завершена!");
    });

  2. IIFE (Immediately Invoked Function Expression) - это функция, которая объявляется и вызывается сразу же. 
    используются для создания закрытых областей видимости и предотвращения загрязнения глобальной области видимости.
    могут использоваться для создания модулей

    (function() {})()

  3. Замыкание (Closure) - это функция, у которой есть доступ к переменным из внешней области видимости

  4. Рекурсия - это когда функция вызывает сама себя в своем теле.

  5. Функциональные композиции - это комбинирование двух или более функций таким образом, 
    что результат одной функции передается в качестве аргумента другой функции. 

    function compose(f, g) {
      return function(x) {
        return f(g(x));
      };
    }

    const result = compose(addOne, multiplyByTwo)(5);
  
  6. Высшие порядковые функции - эти функции принимают в качестве аргумента другие функции.
    - Такие как map, filter, reduce, forEach и другие, и применяют их к каждому элементу массива.
    - собственные функции высшего порядка function applyToEach(array, callback)

  7. Керрирование (Currying) - цепочка функций
      
    curriedMultiply(5)(3)

  8. Частичные функции (Partial functions) - в которых некоторые аргументы уже заданы, а другие оставлены открытыми. (что-то типа bind)
    
    const helloGreet = name => greet("Hello", name);

  9. Декораторы функций - функции, которые расширяют поведение других функций.
  10. Генераторы - функции, которые могут приостанавливать выполнение

*/

// Высшие порядковые функции
const numbers = [1, 2, 3, 4, 5];

const doubled = numbers.map(function (x) {
  return x * 2;
});

console.log(doubled); // [2, 4, 6, 8, 10]

const evens = numbers.filter(function (x) {
  return x % 2 === 0;
});

console.log(evens); // [2, 4]

//
//
/* 
Керрирование (Currying) - это техника, при которой функция с несколькими аргументами превращается в цепочку функций, 
  каждая из которых принимает только один аргумент.
*/

function multiply(x, y) {
  return x * y;
}

// Керрирование функции multiply
const curriedMultiply = (x) => (y) => x * y;

console.log(curriedMultiply(5)(3)); // 15

//
//
/* 
Частичные функции (Partial functions) - это функции, в которых некоторые аргументы уже заданы, а другие оставлены открытыми. 
*/

function greet(greeting, name) {
  return `${greeting}, ${name}!`;
}

// Создание частичной функции с заданным приветствием "Hello"
const helloGreet = (name) => greet("Hello", name);

console.log(helloGreet("Alice")); // "Hello, Alice!"

//
//
//
// Генераторы

function* numberGenerator() {
  yield 1;
  yield 2;
  yield 3;
}

// Использование
const gen = numberGenerator();
console.log(gen.next()); // { value: 1, done: false }
console.log(gen.next()); // { value: 2, done: false }
console.log(gen.next()); // { value: 3, done: false }
console.log(gen.next()); // { value: undefined, done: true }

//
//
//
/*    new Function(...)
Function() может вызываться как с, так и без new.
имеет доступ только к глобальным переменным, чтобы избежать сокращения названий (глобальные не сокращаются при компиляции) 

new Function(functionBody)
new Function(arg1, functionBody)
new Function(arg1, ...argN, functionBody)
*/

const sum = new Function("a", "b", "return a + b");
console.log("sum:", sum); // sum: ƒ anonymous(a,b) {return a + b}
console.log(sum(2, 6)); // 8

/*    Функция конструктор

- Имя функции должно начинаться с заглавной буквы (это соглашение, но не обязательное). --- function Person
- Внутри функции используется ключевое слово this для установки свойств объекта. --- this.name = name; 
- вызывается с помощью оператора new. --- const person = new Person('Алекс', 25);

Если вы создаете много экземпляров, каждый экземпляр будет иметь свою собственную копию метода, 
что может привести к избыточному потреблению памяти.
*/

function Person(name, age) {
  this.name = name; // Свойство экземпляра

  // Приватные переменные
  let privateAge = age;

  // Метод экземпляра
  this.introduce = function () {
    console.log(`Привет, меня зовут ${this.name} и мне ${getAge()} лет.`);
  };

  // Приватный метод
  function getAge() {
    return privateAge;
  }
}

// проверка на new
function sum2(a, b) {
  console.log(new.target);
  if (new.target) {
    return { sum: a + b };
  }
  return a + b;
}

// Создаем экземпляр
const person1 = new Person("Алекс", 25);
const person2 = new Person("Миша", 22);
console.log("person1:", person1); // Person { name: 'Алекс', age: 25, introduce: [Function (anonymous)] }
console.log("personAge:", person1.privateAge); // undefined
person1.introduce(); // Привет, меня зовут Алекс и мне 25 лет.
console.log(
  "person1.introduce === person2.introduce:",
  person1.introduce === person2.introduce
); // false

/* 
Каждый экземпляр объекта, созданный с помощью конструктора, будет иметь свою собственную копию метода, 
если метод определен внутри конструктора.
Это может привести к избыточному потреблению памяти

Мы создаем два экземпляра person2 и person3, и оба могут использовать один и тот же метод introduce.
*/

function Person2(name, age) {
  this.name = name;
  this.age = age;
}

Person2.prototype.introduce = function () {
  console.log(`Привет, меня зовут ${this.name} и мне ${this.age} лет.`);
};

const person3 = new Person2("Алекс", 25);
const person4 = new Person2("Миша", 22);
console.log("person3:", person3);
/*
Person {name: 'Алекс', age: 25} {
  age: 25
  name: "Алекс"
  [[Prototype]]: Object {
    introduce: ƒ ()                      !!!       
    constructor: ƒ Person(name, age)
    [[Prototype]]: Object
  }
}
*/
person3.introduce();
console.log(
  "person3.introduce === person4.introduce:",
  person3.introduce === person4.introduce
); // true

/*
Методы call(), apply() и bind() являются методами объекта Function. 
Это означает, что они доступны для всех функций, 
так как все функции являются объектами и наследуют от Function.prototype.


console.log(greet.prototype)
{} 
  constructor :  ƒ greet(greeting) 
    [[Prototype]] :  ƒ () 
      apply :  ƒ apply() 
      bind :  ƒ bind() 
      all :  ƒ call()  
      ...
    ...
  [[Prototype]] :  Object
  ...
*/

/*    Function.prototype.call()    Function.prototype.apply()
вызывает функцию немедленно с указанным значением this и передает аргументы по отдельности или масивом

functionName.call(thisArg, arg1, arg2, ...);
functionName.apply(thisArg, [argsArray]);
функция - вызвать - объект со вставкой this эл-тов - простые аргументы
*/

function greet(greeting) {
  console.log(`${greeting}, ${this.name}`);
}

const person5 = { name: "Алиса" };
greet.call(person5); // , Алиса
greet.call(person5, "Привет"); // Привет, Алиса

function greet(greeting, punctuation) {
  console.log(`${greeting}, ${this.name}${punctuation}`);
}

const person6 = { name: "Боб" };
greet.apply(person6); // , Боб
greet.apply(person6, ["Привет", "!"]); // Привет, Боб!

/*    Function.prototype.bind()
создает новую функцию, которая, когда будет вызвана, будет иметь установленное значение this, 
а также может предустановить аргументы.

возвращает новую функцию с указанным this и (при необходимости) аргументами, которую можно вызвать позже.
нельзя перезаписать this

Используйте, когда хотите создать новую функцию с фиксированным значением this и, 
возможно, предустановленными аргументами, что особенно полезно в обработчиках событий.

const boundFunction = functionName.bind(thisArg, arg1, arg2, ...);
*/

function greet(greeting) {
  console.log(`${greeting}, ${this.name}`);
}

const person7 = { name: "Чарли" };
const person8 = { name: "Хлоя" };
const greetCharlie = greet.bind(person7, "Эй");
const greetCharlie2 = greet.bind(person8, "Хэй");
const greetCharlie3 = greet.bind(person8);
const greetCharlie4 = greet.bind();

console.log("greetCharlie:", greetCharlie4);
/*
ƒ greet(greeting) {
  console.log(`${greeting}, ${this.name}`);
}
*/
greetCharlie(); // Эй, Чарли
greetCharlie2(); // Хэй, Хлоя
greetCharlie3("Хоп"); // Хоп, Хлоя
greetCharlie3(person7, "Хоп"); // [object Object], Хлоя

/*    this (context) может быть любой объект

Практическое правило определения this:

Обычная функция?
  Как вызвана функция?
    1. Есть ли new? → новый объект
    2. Есть ли call/apply/bind? → указанный объект
    3. Вызвана как метод? → объект слева от точки
    4. Иначе → undefined/Window

Стрелочная функция? 
  → берет из внешней области, this определяется во время объявления

  
Обычная:            строгий undefined / нестрогий window
Метод объекта:      ссылается на объект к которому принадлежит
Стрелочная:         захваывается из окружения контекста в котором были определены
Ф-конструктор:      ссылается на создаваемый объект
call, apply, bind:  явно устанавливают
класс:              ссылается на экземпляр класса 


*/

this.a = 1;

const obj = {
  a: 10,

  b: function () {
    console.log("b", this.a); // 10
    const fn = () => {
      console.log("fn =>", this.a); // 10
    };
    fn();
  },

  c: () => {
    console.log("c", this.a); // 1 | undefined
  },
};

//////////////////////////

function test() {
  console.log(`Я съела ${this}`);
}

test.apply("яблоко"); // Я съела яблоко

/*    Обычная функция
  внутри функции this = undefined
  если создана с помощью new this = {}
  можно изменять при помощи bind/call/apply
*/

const foo = function () {
  console.log(this);
};

foo(); // undefined
new foo(); // {}
foo.call("42"); // 42

/*    Стрелочная функция
  this инициализируется в момент объявления 
  внутри функции this = undefined
  если создана с помощью new this = {}
  можно изменять при помощи bind/call/apply
*/
