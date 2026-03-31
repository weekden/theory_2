/* cspell: disable */

/*  Object

Ключи:
  - Строки (Strings) — самый распространенный вариант
  - Числа (Numbers) — автоматически преобразуются в строки
  - Symbol — уникальные идентификаторы
  - Зарезервированные слова (можно, но лучше избегать) (может вызвать проблемы в старых браузерах)
  - Ключи с пробелами и спецсимволами (пробел и дефис только в кавычках)
      const obj = {
        "full name": "Alice Smith",      // ✅ Только в кавычках
        "email-address": "test@mail.com", // ✅ Дефис - только в кавычках
        "is_admin": true                 // ✅ Подчеркивание - ок
      };

      // Обращение через квадратные скобки:
      console.log(obj["full name"]);     // "Alice Smith"
      console.log(obj["email-address"]); // "test@mail.com"
  - Вычисляемые ключи (Computed properties)
      const dynamicKey = "status";
      const prefix = "user_";

      const obj = {
          [dynamicKey]: "active",           // "status": "active"
          [prefix + "id"]: 123,            // "user_id": 123
          [`${prefix}role`]: "admin"       // "user_role": "admin"
      };


Итерация по ключам объекта: 
  - 'for...in'- все перечисляемые свойства объекта, включая унаследованные свойства (person.hasOwnProperty(key));
  - Object.keys() | Object.values() | Object.entries() - массив собственных перечисляемых свойств



Виды копий (вложенный объект):
  - поверхностная ( Object.assign({}, obj) || ...obj )
  - глубокая ( JSON.parse(JSON.stringify()) || structuredClone(obj) || рекурсия )
*/

/*
Работа с доступом:
  Конкретных свойств:
    Object.getOwnPropertyDescriptor(obj, propertyName) - получить «дескриптор свойства»: он содержит значение свойства и все его флаги.
    != Object.defineProperty(obj, propertyName, descriptor) - изменить флаг
    != Object.defineProperties(obj, descriptors)
    Object.defineProperties({}, Object.getOwnPropertyDescriptors(obj)) - клонирование объекта с его дескрипторами 

  Ко всему объекту:
    Object.preventExtensions(obj) - Запрещает добавлять новые свойства 
    Object.seal(obj) - запрещает добавлять/удалять свойства. Устанавливает configurable: false для всех
    Object.freeze(obj) - запрещает добавлять/удалять/изменять свойства. Устанавливает configurable: false, writable: false

    Object.isExtensible(obj)
    Object.isSealed(obj)
    Object.isFrozen(obj)

Работа с прототипами:
  Object.create(proto, propertiesObject)
  Object.setPrototypeOf(obj, prototype)
  Object.getPrototypeOf(obj)

Работа со свойствами и значениями:
  Object.keys(obj)
  Object.values(obj)
  Object.entries(obj)
  Object.fromEntries(iterable)

  Object.assign(target, source1, ..., sourceN) возвращает измененный target
  Object.groupBy(items, callbackFn)

  Object.is(value1, value2) - значения одним и тем же значением
  Object.hasOwn(obj, prop) - явл ли свойство собственное
  prop in obj - проверяет все свойства (собственные + унаследованные)
*/

/*       Типы свойств, флаги и дескрипторы

Объект состоит из свойств и методов.

Есть два типа свойств объекта:
  - свойства-данные (обычные)
  - свойства-аксессоры (это функции, для присвоения и получения значения, но выглядят как обычные свойства объекта) - геттеры и сеттеры


Для работы с дескрипторами свойств в JavaScript используются методы Object.defineProperty() и Object.getOwnPropertyDescriptor().

Флаги обычных свойств:
  value: "John"
  writable: boolean – свойство можно изменить
  enumerable: boolean  – свойство перечисляется в циклах
  configurable: boolean  – не даст изменить флаги свойства, а также не даст его удалить. При этом можно изменить значение свойства.

  получить полную информацию о свойстве: let descriptor = Object.getOwnPropertyDescriptor(obj, propertyName);

  Возвращаемое значение – это объект, так называемый «дескриптор свойства»: он содержит значение свойства и все его флаги.

  Чтобы изменить флаги Object.defineProperty(obj, propertyName, descriptor)
*/

/*      Свойства - геттеры и сеттеры

Дескрипторы свойств-аксессоров:
  - get – функция без аргументов, которая сработает при чтении свойства,
  - set – функция, принимающая один аргумент, вызываемая при присвоении свойства,
  - enumerable – то же самое, что и для свойств-данных,
  - configurable – то же самое, что и для свойств-данных.

*/

let user = {
  name: "John",
  surname: "Smith",

  get fullName() {
    return `${this.name} ${this.surname}`;
  },

  set fullName(value) {
    [this.name, this.surname] = value.split(" ");
  },
};

// set fullName запустится с данным значением
user.fullName = "Alice Cooper";

console.log(user.name); // Alice
console.log(user.surname); // Cooper
for (let key in user) console.log(key); // name, surname, fullName

////////////////////////

user = {
  name: "John",
  surname: "Smith",
};

Object.defineProperty(user, "fullName", {
  get() {
    return `${this.name} ${this.surname}`;
  },

  set(value) {
    [this.name, this.surname] = value.split(" ");
  },
});

console.log(user.fullName); // John Smith

for (let key in user) console.log(key); // name, surname

////////////////////////////////

/*      Object.assign()
  - копирует все перечислимые собственные свойства из одного или нескольких исходных объектов в целевой объект.
Он возвращает измененный целевой объект. 

Object.assign(target)
Object.assign(target, source1, ..., sourceN)
*/
const target = { a: 1, b: 2 };
const source = { b: 4, c: 5 };

const returnedTarget = Object.assign(target, source);

console.log(target); // { a: 1, b: 4, c: 5 }
console.log(returnedTarget === target); // true

/*      Object.create()
  создает новый объект, используя существующий объект в качестве прототипа вновь созданного объекта.

Object.create(proto)
Object.create(proto, propertiesObject)
*/

const person = {
  isHuman: false,
  print: function () {
    console.log(`My name is ${this.name}. Am I human? ${this.isHuman}`);
  },
};

const me = Object.create(person); // {}

me.print(); // My name is undefined. Am I human? false
me.name = "Matthew";
me.isHuman = true;
me.print(); // My name is Matthew. Am I human? true

/*      Object.defineProperties() --- определить свойства
  определяет новые или изменяет существующие свойства непосредственно для объекта, возвращая объект.

Дескрипторы свойств у объекта

enumeral - перебираемое?
writable - можно ли изменять свойство
configurable - можно ли изменять дексрипторы и удалять свойство и изменять тип свойства?

Object.defineProperties(obj, props)

Object.defineProperty()
Object.defineProperty(obj, prop, descriptor)

*/

const object1 = {};

Object.defineProperties(object1, {
  name: {
    value: "Alex",
  },
  age: {
    value: 42,
    writable: true, // доступно для записи
  },
});

console.log("object1", object1); // {}
console.log("object1.name", object1.name); // Alex
console.log("object1.age", object1.age); // 42
object1.name = "Nick"; // Alex
object1.age = 43; // 43

Object.defineProperty(object1, "lastName", {
  value: "Grey",
});
console.log("object1.lastName", object1.lastName); // Grey

console.log("object1:", object1); // {}

/*      Object.entries() 
  возвращает массив собственных перечислимых пар ключ-значение свойства со строковым ключом для данного объекта.

Object.entries(obj)
*/

const object2 = {
  name: "Alex",
  age: 23,
};

console.log("Object.entries(object2):", Object.entries(object2)); // [ [ 'name', 'Alex' ], [ 'age', 23 ] ]

/*      Object.fromEntries() 
  преобразует список пар «ключ-значение» в объект.

Object.fromEntries(iterable)
*/

const entries = [
  ["name", "Alex"],
  ["age", 23],
];
const object3 = Object.fromEntries(entries); // { name: 'Alex', age: 23 }

/*      Object.freeze() --- замораживает объект. 
Замораживание объекта предотвращает расширения и делает существующие свойства недоступными для записи и настройки.

Object.freeze(obj)
Object.isFrozen(obj)  определяет, является ли объект замороженным.
*/

Object.freeze(object2);
object2.name = "Nick";
console.log("object2:", object2); // { name: 'Alex', age: 23 }

/*      Object.getPrototypeOf() 
  возвращает прототип (то есть значение внутреннего свойства [[Prototype]]) указанного объекта.

Object.getPrototypeOf(obj)
*/

const object = {
  sayHoHoHo: ["sayHoHoHo", "say_ho_ho_ho"],
  distributeGifts: ["distributeGifts", "distribute_gifts"],
};
const object4 = Object.create(object);
Object.getPrototypeOf(object4) === object; // true
console.log(
  "🚀 ~ Object.getPrototypeOf(object4):",
  Object.getPrototypeOf(object4)
);
console.log(
  "🚀 ~ Object.getPrototypeOf(object):",
  Object.getPrototypeOf(object)
);

/*      Object.groupBy() 
группирует элементы заданного итерируемого объекта в соответствии со строковыми значениями, 
возвращаемыми заданной функцией обратного вызова. 
Возвращаемый объект содержит отдельные свойства для каждой группы, в которых находятся массивы с элементами группы.

Object.groupBy(items, callbackFn)
*/

const inventory = [
  { name: "asparagus", type: "vegetables", quantity: 5 },
  { name: "bananas", type: "fruit", quantity: 0 },
  { name: "goat", type: "meat", quantity: 23 },
  { name: "cherries", type: "fruit", quantity: 5 },
  { name: "fish", type: "meat", quantity: 22 },
];

const result = Object.groupBy(inventory, ({ type }) => type);

/* Result is:
{
  vegetables: [
    { name: 'asparagus', type: 'vegetables', quantity: 5 },
  ],
  fruit: [
    { name: "bananas", type: "fruit", quantity: 0 },
    { name: "cherries", type: "fruit", quantity: 5 }
  ],
  meat: [
    { name: "goat", type: "meat", quantity: 23 },
    { name: "fish", type: "meat", quantity: 22 }
  ]
}
*/

function myCallback({ quantity }) {
  return quantity > 5 ? "ok" : "restock";
}

const result2 = Object.groupBy(inventory, myCallback);

/* Result is:
{
  restock: [
    { name: "asparagus", type: "vegetables", quantity: 5 },
    { name: "bananas", type: "fruit", quantity: 0 },
    { name: "cherries", type: "fruit", quantity: 5 }
  ],
  ok: [
    { name: "goat", type: "meat", quantity: 23 },
    { name: "fish", type: "meat", quantity: 22 }
  ]
}
*/

/*      Object.hasOwn() 
возвращает true, если указанный объект имеет указанное свойство в качестве собственного. 
Если свойство унаследовано или не существует, метод возвращает false.

Object.hasOwn(obj, prop) - проверяет только собственные свойства
prop in obj - проверяет все свойства (собственные + унаследованные)
*/

console.log("Object.hasOwn", Object.hasOwn(me, "isHuman")); // true (переопределяли)
console.log("Object.hasOwn", Object.hasOwn(me, "print")); // false
console.log("Object.hasOwn", Object.hasOwn(me, "toString")); // false
console.log("prop in obj", "isHuman" in me); // true
console.log("prop in obj", "print" in me); // true ("print" в person)
console.log("prop in obj", "toString" in me); // true ("toString" в Object)

/*      Object.is() 
определяет, являются ли два значения одним и тем же значением или ссылкой.
как === только умеет сравнивать NaN и -0, 0

Object.is(value1, value2)
*/

const obj = {};
console.log(Object.is(obj, {})); // false
console.log(Object.is("1", 1)); // false

console.log(NaN === NaN); // false
console.log(Object.is(NaN, NaN)); // true  ← РАЗНИЦА!

console.log(0 === -0); // true
console.log(Object.is(0, -0)); // false ← РАЗНИЦА!


/*      Object.seal() --- запечатывает объект.
Запечатывание объекта предотвращает расширение и делает существующие свойства неизменяемыми.

Object.seal(obj)
Object.isSealed(obj)   определяет, является ли объект запечатанным.
*/

console.log("Object.isSealed(object3):", Object.isSealed(object3)); // false
Object.seal(object3);
console.log("Object.isSealed(object3):", Object.isSealed(object3)); // true

/*      Object.keys() 
возвращает массив собственных перечисляемых свойств заданного объекта с именами в виде строк.

Object.keys(obj)
*/

console.log("Object.keys(object3):", Object.keys(object3)); // [ 'name', 'age' ]

/*      Object.preventExtensions() 
предотвращает добавление новых свойств к объекту 
(т. е. предотвращает расширение объекта в будущем). 
Он также предотвращает повторное присвоение прототипа объекта.

Object.preventExtensions(obj)
Object.isExtensible(obj) определяет, является ли объект расширяемым (можно ли добавить к нему новые свойства).
*/

Object.preventExtensions(object3);
object3.lastName = "Grey"; // { name: 'Alex', age: 23 }

/*      Object.setPrototypeOf() 
устанавливает прототип 
(то есть внутреннее свойство [[Prototype]]) указанного объекта на другой объект или null.

Object.setPrototypeOf(obj, prototype)
*/

const parent = { foo: "value" };

console.log("object1:", object1); // {}
console.log("object2.foo", object1.foo); // undefined
Object.setPrototypeOf(object1, parent);
console.log("object2.foo", object1.foo); // value

/*      Object.values() 
возвращает массив собственных перечисляемых значений свойств с ключами в виде строк.

Object.values(obj)
*/

console.log("Object.values(object3):", Object.values(object3)); // [ 'Alex', 23 ]
