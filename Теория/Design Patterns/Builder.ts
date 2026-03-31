/* cspell: disable */

/*        Builder

Паттерн Builder помогает создавать сложные объекты пошагово. 
Вместо того чтобы создавать объект одним большим конструктором с кучей параметров, вы строите объект по частям, вызывая разные методы. 
В конце вы получаете готовый объект.

Зачем нужен Builder?
  Когда объект очень сложный и имеет много параметров.
  Когда нужно создавать разные варианты объекта, меняя порядок или набор параметров.
  Чтобы код создания объекта был более читаемым и удобным.

Почему это удобно?
  Можно легко создавать разные варианты пиццы, вызывая разные методы.
  Код читается как рецепт: «сделай большую пиццу, добавь сыр и пепперони».
  Если нужно добавить новый ингредиент, просто добавьте новый метод в Builder — не ломая существующий код.

Когда использовать Builder?
  Когда объект сложный и имеет много параметров.
  Когда нужно создавать разные варианты объекта.
  Чтобы избежать конструктора с множеством параметров.

Представим, что мы хотим создать пиццу. 
У пиццы много параметров: размер, сыр, соус, овощи и т.п. 
Создавать пиццу через конструктор с 10 параметрами неудобно.

*/

//Опишем класс Пиццы:
class Pizza {
  size: string;
  cheese: boolean;
  pepperoni: boolean;
  mushrooms: boolean;

  constructor() {
    this.size = "medium";
    this.cheese = false;
    this.pepperoni = false;
    this.mushrooms = false;
  }
}

//Создадим Builder для пиццы:
class PizzaBuilder {
  private pizza: Pizza;

  constructor() {
    this.pizza = new Pizza();
  }

  setSize(size: string): PizzaBuilder {
    this.pizza.size = size;
    return this; // возвращаем this для цепочки вызовов
  }

  addCheese(): PizzaBuilder {
    this.pizza.cheese = true;
    return this;
  }

  addPepperoni(): PizzaBuilder {
    this.pizza.pepperoni = true;
    return this;
  }

  addMushrooms(): PizzaBuilder {
    this.pizza.mushrooms = true;
    return this;
  }

  build(): Pizza {
    return this.pizza;
  }
}

//Найти еще
//Используем Builder для создания пиццы:
const myPizza = new PizzaBuilder()
  .setSize("large")
  .addCheese()
  .addPepperoni()
  .build();

console.log(myPizza);
// Pizza { size: 'large', cheese: true, pepperoni: true, mushrooms: false }