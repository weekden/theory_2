/* cspell: disable */

/*  */

// дженерики  (как аргументы функци, только передаете тип): <T>(args: T): T

function entity<T>(args: T): T {
    return args;
}

const entityArrow = <T>(args: T): T => {
    return args;
} 

// entity() // function entity<unknown>(args: unknown): unknown {
entity<number>(1) // function entity<number>(args: number): number {
entity<string>('1') // function entity<string>(args: string): string {

entityArrow<number>(1) // const entityArrow: <number>(args: number) => number => {
entityArrow<string>('1') // const entityArrow: <string>(args: string) => string => {

/* class Name<T> { 
        arg: name;
        consturtor(arg: T) {}

        method(): T
    }
    const ex = new Name<string>(arg)
    const ex = new Name<number>(arg)
 */
class Channel<T> {
    private name: T

    constructor(name: T) {
        this.name = name
    }

    getName(): T {
        return this.name
    }
}

new Channel<string>('TNT') // T === string
new Channel<number>(45) // T === number



// для interface (в type не работает)
interface IPair<K, V> {
    key: K,
    value: V
}

const pair1:IPair<string, number> = {
    key: '1',
    value: 1
}

const pair2:IPair<string, string> = {
    key: '1',
    value: '1'
}


// Как задать тип дженерика по умолчанию (через extends)

type TypeLength = {
    length: number
}

interface TypeLength2 {
    length: number
}

function getNameLength<T extends TypeLength>(entity: T): number {
    return entity.length
}

function getNameLength2<T extends TypeLength2>(entity: T): number {
    return entity.length
}

getNameLength({length: 6}) // 6
// getNameLength({length: '7'}) // Тип "string" не может быть назначен для типа "number".