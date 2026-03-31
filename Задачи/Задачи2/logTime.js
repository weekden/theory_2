/* cspell: disable */

function logElapsedTime(interval) {
    let start = Date.now(); // Запоминаем время начала

    // Функция для логирования прошедшего времени
    function logTime() {
        let elapsedTime = Date.now() - start; // Вычисляем прошедшее время
        console.log(`Прошло времени: ${elapsedTime} мс`);
    }

    // Запускаем интервал
    const timerId = setInterval(logTime, interval);

  
    // Возвращаем функцию для остановки интервала
    return function stop() {
        clearInterval(timerId); // Останавливаем интервал
        console.log('Логирование остановлено.');
    };
}

const stopLogging = logElapsedTime(1000); // Логируем каждую секунду

// Останавливаем логирование через 5 секунд
setTimeout(() => {
    stopLogging();
}, 5000);
