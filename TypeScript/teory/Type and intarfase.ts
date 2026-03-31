/* cspell: disable */

/*     Типы и интерфейсы    type or interface

Когда использовать interface?
    Когда вам нужно описать структуру объекта и вы планируете расширять её (например, добавлять новые свойства).

    Создаем интерфейс User , а затем расширяем его, добавляя новое свойство role в интерфейсе Admin.
    Это позволяет легко добавлять новые свойства и поддерживать структуру.

    interface Admin extends User {}

Когда использовать type?
    Когда вам нужно создать объединение типов, кортежи или когда структура данных не требует расширения.

    Нужен тип, который может быть либо строкой, либо числом. 
    В этом случае лучше использовать type, так как он поддерживает объединения.
    Это невозможно сделать с помощью interface.

    type ID = string | number;


Одинаковые, различия только в:
    type                 or         interface
1) & IFUserAge           ||      extends IFUserAge
2) type IFUserAge = {}   ||      interface IFUserAge {}

type: Позволяет создавать объединения типов (union types) и пересечения типов (intersection types).
interface: Не поддерживает объединения, но может использоваться с расширением для создания сложных типов.

*/

// без type / interface
const obj: { name: string, age: number } = {
    name: 'qwerty',
    age: 34,
}

////    1) extends interface

interface IFUserAge {
    age: number,
}

// Расширение интерфейса
interface IFUser extends IFUserAge  {
    name: string,
    email: string
} 

///     2) & type

type IFUserAge2 = {
    age: number,
}

// Объединение типов
type IFUser2 = {
    name: string,
    email: string
} & IFUserAge  

type IFUser3 = IFUserAge & {
    name: string,
    email: string
}

//  применение 

const user2: IFUser = {
    email: 'alex@mail',
    name: 'Alex',
    age: 26
} 

const users: IFUser[] = [
    {
        email: 'alex@mail',
        name: 'Alex',
        age: 26
    },
    {
        email: 'nick@mail',
        name: 'Nick',
        age: 23
    },
]

/*              Функции в интерфейсах

Интерфейсы могут также описывать функции, включая их параметры и возвращаемые значения.

*/

interface Calculator {
    (x: number, y: number): number;
}

const add: Calculator = (x, y) => x + y;

console.log(add(5, 3)); // 8