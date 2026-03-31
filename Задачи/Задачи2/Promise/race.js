/* cspell: disable */

/*
Создайте функцию для обработки условий гонки, разрешая или отклоняя со значением первого выполненного обещания.
*/

function myPromiseRace(promises) {
  return new Promise((resolve, reject) => {
      promises.forEach(p => {
          // Оборачиваем каждый элемент в Promise.resolve,
          // чтобы корректно работать с не-промисами
          Promise.resolve(p)
              .then(resolve)  // Разрешаем, если промис завершился успешно
              .catch(reject); // Отклоняем, если промис завершился с ошибкой
      });
  });
}



const p1 = new Promise((resolve) => setTimeout(() => resolve('Первый'), 100));
const p2 = new Promise((resolve) => setTimeout(() => resolve('Второй'), 50));
const p3 = new Promise((reject) => setTimeout(() => reject('Третий отклонён'), 75));

myPromiseRace([p1, p2, p3])
    .then(result => {
        console.log('Первый завершившийся промис:', result); // 'Второй'
    })
    .catch(error => {
        console.error('Ошибка:', error);
    });
