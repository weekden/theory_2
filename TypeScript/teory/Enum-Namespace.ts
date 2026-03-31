/* cspell: disable */

/*  

Enum (перечисления) 
    Enums — это специальный тип, который позволяет задавать набор именованных констант. 
    Enums делают код более читаемым и удобным для работы, 
    так как вместо использования "магических" значений (например, строк или чисел) ты можешь использовать понятные имена.

    ! всегда с большой буквы

    1) Числовые перечисления: Каждый элемент перечисления имеет числовое значение, начиная с 0 по умолчанию, если не указано иное.
    2) Строковые перечисления: Каждый элемент перечисления имеет строковое значение, что делает их более читаемыми.
    3) Гибридные перечисления: Можно комбинировать числовые и строковые значения, но это может привести к путанице, 
        поэтому лучше избегать такого подхода.

    Особенности Enums
        Итерация по Enums: Вы можете использовать Object.keys() или Object.values() 
        Обратные маппинги: Для числовых перечислений, позволяет получить имя по значению. UserRole[1]

namespace - способ группировки связанных сущностей, таких как функции, классы и интерфейсы, в логические блоки.
*/

{
    
enum EnumRoles {
    ADMIN, GUEST, USER
}

// or 

const enum EnumColors {
    black, pink, green
} // лучше

interface IFUser {
    role: EnumRoles,
    color: EnumColors
}

const user: IFUser = {
    role: EnumRoles.USER,
    color: EnumColors.black
}

// Числовые перечисления: По умолчанию, значения перечисления начинаются с 0 и увеличиваются на 1.
enum Role {
    Admin, // 0
    User,  // 1
    Guest  // 2
}

let userRole: Role = Role.User;
console.log(userRole); // Вывод: 1



// Строковые перечисления: Можно также задать строковые значения для перечислений.
enum Direction {
    Up = "UP",
    Down = "DOWN",
    Left = "LEFT",
    Right = "RIGHT"
}

let move: Direction = Direction.Up;
console.log(move); // Вывод: "UP"



// Можно комбинировать числовые и строковые значения.
enum Mixed {
    No = 0,
    Yes, or = "YES"
}

// enum Month { Jan, Feb, Mar, Apr }
// enum Month { Jan=1, Feb=2, Mar=3, Apr=5 }
// enum Month { Jan=1, Feb=2, Mar, Apr=5 }
// enum Month { Jan=1, Feb=2, Mar, Apr='Апр' }

}





/*                          Пространство имен   namespace                                       */

namespace Utils {
    export const SECRET: string = '1234';
    export const getRass = (SECRET: string): string => `${SECRET}`;
    const isEmpty = <T>(data: T): boolean => !data
}

const pass = Utils.SECRET; // '1234'
const myPass = Utils.getRass('567'); // '567'
//isEmpty() // Не удается найти имя "isEmpty"

const isEmpty = 3 // no error

////////////////////////////////////

namespace Geometry {
    export class Circle {
        constructor(public radius: number) {}

        area() {
            return Math.PI * this.radius ** 2;
        }
    }

    export class Square {
        constructor(public side: number) {}

        area() {
            return this.side ** 2;
        }
    }
}

const myCircle = new Geometry.Circle(5);
console.log(myCircle.area()); // 78.53981633974483

const mySquare = new Geometry.Square(4);
console.log(mySquare.area()); // 16
