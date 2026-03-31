/* cspell: disable */

/*      Factory Method

Этот паттерн помогает создавать объекты, не указывая конкретный класс создаваемого объекта. 
Вместо этого он определяет интерфейс для создания объектов, а конкретные классы (подклассы) решают, какой именно объект создать.

Представьте, что у вас есть интернет-магазин, и вам нужно создавать разные типы товаров: Книги и Электроника. 
Вместо того чтобы создавать их напрямую, вы используете Factory Method.

Почему это полезно?
  Гибкость: Если вам нужно добавить новый тип продукта, вы просто создаете новый класс и новый создатель, не меняя существующий код.
  Упрощение кода: Вы не привязаны к конкретным классам, что делает ваш код более чистым и удобным для поддержки.
*/

//Создаем интерфейс для продукта:
interface Product {
    getName(): string;
}

//Создаем конкретные классы для каждого продукта:
class Book implements Product {
    public getName(): string {
        return "Это книга";
    }
}

class Electronics implements Product {
    public getName(): string {
        return "Это электроника";
    }
}

//Создаем интерфейс для создателя (фабрики):
abstract class Creator {
    public abstract factoryMethod(): Product;

    public someOperation(): string {
        const product = this.factoryMethod();
        return `Созданный продукт: ${product.getName()}`;
    }
}

//Создаем конкретные классы создателей:
class BookCreator extends Creator {
    public factoryMethod(): Product {
        return new Book();
    }
}

class ElectronicsCreator extends Creator {
    public factoryMethod(): Product {
        return new Electronics();
    }
}

//Используем фабрики:
//Теперь, когда вам нужно создать продукт, вы просто используете соответствующий создатель:

const bookCreator = new BookCreator();
console.log(bookCreator.someOperation()); // Вывод: Созданный продукт: Это книга

const electronicsCreator = new ElectronicsCreator();
console.log(electronicsCreator.someOperation()); // Вывод: Созданный продукт: Это электроника