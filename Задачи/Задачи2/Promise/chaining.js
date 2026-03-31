/* cspell: disable */

/* обрабатывает цепочку обещаний и улавливает любые ошибки, полезную для сценариев выборки данных.
*/

function fetchDataWithChaining(fetchFunction) {
  return fetchFunction()
      .then(response => {
          // Предполагаем, что ответ — это JSON
          if (!response.ok) {
              throw new Error('Ошибка сети: ' + response.statusText);
          }
          return response.json(); // Преобразуем ответ в JSON
      })
      .then(data => {
          // Обработка данных
          console.log('Полученные данные:', data);
          return data; // Возвращаем данные для дальнейшей обработки
      })
      .catch(error => {
          console.error('Произошла ошибка:', error.message);
          throw error; // Можно выбросить ошибку, если нужно продолжить обработку
      });
}




const fetchExampleData = () => {
    return fetch('https://jsonplaceholder.typicode.com/posts/1'); // Пример API
};

fetchDataWithChaining(fetchExampleData)
    .then(data => {
        console.log('Данные успешно получены:', data);
    })
    .catch(error => {
        console.error('Ошибка при получении данных:', error.message);
    });
