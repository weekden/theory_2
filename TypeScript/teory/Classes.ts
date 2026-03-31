/* cspell: disable */

/*  */

class Car {
    name: string
    price: number

    constructor(name: string, price: number) {
        this.name = name
        this.price = price
    }

    public getInfo():string {
        return `${this.name} - ${this.price}`
    }

    private getInfo2():string {
        return `${this.name} - ${this.price}`
    }

    protected getInfo3():string {
        return this.getInfo2()
    }

}

new Car('bmw', 10000).getInfo()


/*           Modificarory

public - публичные для пользования

    public getInfo():string {
        return `${this.name} - ${this.price}`
    }

private - можно вызвать только внутри класса

    private getInfo():string {
        return `${this.name} - ${this.price}`
    }

protected - можно вызывать внутри классы которые extends от другого класса через this.метод()

    protected getInfo3():string {
        return this.getInfo2()
    }
*/

class Bass extends Car {
    constructor(name: string, price: number) {
        super(name, price)
    }

    test() {
        return this.getInfo()
    }

    // Свойство "getInfo2" является закрытым и доступно только в классе "Car".
    
    test3() {
        return this.getInfo3()
    }
}



/* abstract */

abstract class User {
    constructor(public name: string, public age: number) {

    }

    abstract getPass(): string // реализация данного метода должна быть обязательная в наследуюмых классах
}