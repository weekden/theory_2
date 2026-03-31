/* cspell: disable */

function logElapsedTime(initialInterval, increment) {
    let startTime = Date.now(); // Запоминаем время начала
  
    let currentInterval = initialInterval; // Начальный интервал
    let timerId; // Переменная для хранения идентификатора таймера

    // Функция для логирования прошедшего времени
    function logTime() {
        let elapsedTime = Date.now() - startTime; // Вычисляем прошедшее время
        console.log(`Прошло времени: ${elapsedTime} мс`);

        // Увеличиваем интервал
        currentInterval += increment;

        // Останавливаем текущий таймер и запускаем новый с увеличенным интервалом
        clearInterval(timerId);
        timerId = setTimeout(logTime, currentInterval);
    }

    // Запускаем первый таймер
    timerId = setTimeout(logTime, currentInterval);

  
    // Возвращаем функцию для остановки логирования
    return function stop() {
        clearTimeout(timerId); // Останавливаем таймер
        console.log('Логирование остановлено.');
    };
}

const stopLogging = logElapsedTime(1000, 500); // Начальный интервал 1 секунда, увеличение на 500 мс

// Останавливаем логирование через 10 секунд
setTimeout(() => {
    stopLogging();
}, 10000);
