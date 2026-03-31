/* cspell: disable */

// Миксины - это способ добавить функциональность в класс без наследования.

const CanFly = {
  fly() {
    console.log(`${this.name} is flying`);
  },
};

const CanSwim = {
  swim() {
    console.log(`${this.name} is swimming`);
  },
};

// Функция для применения миксинов
function applyMixins(derivedClass, mixins) {
  Object.assign(derivedClass.prototype, ...mixins);
}

class Animal {
  constructor(name) {
    this.name = name;
  }
}

class Duck extends Animal {
  // методы добавятся через миксины
}

// Применяем миксины к классу Duck
applyMixins(Duck, [CanFly, CanSwim]);

const duck = new Duck("Donald");
duck.fly(); // "Donald is flying" ✅
duck.swim(); // "Donald is swimming" ✅

//
//
//
//
//

// Альтернативный способ:

// Через функцию-миксин
const Flyable = (BaseClass) =>
  class extends BaseClass {
    fly() {
      console.log(`${this.name} is flying`);
    }
  };

const Swimmable = (BaseClass) =>
  class extends BaseClass {
    swim() {
      console.log(`${this.name} is swimming`);
    }
  };

class Duck extends Swimmable(Flyable(Animal)) {
  // теперь Duck имеет и fly() и swim()
}
