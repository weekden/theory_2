/* cspell: disable */

/*  Symbol

1) Для того чтобы объект стал итерируемым, он должен реализовать метод Symbol.iterator.
2) Итератор должен реализовать метод next(), который возвращает объект с двумя свойствами:
  - value: текущее значение итерации.
  - done: логическое значение, указывающее, завершена ли итерация.

Итератор — это объект, который предоставляет интерфейс для последовательного доступа к элементам коллекции.
*/

const myObject = {
  a: 1,
  b: 2,
  c: 3,

  [Symbol.iterator]() {
    const keys = Object.keys(this); // Получаем ключи объекта
    let index = 0;

    return {
      next: () => {
        if (index < keys.length) {
          const key = keys[index++];
          return { value: [key, this[key]], done: false }; // Возвращаем ключ и значение
        } else {
          return { done: true }; // Завершение итерации
        }
      },
    };
  },
};

// Используем наш итерируемый объект
for (const [key, value] of myObject) {
  console.log(`${key}: ${value}`);
}

// Вывод:
// a: 1
// b: 2
// c: 3

//////////////

let range = {
  from: 1,
  to: 5,
};

// 1. вызов for..of сначала вызывает эту функцию
range[Symbol.iterator] = function () {
  // ...она возвращает объект итератора:
  // 2. Далее, for..of работает только с этим итератором,
  // запрашивая у него новые значения
  return {
    current: this.from,
    last: this.to,

    // 3. next() вызывается на каждой итерации цикла for..of
    next() {
      // 4. он должен вернуть значение в виде объекта {done:.., value :...}
      if (this.current <= this.last) {
        return { done: false, value: this.current++ };
      } else {
        return { done: true };
      }
    },
  };
};

// теперь работает!
for (let num of range) {
  alert(num); // 1, затем 2, 3, 4, 5
}
