/* cspell: disable */

// Пользовательская реализация setTimeout

function customSetTimeout(callback, delay) {
  // Получаем текущее время
  const start = Date.now();

  // Вычисляем время окончания
  const end = start + delay;

  // Цикл ожидания, пока не истечет заданная задержка
  while (Date.now() < end) {
    // Этот цикл будет блокировать выполнение
  }

  // Выполняем функцию обратного вызова
  callback();
}

// Пример использования:
console.log("Начало");
customSetTimeout(() => {
  console.log("Выполнено через 2 секунды");
}, 2000);
console.log("Конец");
