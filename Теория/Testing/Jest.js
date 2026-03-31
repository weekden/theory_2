/* cspell: disable */


/*    Модульные тесты с помощью Jest

Jest — это фреймворк для тестирования, разработанный компанией Facebook. 
Одна из его целей — обеспечить «нулевую» настройку с помощью готовых к использованию инструментов. 

Настройка     npm install --save-dev jest

  package.json:

    "scripts": {
      "test": "jest"
    }

  Jest использует регулярное выражение, чтобы определить, какие файлы являются тестами. 
  По умолчанию он будет выполнять файлы .js и .jsx, если они находятся в каталоге __tests__ или заканчиваются суффиксом .test или .spec. 
  Вы можете указать его в файле package.json вашего проекта с помощью свойства testRegex.

  package.json:
 
    "jest": {
      "testRegex": "(/__tests__/.*|(\\.|/)(test|spec))\\.jsx?$"
    }
    

@jest-environment jsdom: Указывает, что тесты будут выполняться в окружении JSDOM, что позволяет имитировать браузерную среду.   


Создадим какую-нибудь простую функцию, которую мы могли бы протестировать.

  divide.js:
*/


function divide(a, b) {
  return a / b;
}

module.exports = divide;
    

/*
  
Наконец, давайте создадим тестовый файл. Чтобы следовать конфигурации именования по умолчанию, мы назовём его divide.test.js.

  divide.test.js
*/


const divide = require('./divide');

test('dividing 6 by 3 equals 2', () => {
  expect(divide(6, 3)).toBe(2);
});


/*
  Функция expect используется для проверки значения. 
  В качестве аргумента она принимает значение, которое вы хотите проверить: в нашем примере это результат функции divide. 



Выполнение этого теста с помощью npm run test приведёт к следующему результату:
  Функция test запускает тест. Она принимает три аргумента: имя теста, функцию, содержащую ожидания, и время ожидания (в миллисекундах).
  
  npm run test
    
  PASS  ./divide.test.js
  ✓ dividing 6 by 3 equals 2 (5ms)


Групповые тесты

  Обычно в каждом файле бывает больше одного теста. 
  С помощью Jest вы можете группировать их с помощью функции describe. 
  Она создаёт блок, в котором можно объединить несколько тестов.

  Вы можете заметить, что функция it используется вместо функции test. 
  Это часто используемый псевдоним. Выполнение it === test возвращает true.

*/


describe('in the math global object', () => {

  describe('the random function', () => {
    it('should return a number', () => {
      expect(typeof Math.random()).toEqual('number');
    })
    it('should return a number between 0 and 1', () => {
      const randomNumber = Math.random();
      expect(randomNumber).toBeGreaterThanOrEqual(0);
      expect(randomNumber).toBeLessThan(1);
    })
  });

  describe('the round function', () => {
    it('should return a rounded value of 4.5 being 5', () => {
      expect(Math.round(4.5)).toBe(5);
    })
  });

})








/*

describe('ProductModel', () => {: 
  Начинает группу тестов для класса ProductModel. Это помогает организовать тесты и предоставляет контекст для каждого теста.

beforeEach(() => { ... });: 
  Эта функция будет выполняться перед каждым тестом, что позволяет создавать новый экземпляр ProductModel для каждого теста, 
  обеспечивая чистоту состояния.

test('should ...', () => { ... });
  Определяет тест

expect(productModel.dataProduct).toBeNull();
  Проверяет, что значение

const mockCallback = jest.fn()
  Создает "мок" (тестовую) функцию.

jest.mock 
  для создания моков для class, чтобы избежать их реальной реализации в тестах.

(ProductView.prototype.render as jest.Mock) - мокаем метод render у прототипа ProductView
  ProductView.prototype.render - Здесь мы обращаемся к методу render, который находится на прототипе класса ProductView.
  as jest.Mock - Мы говорим компилятору TypeScript, что метод render следует рассматривать как мок-метод, предоставляемый Jest. Это позволяет нам использовать методы, такие как mockReturnValue, которые доступны только для моков.

  */


/*      expect().

.toBe(mockRender) - совпадает

.toEqual(value) - равен value
  Проверяет, что dataProduct теперь равно установленным данным.

.toHaveBeenCalled() - был вызван
  Проверяет, что мок-функция была вызвана, что подтверждает уведомление слушателя.

.toHaveBeenCalledWith(expect.any(ProductModel)) -  был вызван с аргументом

.toBeDefined() - определен
  Эта строка проверяет, что объект productPage был успешно создан и не равен undefined. 
  Это важно, потому что если экземпляр класса не был создан, то все последующие тесты не будут иметь смысла.

.any(value) - любой value
  не важно, какой именно экземпляр ProductModel был передан — главное, чтобы это был объект типа ProductModel.

*/

