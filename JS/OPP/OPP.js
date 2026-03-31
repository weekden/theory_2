/* cspell: disable */

/*    Объектно-ориентированное программирование (ООП)
Объектно-ориентированное программирование (ООП) — это парадигма, основанная на концепции объектов, 
  которые представляют собой экземпляры классов и содержат данные (атрибуты) и функции (методы), операющие с этими данными. 

В JavaScript ООП реализуется с помощью прототипов и ключевого слова new.
new используется для создания нового экземпляра объекта на основе заданного конструктора (класса). 

Основные концепции ООП
1. Классы и объекты:
  Класс — это шаблон или чертеж для создания объектов. Он определяет свойства и методы, которые будут у объектов.
  Объект — это экземпляр класса. Он содержит конкретные значения свойств и может использовать методы, определенные в классе.

2. Наследование:  создание новых классов на основе существующих
3. Инкапсуляция:
  объединение данных и методов + контроль доступа
  означает сохранение свойств и методов закрытыми внутри класса, так что они недоступны извне этого класса.
  'Инкапсуляция' нужна для того, что бы пользователь не мог использовать не предназначенный для него функционал.
  Достигается через:
    - Приватные поля: #field
    - Закрытые свойства (по соглашению): _field
    - Геттеры/сеттеры для контроля доступа
4. Полиморфизм:
  возможность объектов разных классов отвечать на одни и те же методы
  означает, что разные классы могут иметь методы с одинаковыми именами, но с разной реализацией.
  может быть достигнут через наследование и переопределение методов.
5. Абстракция:
  скрытие сложности, показ только важных деталей
  означает сокрытие определенных деталей, которые не имеют значения для пользователя, 
  и отображение только основных функций.


Состояние и поведение объекта
  Состояние объекта — это его данные или свойства (например, цвет, размер, имя).
  Поведение объекта — это методы или функции, которые он может выполнять (например, move(), stop()).
Связь между состоянием и поведением заключается в том, что методы объекта могут изменять его состояние.


При вызове с ключевым словом new происходит следующее:
  1. Создается новый пустой объект. {}
  2. Этот новый объект связывается с this внутри функции-конструктора. { this = Fn}
  3. Если функция-конструктор не возвращает свой собственный объект, то возвращается созданный в пункте 1 новый объект.

Атрибуты и методы могут быть определены как:

 - Oбщедоступные (public), могут быть доступны из вне класса, т.е. через экземпляры объектов, созданных на основе этого класса.

 - Приватные (private),  не должны быть доступны из вне класса.
    Нет встроенной поддержки приватных членов, но их можно симулировать с помощью замыкания (closures) или символы (symbols).

    function Person(name, age) {
      const privateAge = age; // приватный атрибут
    }
    
 - Статические (static), принадлежат самому классу, а не экземплярам объектов.
    полезны для определения поведения и данных, которые относятся к классу в целом, а не к отдельным экземплярам объектов. 

    Person.myProperty = "I am a static property";
    Person.myMethod = function() {
      console.log("I am a static method");
    };

    console.log(Person.myProperty); // "I am a static property"
    Person.myMethod(); // "I am a static method"
    

Давайте рассмотрим некоторые свойства и методы, связанные с функциями-конструкторами в JavaScript:

  1. prototype: 
    свойство prototype, которое является объектом. 
    Этот объект прототипа используется для определения методов и атрибутов, которые будут доступны для всех экземпляров объектов

    Мы также добавляем метод greet в прототип Person
    Person.prototype.greet = function() {}

  2. constructor: 
    свойство constructor, которое ссылается на функцию-конструктор, используемую для создания этого объекта. 
    Это свойство можно использовать для 
      получения информации о функции-конструкторе, используемой для создания объекта, 
      для проверки, принадлежит ли объект определенному классу.

      console.log(john.constructor === Person); // true
      console.log(john.constructor === Object); // false

  3. new.target: 
    свойство new.target, чтобы проверить, была ли функция вызвана с помощью ключевого слова new

    if (!(new.target instanceof Person)) { // для проверки того, было ли вызвано с помощью ключевого слова new
      throw new Error("Person must be called with new");
    }

    Person("Jane Smith", 25); // Person must be called with new

В объектах - свойства (properties)
В классах - поля (fields) и методы (methods)
*/

function Person(name, age) {
  if (!(this instanceof Person)) {
    //  принадлежит ли текущий экземпляр объекта классу Person
    throw new Error("Person must be called with new");
  }

  this.name = name;
  this.age = age;

  this.greet = function () {
    console.log(`Hello, I'm ${this.name} and I'm ${this.age} years old.`);
  };
}

function Employee(name, age, jobTitle) {
  Person.call(this, name, age); // с правильным this и передачей аргументов. // ❌ Без call - свойства родителя не инициализируются
  this.jobTitle = jobTitle; // чтобы наследовать методы и атрибуты из Person
}

Employee.prototype = Object.create(Person.prototype);
Employee.prototype.constructor = Employee;

const john = new Employee("John Doe", 30, "Software Engineer");
john.greet(); // "Hello, I'm John Doe and I'm 30 years old."
console.log(john.jobTitle); // "Software Engineer"

////////////////////////////////////

// возвращает свой собственный объект

function Person(name, age) {
  if (!(this instanceof Person)) {
    throw new Error("Person must be called with new");
  }

  // Создаем новый объект и возвращаем его
  // когда вы возвращаете собственный объект из функции-конструктора, нет необходимости использовать this.name = name
  return {
    name,
    age,

    greet() {
      console.log(`Hello, I'm ${this.name} and I'm ${this.age} years old.`);
    },
  };
}

////////////////////////////////////

class Interface {
  constructor(name, age, role) {
    (this.name = name), (this.age = age), (this.role = role);
  }
}

class User extends Interface {
  constructor(name, age, role) {
    super(name, age, role);
  }
}

const user = new User("Alex", 30, "user");
console.log("🚀 ~ user:", user);

/*      Композиция
Композиция — это подход, при котором вы создаете объекты, 
комбинируя другие объекты или функции, вместо того чтобы полагаться на наследование.
*/

class Engine {
  start() {
    console.log("Двигатель запущен");
  }
}

class Player {
  play() {
    console.log("Включаем музыку");
  }
}

class Car {
  constructor() {
    this.engine = new Engine(); // Композиция
    this.audio = new Player(); // Композиция
  }

  start() {
    this.engine.start(); // Двигатель запущен
    console.log("Машина готова к движению"); // Машина готова к движению
  }

  player() {
    this.audio.play();
  }
}

const myCar = new Car();
myCar.start();
myCar.player();

//
//
//
//
//
//
//

class Calculator {
  add(a, b) {
    return a + b;
  }
}

// Эквивалентно:
Calculator.prototype.add = function(a, b) {
  return a + b;
};
//
//
//

class Calculator {
  add(a, b) {
    // ✅ Добавляется в prototype
    return a + b;
  }

  multiply = function (a, b) {
    // ❌ Создается для КАЖДОГО экземпляра
    return a * b;
  };

  subtract = (a, b) => {
    // ❌ Создается для КАЖДОГО экземпляра
    return a - b;
  };
}

const calc1 = new Calculator();
const calc2 = new Calculator();

console.log(calc1.add === calc2.add); // true ✅ (один метод в prototype)
console.log(calc1.multiply === calc2.multiply); // false ❌ (разные функции)
console.log(calc1.subtract === calc2.subtract); // false ❌ (разные функции)

//
//
//
//
//
//
//

// Цепочка вызовов через super

class A {
  value = 1;

  method() {
    console.log("A:", this.value); // смотрит на this.value текущего экземпляра
  }
}

class B extends A {
  value = 2; // переопределяет value

  method() {
    super.method(); // вызовет A.prototype.method с this = текущий экземпляр
    console.log("B:", this.value);
  }
}

class C extends B {
  value = 3; // переопределяет value

  method() {
    super.method(); // вызовет B.prototype.method
    console.log("C:", this.value);
  }
}

const c = new C();
c.method();
// Вывод:
// A: 3  (this.value берется из экземпляра c, где value = 3)
// B: 3  (this.value тот же)
// C: 3  (this.value тот же)

//
//
//
//
//
//
//
//
//
//      Когда мы отделяем метод от объекта, теряется контекст this

class Counter {
  count = 0;

  increment() {
    this.count++;
  }
}

const counter = new Counter();
const increment = counter.increment; // ⚠️ Отделяем метод от объекта!

increment(); // ❌ this теперь undefined (в strict mode) или window (без strict mode)
console.log(counter.count); // 0 ✅ (count не изменился!)


// Способ 1: Привязать контекст
const increment1 = counter.increment.bind(counter);
increment1();
console.log(counter.count); // 1 ✅

// Способ 2: Использовать стрелочные поля (современный подход)
class Counter {
  count = 0;
  
  increment = () => {  // ✅ Стрелочная функция сохраняет this
    this.count++;
  }
}

// Ошибка:
button.addEventListener('click', counter.increment); // ❌ this потерян

// Правильно:
button.addEventListener('click', () => counter.increment()); // ✅
button.addEventListener('click', counter.increment.bind(counter)); // ✅