/* cspell: disable */

/*       Omit, Pick, Partial, Readonly, Required, Record

*/

interface ICar {
    id: number
    name: string
    price: number
    yearBuilt: number
}

// Omit - исключить ( не рассматривать)
interface ICarCreate extends Omit<ICar, 'id'> {}

// Pick - взять (включить)
interface ICarId extends Pick<ICar, 'id'> {}

// Partial - не обязательно (сделать все свойства не обязательными)
interface ICarId2 extends Partial<ICar> {}

// Readonly - только чтение (нельяз изменять)
interface IReadOnly extends Readonly<ICar> {}

// дeлает все необязательные поля(свойства) - обязательными 
interface IRequiredCar extends Required<ICar> {}

//      Record - или
interface I extends Record<'name' | 'price', string | number> { }

type TypeCarRecord = Record<'name' | 'price', string | number>
const car: TypeCarRecord = {
    // (property) name: string | number
    name: 'bmw',
    // (property) price: string | number
    price: 10000
}

//     ReturnType     -   type Return = string
type TypeGetName = () => string;
type Return = ReturnType<TypeGetName>;

//     Extract - вернет то, что дублируется     -    type Any = "andrey"
type Any = Extract<'max' | 'andrey', 'andrey' | 'misha'>

//     Exclude - исключает по первому параметру     -    type Any1 = "max"
type Any1 = Exclude<'max' | 'andrey', 'andrey' | 'misha'>

//     NonNullable - исключает null и undefined      -    type NotNull = string | number
type NotNull = NonNullable<string | number | null | undefined>