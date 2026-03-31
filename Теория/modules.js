/* cspell: disable */

/*        Modules in JavaScript 
 */

/*              Module pattern (шаблон модуля)
— это концепция, направленная на организацию кода в самостоятельные, независимые блоки, называемые модулями.
Каждый модуль содержит связанные друг с другом функции, переменные и другие ресурсы, которые могут использоваться совместно, 
но при этом изолированы от остальной части кода.

Модуль — это логический блок кода, это объекты в логическом смысле
модуль определяется с помощью директивы export или др.
В этом случае, math.js — это файл, а add и subtract — это модули, которые экспортируются из этого файла.

Цель шаблона модуля
  Изоляция кода: Модули изолированы друг от друга, что снижает риск конфликтов и несовместимости кода. 
  Управление зависимостями: Модули могут иметь зависимости от других модулей
  Улучшение читаемости и maintainability: Модули делают код более организованным и легче понять
  Увеличение повторного использования кода: Модули можно использовать повторно в других частях приложения или даже в других приложениях


4 наиболее распространенных типа модулей: AMD, ES6, CommonJS и UMD.

  AMD - require и define. Асинхронно.
  ES6 (ECMAScript 6) - import и export. Синхронно,
  CommonJS - module.exports и require. Разработана для Node.js и серверной разработки. Синхронно.
  UMD (Universal Module Definition) - позволяет модулю работать как в окружении AMD, как и в окружении CommonJS.

  Если вы работаете с более старыми версиями JavaScript, вам может потребоваться использовать другие способы реализации шаблона модуля, 
    Immediately Invoked Function Expression (IIFE) - самовызывающяяся функция
    Asynchronous Module Definition (AMD) - это подход к определению модулей, который позволяет модулям загружаться асинхронно. 
      AMD был разработан для решения проблемы зависимости модулей, когда несколько модулей должны загружаться одновременно.
      модули не блокируют выполнение кода и могут загружаться параллельно, что может существенно ускорить загрузку 


Несколько способов экспортировать:

  export default — слово, для экспорта по умолчанию одного значения
    По умолчанию переименовывать сущности при импорте или экспорте нельзя.
    Но может быть использовано для импорта значения, которое не имеет имени, или имя которого неизвестно. 

      export default function greet(name) {}
      export default 'Hello, World!';

      import greet from './module.js';
      import message from './module.js';
  
  export — слово, для экспорта именованных значений
    Можно переименовывать при импорте с помощью 'as' 

      export function greet(name) {}
      export const getPi = () => {}

      import { greet, getPi } from './module.js';
      import { greet as sayHello, getPi as PI_VALUE } from './module.js';

  exports — это объект, для динамического экспорта значений, с помощью require или import.
    "exports" используется в основном в Node.js и не поддерживается в браузерах.

      function greet(name) {}
      exports.greet = greet;

      const { greet } = require('./module.js');

! порядок импортированных сущностей может повлиять на их доступность.
! При использовании именованных экспортов важно учитывать, что имена сущностей, должны совпадать
! только одно значение может быть экспортировано по умолчанию



Динамические импорты — это возможность импортировать модули во время выполнения кода, а не при его компиляции. 
  В JavaScript динамические импорты могут быть реализованы с помощью функции import().
  Функция import() принимает в качестве аргумента строку, содержащую путь к модулю, который нужно импортировать, 
  и возвращает промис, который разрешается, когда модуль загружен.

  // dynamic-import.js
  async function loadModule() {
    const module = await import('./module.js');
    console.log(module.default());
  }

  loadModule();

  
  Мы ожидаем, пока модуль загрузится, а затем вызываем функцию default() из этого модуля.
    module.default — это свойство, которое возвращается функцией import()
    Это свойство содержит значение, экспортированное по умолчанию из модуля
    module.default() — это вызов функции по умолчанию



*/

//                ES6

// weather.js
const axios = require('axios');

const apiKey = 'your_api_key_here';

export async function getWeather(city) {
  try {
    const response = await axios.get(`http://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`);
    return response.data;
  } catch (error) {
    console.error(error);
    throw new Error('Failed to fetch weather data');
  }
}

// main.js
import { getWeather } from './weather.js';

getWeather('London')
  .then(data => console.log(data))
  .catch(error => console.error(error));



//                Immediately Invoked Function Expression (IIFE)
// math.js
var mathModule = (function() {
  // Приватные переменные и функции
  var pi = 3.14;
  function add(x, y) {
    return x + y;
  }

  // Публичные функции
  return {
    multiply: function(x, y) {
      return x * y;
    },
    divide: function(x, y) {
      return x / y;
    },
    // Экспорт приватной переменной
    getPi: function() {
      return pi;
    }
  };
})();

// Использование модуля
console.log(mathModule.multiply(3, 4)); // 12
console.log(mathModule.divide(8, 2)); // 4
console.log(mathModule.getPi()); // 3.14




//                  Asynchronous Module Definition (AMD)
/*  
Функция define принимает в качестве аргумента функцию, которая возвращает публичные функции и переменные нашего модуля.
Для использования модуля, мы можем использовать функцию require для асинхронной загрузки модуля:

В подходе AMD, каждый модуль определяется с помощью функции define, 
которая принимает в качестве аргумента массив зависимостей и функцию factories (фабрику), которая создает модуль.
Зависимости загружаются асинхронно и передаются в качестве аргументов функции factories, когда они доступны.

зависимость модуля — это другой модуль, который необходим для работы данного модуля.
Когда мы импортируем модуль math.js в другом модуле, мы также должны импортировать все его зависимости:
*/

// math.js
define(['./logger'], function(logger) {
  // Приватные переменные и функции
  var pi = 3.14;
  function add(x, y) {
    logger.log('Adding ' + x + ' and ' + y);
    return x + y;
  }

  // Публичные функции
  return {
    multiply: function(x, y) {
      logger.log('Multiplying ' + x + ' and ' + y);
      return x * y;
    },
    divide: function(x, y) {
      logger.log('Dividing ' + x + ' and ' + y);
      return x / y;
    },
    // Экспорт приватной переменной
    getPi: function() {
      logger.log('Getting PI');
      return pi;
    }
  };
});

// main.js
require(['./math', './logger'], function(math, logger) {
  console.log(math.multiply(3, 4)); // 12
  console.log(math.divide(8, 2)); // 4
  console.log(math.getPi()); // 3.14
  logger.log('This is a log message');
});

/////////////////////////////////////


// math.js
define(function() {
  // Приватные переменные и функции
  var pi = 3.14;
  function add(x, y) {
    return x + y;
  }

  // Публичные функции
  return {
    multiply: function(x, y) {
      return x * y;
    },
    divide: function(x, y) {
      return x / y;
    },
    // Экспорт приватной переменной
    getPi: function() {
      return pi;
    }
  };
});

/*
Функция require принимает в качестве аргумента 
  массив путей к модулям, которые нужно загрузить, и 
  функцию обратного вызова, которая будет вызвана, когда модули будут загружены. 
*/

// main.js
require(['./math.js'], function(mathModule) {
  console.log(mathModule.multiply(3, 4)); // 12
  console.log(mathModule.divide(8, 2)); // 4
  console.log(mathModule.getPi()); // 3.14
});


/*

Модули UMD определены с помощью функции, которая проверяет наличие функции define (AMD) или module.exports (CommonJS) 
и экспортирует модуль соответствующим образом.

Например, когда вы хотите создать модуль, который может быть использован tanto в браузере, как и в Node.js. 
Например, если вы создаете модуль для работы с API, вы можете определить его как UMD-модуль, 
чтобы он мог работать tanto в браузере (с помощью fetch API), как и в Node.js (с помощью модуля axios или request).

UMD — это удобный способ определения модулей, которые могут работать в различных окружениях, 
но он не так широко используется, как AMD, ES6 или CommonJS.

*/

/*
root, factory — это параметры функции-оболочки, которые принимают два аргумента: 
  root — это глобальный объект (в браузере это window, а в Node.js это global), а 
  factory — это функция, которая создает и возвращает модуль.

*/

// weather.js
(function (root, factory) {
  if (typeof define === 'function' && define.amd) {    // находится ли модуль в окружении AMD
    // AMD
    define(['exports'], factory); // вызывает функцию define, передавая массив зависимостей и функцию-фабрику, которая создает и возвращает модуль.
  } else if (typeof module === 'object' && module.exports) { // находится ли модуль в окружении CommonJS
    // CommonJS
    module.exports = factory(require('axios')); // назначает результат вызова функции-фабрики на module.exports, что позволяет модулю быть экспортированным в виде объекта
  } else { // находится в окружении браузера
    // Browser
    root.weather = factory(root.fetch); // назначаем результат вызова функции-фабрики на свойство root.weather, что делает модуль доступным в глобальном объекте window.
  }
}(this, function (axios) {
  // Приватные переменные и функции
  var apiKey = 'your_api_key_here';

  // Публичные функции
  return {
    getWeather: function (city) {
      if (typeof axios !== 'undefined') {
        // Node.js
        return axios.get(`http://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`)
          .then(response => response.data);
      } else {
        // Browser
        return fetch(`http://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`)
          .then(response => response.json());
      }
    }
  };
}));


// main.js (Node.js)
const weather = require('./weather.js');

weather.getWeather('London')
  .then(data => console.log(data));


// main.js (браузер)
import { getWeather } from './weather.js';

getWeather('London')
  .then(data => console.log(data));  