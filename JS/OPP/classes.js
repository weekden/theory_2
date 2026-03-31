/* cspell: disable */

/*                            Class
- синтаксический сахар над прототипным наследованием. Класс не поднимается
Классы позволяют создавать объекты и управлять их поведением более удобным и понятным способом.
Атрибуты и методы класса объявляются внутри класса

Когда атрибут класса не инициализируется в конструкторе класса и не принадлежит экземпляру, 
он считается статическим и принадлежит самому классу, а не экземпляру.

Если мы хотим, чтобы атрибут принадлежал экземпляру класса, мы должны инициализировать его в конструкторе 

Внутри класса можно определять методы и конструктор.

'class' --- Класс объявляется с помощью ключевого слова 'class'
'constructor' --- Метод используется для инициализации свойств объекта при создании экземпляра класса. Создает и возвращает объект.
'new' --- Для создания экземпляра класса используется оператор 'new'

'extends' --- для создания дочерних классов, которые наследуют свойства и методы родительского класса.
'super' --- используется для вызова методов и конструктора родительского класса.
  1. Вызов конструктора родительского класса --- super(name);
  2. Доступ к методам родительского класса --- super.speak();
  3. super() должен быть вызван перед использованием this


'public' ---  свойства и методы доступны из любого места — как внутри класса, так и снаружи. (по умолчанию) (нет в JS)  
'private' --- свойства и методы доступны только внутри самого класса, в котором объявлены. (нет в JS) 
'static' --- свойства и методы доступны на уровне класса, а не на экземплярах.
    Вызываются от класса, а не от экземпляра
    Статические свойства обычно используются для хранения данных, которые относятся к классу в целом, а не к конкретным экземплярам. 
    Например, это могут быть константы, настройки или счетчики.
'get' 'set' --- (метод вызывается без (), позволяя использовать как свойство)  Геттеры и сеттеры позволяют определять методы для получения и установки значений свойств объекта. Это полезно для инкапсуляции и валидации данных.
'#' --- доступны только внутри класса, что обеспечивает инкапсуляцию.
"_" --- для обозначения приватного свойства. Однако это всего лишь соглашение, является конвенцией.
    Приватные свойства используются для инкапсуляции данных и защиты их от доступа извне. 
    Это позволяет скрыть внутреннее состояние объекта и управлять доступом к нему.

'instanceof' — это оператор, который проверяет, является ли объект экземпляром определенного класса или его подкласса. 
    Это полезно для проверки типа объекта.
    : Object, Array, Function, String, Number, Boolean, Date, RegExp, Error, Map, Set, WeakMap, WeakSet 

'Object.create(variable)' ---  Создаем новый объект, который наследует от variable

'Валидация' данных может быть реализована в сеттерах, чтобы убедиться, 
что устанавливаемые значения соответствуют определенным критериям.

Когда вы вызываете конструктор функции с использованием new, происходит несколько вещей:
  1. Создание нового объекта: 
    new создает новый пустой объект.
  2. Привязка к this: 
    Внутри конструктора this ссылается на только что созданный объект. 
    Это позволяет вам добавлять свойства и методы к этому объекту.
  3. Вызов конструктора:
    Код внутри конструктора выполняется. Вы можете инициализировать свойства объекта.
  4. Возврат объекта:
    Если конструктор не возвращает объект, то автоматически возвращается созданный объект.
    Если же возвращается объект, то именно этот объект будет возвращен.

Ошибки доступа:

При попытке доступа к #count извне будет выдана ошибка.
При попытке доступа к private count в TypeScript будет выдана ошибка, но в обычном JavaScript это не вызовет ошибок.

*/

/*
1. Синтаксис
  Объявления классов: новый способ
  Конструкторные функции: До появления классов

2. Прототипное наследование
  Классы:
    Методы объявляются внутри класса и автоматически добавляются в прототип, что упрощает синтаксис. 
    В классах также используется extends для наследования.

    class Dog extends Animal {  // ✅ ВСЕ делается автоматически
    super(name);                // ✅ Инициализация + наследование прототипа

  Конструкторные функции:
    Методы добавляются в prototype вручную.

    Animal.call(this, name);        // ✅ Только инициализация свойств

    Dog.prototype = Object.create(Animal.prototype); // ✅ Наследование методов
    console.log(dog.constructor); // function Animal() {} ❌ // Должно быть: function Dog() {} ✅
    Dog.prototype.constructor = Dog;                 // ✅ Восстановление constructor

3. Использование new
  Объявления классов:
    Классы требуют использования ключевого слова new для создания экземпляров. 
    Попытка вызвать класс без new приведет к ошибке.

  Конструкторные функции:
    Конструкторные функции также требуют new, но если вы забудете его использовать, 
    this будет ссылаться на глобальный объект (в браузере это window), что может привести к неожиданным результатам.

4. Статические методы
  Классы:
    В классах можно объявлять статические методы с помощью ключевого слова static, которые можно вызывать без создания экземпляра класса.

  Конструкторные функции:
    Для создания статических методов в конструкторах нужно добавлять их непосредственно к функции.

5. Обработка this
  Классы:
    this всегда ссылается на экземпляр класса, что делает работу с контекстом более предсказуемой.

  Конструкторные функции:
    this зависит от того, как функция была вызвана. Это может привести к ошибкам, если забыть использовать new.
 */

class Example {
  constructor() {
    return { name: "example" };
  }
}

const ex = new Example();

console.log("ex", ex); // ex { name: 'example' }

class Person {
  // Атрибуты
  static app = "To Do List";
  version = "1.0";
  #password;

  // методы
  constructor(name, lastName, year, password) {
    this.name = name;
    this.lastName = lastName;
    this.year = year;
    this.#password = password;
  }

  get keys() {
    return Object.keys(this);
  }
  get values() {
    return Object.values(this);
  }
  get entries() {
    return Object.entries(this);
  }

  static calculateOld(year) {
    let today = new Date();
    return today.getFullYear() - year;
  }

  howMuchYears() {
    console.log(`${this.name} is ${Person.calculateOld(this.year)} years old`);
  }

  getPasswordTest() {
    return this.#password;
  }

  setPasswordTest(value) {
    if (typeof value !== "string") {
      throw new Error("это не строка");
    }
    this.#password = value;
  }

  get getPassword() {
    return this.#password;
  }

  set newPassword(value) {
    if (typeof value !== "string") {
      throw new Error("это не строка");
    }
    this.#password = value;
  }
}

class User extends Person {
  constructor(name, lastName, year, password, position) {
    super(name, lastName, year, password); // ✅ аналог Person.call(this, name, ...)
    this.position = position;
  }
}

const person1 = new User("Alexa", "Ivanova", 1998, "112233", "user");
console.log("🚀 person1.version:", person1.version);

// Создаем новый объект user, который наследует от person1
const user = Object.create(person1);
console.log("user:", user); // User {}
user.name = "Tanya";
console.log("user:", user); // User { name: 'Tanya' }
console.log("user.entries:", user.entries); // user.entries: [ [ 'name', 'Tanya' ] ]

//   instanceof
console.log("person1 instanceof User", person1 instanceof User); // true
console.log("person1 instanceof Person", person1 instanceof Person); // true
console.log("person1 instanceof Object", person1 instanceof Object); // true
console.log("person1 instanceof String", person1 instanceof String); // false

// getter
console.log("person1: ", person1); // User {version: '1.0', name: 'Alex', lastName: 'Ivanova'...}
console.log("person1.keys: ", person1.keys); // [ 'version', 'name', 'lastName', 'yearsOld', 'position' ]
console.log("person1.values: ", person1.values); // [ '2.0', 'Alexa', 'Ivanova', undefined, 1998 ]
console.log("person1.entries: ", person1.entries); // [[ 'version', '2.0' ],[ 'name', 'Alexa' ], ....

console.log("person1.app:", person1.app); // undefined
console.log("User.app:", User.app); // 'To Do List'
person1.version = "2.0";
console.log("person1.version:", person1.version); // '2.0'
person1.howMuchYears(); // Alexa is 27 years old

console.log("person1.lastName:", person1.lastName); // Ivanova
person1.lastName = "Sirikova";
console.log("person1.lastName:", person1.lastName); // Sirikova

//     #
console.log("person1.password:", person1.password); // undefined
//console.log("person1.#password:", person1.#password) // Свойство "#password" недоступно вне класса "Person"
//console.log("Person.#password:", Person.#password) // Свойство "#password" недоступно вне класса "Person"

// get and set
console.log("person1.getPassword:", person1.getPassword); // 112233
person1.newPassword = "445566";
console.log("person1.getPassword:", person1.getPassword); // 445566
person1.setPasswordTest("113355");
console.log("person1.getPasswordTest():", person1.getPasswordTest()); // 113355

Object.defineProperties(Person.prototype, {
  name: {
    get() {
      return this.firstName + " " + this.lastName;
    },

    set(name) {
      const arr = name.split(" ");
      this.firstName = arr[0];
      this.lastName = arr[1];
    },
  },
});

// Object.defineProperty(Person.prototype, "name", {
//   get: Person.prototype.getName,
//   set: function(name) { [this.firstName, this.lastName] = name.split(" "); },
// });
