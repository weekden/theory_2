/* cspell: disable */

/*      JSX (JavaScript XML)

позволяет писать HTML-подобный код внутри JavaScript.

Основные особенности JSX:
  1) Синтаксис: HTML-подобный синтаксис для создания элементов
  2) Вложенные элементы: создавать вложенные элементы
``3) Выражения - использовать JavaScript выражения, обернув их в фигурные скобки {}:
  4) Атрибуты: добавлять атрибуты к элементам
  5) Стили: 
  6) Компоненты: позволяет использовать компоненты, как если бы они были HTML-тегами.


*/

// Вложенные элементы
const element = (
  <div>
    <h1>Hello, world!</h1>
    <p>This is a paragraph.</p>
  </div>
);

// Выражения
const name1 = "Alice";
const element1 = <h1>Hello, {name1}!</h1>;

/*   Атрибуты     
  Однако, некоторые атрибуты имеют другие названия в JSX. 
    class = className
    for = htmlFor
*/
const element2 = <div className="container">Content</div>;

// Стиль
const element3 = (
  <div style={{ color: "blue", fontSize: "20px" }}>Styled Text</div>
);

// Компоненты
const element4 = <MyComponent />;

/*    Преобразование JSX в JavaScript
Это обычно делается с помощью Babel, который автоматически включен в Create React App.

const element = <h1>Hello, world!</h1>;

|
v

const element = React.createElement('h1', null, 'Hello, world!');

*/
