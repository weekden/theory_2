/* cspell: disable */

// Реализация функции curryLogger

function curryLogger(logFunction) {
  return function curried(...args) {
    // Если передано достаточно аргументов, вызываем логирующую функцию
    if (args.length >= logFunction.length) {
      return logFunction(...args);
    }

    // Иначе возвращаем новую каррированную функцию
    return function (...nextArgs) {
      return curried(...args, ...nextArgs);
    };
  };
}

// Пример логирующей функции
function log(level, message) {
  console.log(`[${level}] ${message}`);
}

// Создаем каррированную версию логирующей функции
const curriedLog = curryLogger(log);

// Примеры использования
curriedLog("INFO", "Это информационное сообщение."); // [INFO] Это информационное сообщение.
curriedLog("ERROR")("Произошла ошибка."); // [ERROR] Произошла ошибка.
curriedLog("DEBUG")("Отладочная информация", "Дополнительные данные."); // [DEBUG] Отладочная информация Дополнительные данные.
