/* cspell: disable */

/*                Обработка ошибок, "try..catch"

Эта конструкция позволяет вам перехватывать и обрабатывать ошибки, 
которые могут возникнуть во время выполнения кода, 
что помогает предотвратить завершение программы и позволяет вам управлять ошибками.

Основные типы ошибок
  SyntaxError — ошибка синтаксиса (например, пропущена скобка).
  ReferenceError — обращение к несуществующей переменной.
  TypeError — неправильный тип данных (например, вызов не функции).
  RangeError — выход за границы допустимого диапазона.

  Custom Error — пользовательские ошибки, которые можно создавать самостоятельно.

Обработка ошибок с помощью

  - try..catch
  - Обработка ошибок с помощью Promise --- Promise.catch(error) {}
  - Обработка ошибок в async/await --- fetchData().catch(error) {}
  - Глобальная обработка ошибок --- window.addEventListener('error', () {})
  - Обработка ошибок с помощью throw ---  throw new Error('')

try — блок с потенциально опасным кодом.
catch — блок, который срабатывает, если в try возникла ошибка. В переменной error доступна информация об ошибке.
finally — (необязательный) блок, который выполняется всегда, независимо от того, была ошибка или нет.
*/

// throw <объект ошибки>
// let error = new Error(message);
// let error = new SyntaxError(message);
// let error = new ReferenceError(message);
// throw new Error("Это пользовательская ошибка!"); // Error { Это пользовательская ошибка! }

error.name // Error
error.message // Это пользовательская ошибка!

try {
  console.log("Попытка выполнить код...");
  throw new Error("Что-то пошло не так!"); // Искусственно вызываем ошибку
} catch (error) {
  console.error("Ошибка:", error.message);
  // Если нам не нужны детали ошибки, в catch можно пропустить (error): try {} catch {}
  throw error //передать ошибку дальше
} finally {
  console.log("Этот код выполнится в любом случае.");
  //если есть return: сначала срабатывает finally, а затем этот код return из try 
}




try {
    setTimeout(function () {
        noSuchVariable;
    }, 1000);
} catch (e) {
    console.log("я ошибка");
}


// 1. Простой пример:
try {
  // Попробуем выполнить код, который может вызвать ошибку
  let result = riskyFunction(); // Предположим, что эта функция не определена
} catch (error) {
  // Обработка ошибки
  console.error("Произошла ошибка:", error.message); //Произошла ошибка:riskyFunction is not defined
}





// 2. Обработка ошибок с использованием throw: для создания пользовательских ошибок.

try {
  throw new Error("Деление на ноль недопустимо!"); // Искусственно вызываем ошибку
} catch (error) {
  console.error("Ошибка:", error.message); // "Ошибка: Деление на ноль недопустимо!"
}






// 3. Пример с асинхронным кодом с использованием async/await.

async function fetchData() {
  try {
      let response = await fetch("https://api.example.com/data");
      if (!response.ok) {
          throw new Error("Сеть ответила с ошибкой: " + response.status);
      }
      let data = await response.json();
      console.log(data);
  } catch (error) {
      console.error("Ошибка при получении данных:", error.message); // Ошибка при получении данных: Failed to fetch
  }
}
fetchData();





// 4. Обработка ошибок в глобальном контексте
// Есть возможность обрабатывать необработанные ошибки на глобальном уровне

window.addEventListener('error', function(event) {
  console.error('Глобальная ошибка:', event.message);
});

window.addEventListener('unhandledrejection', function(event) {
  console.error('Необработанный промис:', event.reason);
});

// с помощью события window.onerror для браузеров и process.on('uncaughtException') для Node.js.

window.onerror = function(message, url, line, col, error) {
  console.error("Глобальная ошибка:", message);
  // Здесь можно отправить информацию об ошибке на сервер

  // message - Сообщение об ошибке.
  // url - URL скрипта, в котором произошла ошибка.
  // line, col - Номера строки и столбца, в которых произошла ошибка.
  // error -Объект ошибки.
};

process.on('uncaughtException', (error) => {
  console.error("Необработанная ошибка:", error);
  // Здесь можно завершить процесс или отправить информацию об ошибке на сервер
});










// Пример создания пользовательской ошибки

// Создание класса пользовательской ошибки:
class CustomError extends Error {
  constructor(message) {
      super(message); // Вызов конструктора родительского класса
      this.name = this.constructor.name; // Устанавливаем имя ошибки
      this.date = new Date(); // Добавляем дату возникновения ошибки
  }
}

// Использование пользовательской ошибки:
function doSomethingRisky() {
  throw new CustomError("Что-то пошло не так!");
}

try {
  doSomethingRisky();
} catch (error) {
  console.error(`${error.name}: ${error.message}`); // "CustomError: Что-то пошло не так!"
  console.error("Дата ошибки:", error.date); // Дата возникновения ошибки
}





// Пример с дополнительными свойствами

class ValidationError extends Error {
  constructor(message, field) {
      super(message);
      this.name = this.constructor.name; // Устанавливаем имя ошибки
      this.field = field; // Добавляем поле, связанное с ошибкой
  }
}

function validateInput(input) {
  if (!input) {
      throw new ValidationError("Поле не может быть пустым", "inputField");
  }
}

try {
  validateInput(""); // Вызываем ошибку
} catch (error) {
  console.error(`${error.name}: ${error.message}`); // "ValidationError: Поле не может быть пустым"
  console.error("Ошибка в поле:", error.field); // "Ошибка в поле: inputField"
}






/**/
/**/
/**/
/**/