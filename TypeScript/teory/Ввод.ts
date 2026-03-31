/* cspell: disable */

/*                              TypeScript

- язык программирования, который расширяет JS и добавляет в него типизацию. 
Расширение .ts

npm i -g typescript - установить глобально
tsc main.ts - компилировать
tsc --init tscconfig.json

tsc -v | tsc --version     -    поcмотреть версию typeScript
npx tsc -v                 -    узнать версию TypeScript, установленную в конкретном проекте, убедитесь, что вы находитесь в каталоге проекта

npm install typescript@4.5.2   - переустановить версию
*/

/*              Модули в TypeScript

TypeScript полностью поддерживает ES6-модули и расширяет их возможностями типизации.
    Используются те же ключевые слова 'import' и 'export'.
    Можно экспортировать и импортировать типы и интерфейсы.
    TS компилирует модули в разные форматы (CommonJS, AMD, ES6 и др.) в зависимости от настроек компилятора (tsconfig.json).

Настройка модулей в TypeScript (tsconfig.json)
    В файле tsconfig.json можно указать, как TypeScript должен обрабатывать модули:

    "module" — указывает формат модулей, например:
        "es6" или "es2015" — ES6 модули
        "commonjs" — для Node.js
        "amd", "system" и др.
        "ESNext" — это термин, который используется для обозначения следующей версии стандарта ECMAScript

    "target" — версия JavaScript, в которую будет транслироваться код (например, ES5, ES6).

*/

/*

Типы: 
- обычные (когда известны), :string
- дженерики (как агумент который передается) <T> (arg: T) : T
- кортежи (Tuple) - массив разных типы  :['string', 'number']

Предопредление: 
- intreface I {} объекты и классы, поддерживает наследование через extends, поддерживает объеденение  (могут дополнятся)
- type T = {} более сложные типы, объеденения (string | number) и кортежи
- enum T {} (именования контант)

Операторы к переменным:
|   - 'или' Объединения типов (Union Types)                                     'string' | 'number, "left" | "right"
        позволяет переменной принимать одно из нескольких значений
&   - 'и' Пересечения типов (Intersection Types)                                Cars $ Options
        позволяет создавать новый тип, который включает все свойства нескольких типов
?   - опциональное свойство (необязательноее)                                   obj?: string
!   - утверждение что не null и не undefined                                    !data  
... - распространение (как расширение) (к переменным)                           ...names  
[]  - индексные подписи                                                         [key: string]: string;

readonly - свойства только для чтения                                           readonly id: number; 
implements - класс обязуется реализовать все свойства и методы интерфейса       class ConcreteObserver implements Observer 
abstract - он служит базой для других классов(метод может вызываться)           abstract class Animal
protected - позволяет св-вам и методам быть доступными только внутри самого класса и его подклассов
static - используется для определения свойств и методов, которые принадлежат самому классу, а не его экземплярам

                                                    Утилити
Применяются при создании типа или интерфейса
Утилити: interface I extends Omit<ICar, 'id'> {}
    Omit - исключить ( не рассматривать)
    Pick - взять (включить)
    Partial - не обязательно (сделать все свойства не обязательными)
    Readonly - только чтение (нельяз изменять)
    Required - дeлает все необязательные поля(свойства) - обязательными 
    Record - или
    ReturnType   
    Extract - вернет то, что дублируется
    Exclude - исключает по первому параметру
    NonNullable - исключает null и undefined


Type guards (защита типов) 
    1. Использование 'typeof' позволяет проверять, примитивные типы (например, string, number, boolean).

        typeof value === 'string'

    2. Использование 'instanceof' позволяет проверять, является ли объект экземпляром определенного класса.

        animal instanceof Dog

    3. Пользовательские 'type guards' позволяют создать свои собственные функции для проверки типов. 
        Эти функции должны возвращать value is Type, где Type — это тип, который вы хотите проверить.

        function isFish(animal: Fish | Bird): animal is Fish {
            return (animal as Fish).swim !== undefined;
        }
        
    4. Использование 'in' для проверки наличия свойств в объектах. -- 'drive' in vehicle
*/

// Типы

let variable1:number;
let variable2:string; 
let variable3:boolean;
let variable4:bigint;
let variable5:symbol;
let variable6:undefined;
let variable7:object;
let variable8:null;
let variable9:any; // лучше неипользовать ( по умолчанию у всех )
let variable10:unknown; // неизвестно
let variable11: void; // пустота, обычно в функциях которые ничего не возвращают
            //:Never // если fn возвращает ошибку или не останавливается 

            
// Массивы: string[] === Array<string> === Array<T>
function getArray<T>(arr: Array<T>): string {
    return arr.join(',')
}
const numbers = [1, 2, 3]
const string = ['1', '2', '3']
const boolean = [true, false]
const anything = [1, '2', false]

getArray(numbers)
getArray(string)
getArray(boolean)
getArray(anything)


/*              Типизация

keyof - получить ключи (св-ва типа)
    'nane' | 'id' | ...

typeof - получить тип из переменной
    {name: string, ...}

[key in keyof User] - перебрать сво-ва User

T extends string - если T от строки

*/

/*  Tuple (кортежи)- разные типы
    - тип массивов
    - хранит разные типы
    - ограничего по кол-ву
    - порядок имеет занечние
*/

const contact: [string, number, number, string] = ['Alex', 12345, 23456, 'qwerty']

/////////////////////////


let direction: "left" | "right" | "up" | "down";
direction = "left"; // допустимо
// direction = "forward"; // ошибка


/////////////////////////


// Never - если fn возвращает ошибку или не останавливается 

function throwError(massage: string): never {
    throw new Error(massage) // ошибка
}

function infifnity(): never {
    while (true) { // нет остановки 
    }
}

/*      Типизировали объект         */

// Сначала типизировали переменную
type TypeUser = {
    name:string;
    age:number;
}

let user:TypeUser;

user = {
    name: 'Alex',
    age: 26,
}

// Типизация при присвоении 

type TypeAddress = {
    country:string;
    city:string;
    home:number;
    flat:number;
}

const address:TypeAddress = {
    country: 'Belarus',
    city: 'Minsk',
    home: 6,
    flat: 19
}



/*      Объеденить: оператор распространения (...) и оператор пересечения типов (&)
(...) - "распространять" свойства одного объекта в другой. (как оператор расширения)
(&)   - объединять несколько типизаций в один
*/

const common = {
    ...user, ...address
}
// {name: 'Alex', age: 26, country: 'Belarus', ...}

let common2: TypeUser  & TypeAddress;
common2 = {
    name: 'Tom',
    age: 30,
    city: 'New York',
    country: 'USA',
    home: 2,
    flat: 4
};
// {name: 'Tom', age: 30, country: 'New York', ...}

let common3: TypeUser  & TypeAddress;
common2 = {
    ...user, ...address
};
// {name: 'Alex', age: 26, country: 'Belarus', ...}

type Common4 = {
    person: TypeUser & TypeAddress
}

////

const inputEl = document.querySelector('input'); // HTMLInputElement | null
const value = inputEl?.value; // string | undefined

const test_inputEl = document.querySelector('input') as HTMLInputElement; // HTMLInputElement
const value1 = (inputEl as HTMLInputElement).value; // string
const value2 = (<HTMLInputElement>inputEl).value; // string



/////   Non-null ( ! ) - позволяет вам утверждать, что значение не будет null или undefined

const getLenght = (text: string | null | undefined) => {
    return text!.length
}

getLenght('qwerty') // 6
getLenght(null) // Ошибка компиляции  text!
getLenght(undefined) // Ошибка компиляции  text!




