/* cspell: disable */

/*
реализация функции, которая ведёт себя аналогично Promise.all: 
  принимает массив промисов (или значений), и возвращает новый промис, который:

  разрешается, когда все входные промисы успешно разрешились, с массивом их результатов в том же порядке;
  отклоняется, как только первый из входных промисов отклонится, с причиной этого отклонения.
*/

function myPromiseAll(promises) {
  return new Promise((resolve, reject) => {
      const results = [];
      let resolvedCount = 0;

      if (promises.length === 0) {
          // Если массив пуст, сразу разрешаем промис с пустым массивом
          return resolve([]);
      }

      promises.forEach((p, index) => {
          // Оборачиваем каждый элемент в Promise.resolve,
          // чтобы корректно работать с не-промисами
          Promise.resolve(p)
              .then(value => {
                  results[index] = value;
                  resolvedCount++;

                  if (resolvedCount === promises.length) {
                      resolve(results);
                  }
              })
              .catch(err => {
                  reject(err); // При первом отклонении отклоняем общий промис
              });
      });
  });
}



const p1 = Promise.resolve(1);
const p2 = new Promise(resolve => setTimeout(() => resolve(2), 100));
const p3 = 3; // обычное значение

myPromiseAll([p1, p2, p3])
    .then(results => {
        console.log(results); // [1, 2, 3]
    })
    .catch(error => {
        console.error('Ошибка:', error);
    });
