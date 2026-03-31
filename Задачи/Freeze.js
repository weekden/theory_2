/* cspell: disable */

// Реализация функции глубокого замораживания объекта

function deepFreeze(obj) {
  // Замораживаем сам объект
  Object.freeze(obj);

  // Проходим по всем свойствам объекта
  Object.keys(obj).forEach((key) => {
    const value = obj[key];

    // Если свойство является объектом и не заморожено, рекурсивно замораживаем его
    if (value && typeof value === "object" && !Object.isFrozen(value)) {
      deepFreeze(value);
    }
  });

  return obj; // Возвращаем замороженный объект
}

// Пример использования
const nestedObject = {
  a: 1,
  b: {
    c: 2,
    d: {
      e: 3,
    },
  },
};

const frozenObject = deepFreeze(nestedObject);

// Проверка заморозки
frozenObject.a = 10; // Не изменит значение
frozenObject.b.c = 20; // Не изменит значение
frozenObject.b.d.e = 30; // Не изменит значение

console.log(nestedObject); // { a: 1, b: { c: 2, d: { e: 3 } } }
