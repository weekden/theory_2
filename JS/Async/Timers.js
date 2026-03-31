/* cspell: disable */

/*              Таймеры в JavaScript

setTimeout(): позволяет выполнить функцию один раз через заданный интервал времени.
setInterval(): позволяет выполнять функцию периодически через заданный интервал времени.

  setTimeout(function, delay, param1, param2, ...);
    function: функция, которую нужно выполнить.
    delay: задержка в миллисекундах.
    param1, param2, ...: дополнительные параметры, передаваемые в функцию.

Дрейф таймера (Timer Drift) - это накопление ошибки во времени из-за неточности таймеров.
    */

const timerId = setTimeout(() => {}, 1000);
clearTimeout(timerId); // для setTimeout

const intervalId = setInterval(() => {}, 1000);
clearInterval(intervalId); // для setInterval

/*

requestAnimationFrame(): оптимизирован для анимаций, позволяет вызывать функцию перед следующим перерисовкой экрана.
  Это означает, что браузер может выполнять анимации более плавно и эффективно, 
  синхронизируя их с частотой обновления экрана (обычно 60 кадров в секунду).

  requestAnimationFrame(callback);
    callback: функция, которая будет вызвана перед следующей перерисовкой браузера.


*/

function animate() {
  position += 2; // Увеличиваем позицию
  box.style.left = position + "px"; // Перемещаем элемент

  // Если элемент не вышел за пределы экрана, продолжаем анимацию
  if (position < window.innerWidth) {
    requestAnimationFrame(animate);
  }
}

// вызывает функцию animate перед следующей перерисовкой.
requestAnimationFrame(animate);
