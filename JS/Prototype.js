/* cspell: disable */

/*                      Прототип (ссылка на зависимый объект)

//__proto__ есть у всего, ссылка на прототип создателя(функции-конструктора или класса)
// .prototype  -- объект с общими методами, который есть у функций (кроме стрелочных) и классов

dog.__proto__ === Animal.prototype // true
Object.getPrototypeOf(dog) === Animal.prototype // true
экземпляр.__proto__ === класс.prototype

Object.prototype.isPrototypeOf(obj); // проверяет, находится ли Object в цепочке прототипов obj
obj instanceof Constructor; // проверяет наследование от Constructor

__proto__ -  
    cвойство объекта
    есть у всех объектов
    указывает на прототип этого объекта, то есть на объект, от которого он наследует свойства.
    можно получить или изменить прототип конкретного объекта.

    __proto__ не рекомендуется в современном коде, так как это устаревшее свойство. Вместо него лучше использовать:
        Object.getPrototypeOf(obj) — получить прототип объекта.
        Object.setPrototypeOf(obj, proto) — установить прототип объекта.

prototype - 
    объект, где лежат общие методы для всех экземпляров (объект класса)
    есть у функций (кроме стрелочных) и классов, то что создается с new
    В prototype хранятся методы и свойства, которые должны быть доступны всем экземплярам
    можно добавлять общие методы в prototype
    Стрелочные функции не имеют prototype, потому что они не могут быть конструкторами (нельзя использовать с new).


Каждый объект имеет внутреннюю ссылку на прототип (доступ через св-во __proto__), который является другим объектом. 
Когда вы обращаетесь к свойству или методу объекта, JavaScript сначала ищет его в самом объекте. 
Если не находит, он ищет это свойство в прототипе, и так далее, пока не достигнет конца цепочки прототипов (обычно это `null`).

2. Создание прототипов: 
    - `Object.create(proto)`, который позволяет создать новый объект с указанным прототипом.
    - Явное присваивание `prototype` для функции-конструктора, что делает его доступным для всех экземпляров, 
        созданных с помощью этой функции.
    - Через классы (`extends`)

3. Методы: 
    Методы, добавленные к прототипу, будут доступны всем экземплярам, созданным от этого прототипа. 
    Это позволяет экономить память, так как все экземпляры используют одну и ту же реализацию метода.

*/

/*      Object.create()
создает новый объект, используя существующий объект в качестве прототипа вновь созданного объекта.

Object.create(proto)
Object.create(proto, propertiesObject)

proto: Объект, который будет использоваться в качестве прототипа для нового объекта.
propertiesObject: (необязательный) Объект, который определяет свойства для нового объекта.

Преимущества использования Object.create
    Явное определение прототипов: 
        Вы можете явно указать, какой объект будет прототипом нового объекта.
    Создание объектов без конструктора: 
        Это позволяет создавать объекты без необходимости определения конструктора.
    Управление свойствами: 
        Вы можете задавать свойства с различными атрибутами (например, writable, enumerable, configurable).
*/

const person = {
  isHuman: false,
  print: function () {
    console.log(`My name is ${this.name}. Am I human? ${this.isHuman}`);
  },
};

const me = Object.create(person); // {}
const john = Object.create(person, {
  name: { value: "Джон", writable: true, configurable: true, enumerable: true },
});

me.print(); // My name is undefined. Am I human? false
john.print(); // My name is Джон. Am I human? false
me.name = "Matthew";
me.isHuman = true;
me.print(); // My name is Matthew. Am I human? true

/*              свойство ""prototype"

*/

// Функция-конструктор
function Person(name) {
  this.name = name;
}

// Добавление метода greet в prototype
Person.prototype.greet = function () {
  console.log(`Привет, меня зовут ${this.name}!`);
};

// Добавление свойства species в prototype
Person.prototype.user = "user";

// Создание экземпляров
const alice = new Person("Алиса");
const bob = new Person("Боб");

// Вызов метода greet для экземпляров
alice.greet(); // Привет, меня зовут Алиса!
alice.user; // user
bob.greet(); // Привет, меня зовут Боб!

// Функция-конструктор для Student, наследующая от Person
function Student(name, major) {
  Person.call(this, name); // Вызов конструктора Person
  this.major = major;
}

const student = new Student("Иван", "математика");
console.log("student:", student);
/* Student:
    { name: 'Иван', major: 'математика' } 
    [[Prototype]] : Object:
        constructor: ƒ Student(name, major)
!           prototype: Person
                [[Prototype]]: Object
                    greet: ƒ ()
                    user: "user"
                    constructor: ƒ Person(name)
                    [[Prototype]]: Object
*/

// Установка прототипа Student
Student.prototype = Object.create(Person.prototype);
Student.prototype.constructor = Student;

// Добавление метода study в prototype Student
Student.prototype.study = function () {
  console.log(`${this.name} изучает ${this.major}.`);
};

const student1 = new Student("Иван", "математика");
console.log("student:", student); // прежний
console.log("student1:", student1);
/* Student:
    { name: 'Иван', major: 'математика' } 
!   [[Prototype]] : Person:
        constructor: ƒ Student(name, major)
        [[Prototype]]: Object:
            ...
!           prototype: Person
                [[Prototype]]: Object
                    greet: ƒ ()
                    user: "user"
                    constructor: ƒ Person(name)
                    [[Prototype]]: Object
*/

// student.greet(); // Error { student.greet is not a function }
student1.greet();

/*          __proto__  vs.  prototype      
__proto__ или Object.getPrototypeOf() или [[Prototype]](в браузере)- это объект класса типа данных или нами созданного класса или fn-конструктора (с помощью чего был создан)
prototype - это объект с набором свойств и методов (любой класс или fn объявленных с function имеет прототип)

__proto__  сслылается на прототип класса с помощью которого был создан

obj.toString()  =>  obj.__proto__   =>   Object { toString(){} }  

Когда мы к каким либо объектами обращаемся через свойство, то движок создает временный класс по типу объекта
*/

const user1 = {};
const user2 = {};

const num1 = 3;
const num2 = 4;

console.log("user1.__proto__", user1.__proto__); // Object {}
console.log("user1.prototype", user1.prototype); // undefined
console.log("num1.__proto__", num1.__proto__); // Number {}

console.log(
  "user1.__proto__ === user2.__proto__",
  user1.__proto__ === user2.__proto__
); // true
console.log(
  "user1.__proto__ === Object.prototype",
  user1.__proto__ === Object.prototype
); // true

function fn1() {}
const fn2 = function () {};
const fn3 = () => {};
class Fn4 {}
const ex4 = new Fn4();
const ex5 = new Fn4();

console.log(
  "__proto__",
  fn1.__proto__,
  fn2.__proto__,
  fn3.__proto__,
  Fn4.__proto__
); // Function {}
console.log("ex4.__proto__:", ex4.__proto__); // Fn4 {}
console.log(
  "ex4.__proto__ === ex5.__proto__:",
  ex4.__proto__ === ex5.__proto__
); // true
console.log(
  "prototype",
  fn1.prototype,
  fn2.prototype,
  fn3.prototype,
  Fn4.prototype
); //
/* {} 
    constructor: ƒ fn1() 
    [[Prototype]]: Object
*/
const newClass = class Fn {};
console.log(newClass.prototype);

function Say(name) {
  this.name = name;
}

Say.prototype.hello = function () {
  console.log(`Hello, ${this.name}`);
};

const alex = new Say("Alex");
alex.hello(); // Hello, Alex

// тоже самое

class Say2 {
  constructor(name) {
    this.name = name;
  }

  hello() {
    console.log(`Hello, ${this.name}`);
  }
}

const tom = new Say("Tom");
tom.hello(); // Hello, Tom

//
//

const obj = {};
obj.__proto__.customMethod = function() {
    console.log('Hello!');
};
const obj2 = {};
obj2.customMethod(); // Выведет 'Hello!' - ОШИБКИ НЕ БУДЕТ!
// Проблема в том, что obj.__proto__ = Object.prototype, поэтому вы добавляете метод ВСЕМ объектам! Это антипаттерн.



//
//
//
//
//

console.log("1)", {}.prototype === {}.__proto__); // undefined !== Object.prototype

//

function test() {}
console.log("2)", test.prototype === test.__proto__); // {test} !== Function.prototype

//

function test2() {}
console.log("3)", test.__proto__ === test2.__proto__); // Function.prototype === Function.prototype

//

console.log("4)", test.prototype === test2.prototype); // {test} !== {test2}

//

let Component = (props) => {
  return `<div>${props}</div>`;
};

console.log("5)", Component.prototype === Object.prototype); // undefined !== {Object}

//

let age = 18;
console.log("6)", age.prototype === Number.prototype); // undefined !== Number.prototype

//

console.log("7)", age.__proto__ === Number.prototype); // Number.prototype === Number.prototype

//

class Hacker {}

console.log("8)", Hacker.__proto__ === Function.prototype); // Function.prototype !== {Function}

//

console.log("9)", test.__proto__ === Function.prototype); // Function.prototype === {Function}

//

console.log("10)", age.__proto__ === Number.prototype); // {Number} === {Number}

//

console.log("11)", age.__proto__.__proto__.__proto__ === null); // null === null
