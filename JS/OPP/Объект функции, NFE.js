/* cspell: disable */

/*                             Объект функции, NFE

Функции являются объектами первого класса: 
- они могут быть присвоены переменным, 
- переданы как аргументы другим функциям 
- возвращены из других функций.

Свойство 'name' функции возвращает имя функции, если оно задано. 
Если функция была создана как анонимная (без имени), то свойство name будет пустой строкой.

Свойство 'length' функции возвращает количество параметров, которые функция ожидает. 

Объект функции
Функции являются объектами, и у них есть свойства и методы, как у любых других объектов.
Это означает, что функции могут:

*/

// 1. Иметь свойства и методы:

function myFunction() {
  console.log("Hello, World!");
}
myFunction.description = "Hello";
myFunction.sayGoodbye = function () {
  console.log("Goodbye!");
};
myFunction(); // "Hello, World!"
myFunction.sayGoodbye(); // "Goodbye!"

// 2. Передаваться как аргументы:

function executeFunction(fn) {
  fn(); // Вызов переданной функции
}
executeFunction(myFunction); // "Hello, World!

// 3. Возвращаться из других функций:

function createGreeting(name) {
  return function () {
    console.log(`Hello, ${name}!`);
  };
}
const greetAlice = createGreeting("Alice");
greetAlice(); // "Hello, Alice!"

// Пример: Рекурсивный обход дерева

const tree = {
  value: 1,
  left: {
    value: 2,
    left: null,
    right: null,
  },
  right: {
    value: 3,
    left: null,
    right: null,
  },
};

const traverse = function visit(node) {
  if (node) {
    console.log(node.value); // Обрабатываем узел
    visit(node.left); // Рекурсивный вызов для левого поддерева
    visit(node.right); // Рекурсивный вызов для правого поддерева
  }
};

traverse(tree); // 1, 2, 3
