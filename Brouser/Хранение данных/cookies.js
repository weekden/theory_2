/* cspell: disable */

/*      Файлы cookie (или просто cookies)
— это небольшие фрагменты данных, которые веб-сайты могут сохранять на компьютере пользователя. 
Они используются для хранения информации о пользователе и его взаимодействии с сайтом. 
В JavaScript доступ к cookie осуществляется через свойство document.cookie.


Хранение данных: 
  - небольшие объемы данных (обычно до 4 КБ). (для идентификаторов сессий, предпочтений пользователя и др)
  - Ограничение на количество файлов cookie (около 20-50 cookies на домен)
Срок действия: 
  Если срок действия не установлен, cookie будет удален, когда пользователь закроет браузер (сессионный cookie). 
  Если срок действия установлен, cookie будет храниться до указанной даты.
Доступность: Cookies доступны на стороне клиента и могут быть отправлены на сервер с каждым HTTP-запросом, что позволяет серверу идентифицировать пользователя.
Безопасность: Cookies могут быть настроены с флагами безопасности, такими как HttpOnly (не доступны через JavaScript) и Secure (отправляются только по HTTPS).


Установка - формат: "key=value; expires=date; path=path; domain=domain; secure"
.          Чтобы сохранить корректное форматирование, их следует экранировать с помощью встроенной функции encodeURIComponent:
.          Если вы хотите установить несколько cookies, вам нужно делать это по отдельности для каждого из них.
Чтение - возвращает строку, содержащую все cookies, доступные для текущего документа, в формате key=value. 
.        Однако он не включает атрибуты, такие как expires, path, domain и secure.
Удаление - установить его срок действия в прошлое

*/

// Установка cookie
document.cookie = "username=JohnDoe; expires=Fri, 31 Dec 2023 23:59:59 GMT; max-age=3600; path=/; domain=example.com; secure; HttpOnly";
document.cookie = "sessionId=abc123; expires=Fri, 31 Dec 2023 23:59:59 GMT; path=/";
document.cookie = encodeURIComponent('username') + '=' + encodeURIComponent('JohnDoe'); // "user%20name=John%20Doe"

// Чтение cookie
console.log(document.cookie); // "username=JohnDoe; sessionId=abc123"

// Получение конкретного cookie
function getCookie(name) {
  const value = `; ${document.cookie}`; // "; username=JohnDoe; sessionId=abc123"
  const parts = value.split(`; ${name}=`); // [ "", "JohnDoe; sessionId=abc123" ]
  console.log("🚀 ~ getCookie ~ parts:", parts)
  if (parts.length === 2) return parts.pop().split(';').shift(); // return decodeURIComponent(parts.pop().split(';').shift());
  // "JohnDoe; sessionId=abc123"
  // ['JohnDoe', 'sessionId=abc123']
  // 'JohnDoe'
}

console.log(getCookie('username')); // "JohnDoe"

// Удаление cookie
document.cookie = "username=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=example.com";
document.cookie = "username=; max-age=-1; path=/; domain=example.com";


/*            Атрибуты 
domain=example.com
  Указывает домен, для которого cookie будет доступен. 
  Если не указать, cookie будет доступен только для домена, который его установил.

expires=Fri, 31 Dec 2023 23:59:59 GMT 
  Указывает дату и время, когда cookie истечет. 
  Если этот атрибут не установлен, cookie будет считаться сессионным и будет удален, когда пользователь закроет браузер.
  Формат: Дата и время в формате GMT.

max-age=3600
  Указывает максимальное время жизни cookie в секундах. После истечения этого времени cookie будет удален.

path=/   ---   path=/subfolder/
  Указывает путь на сервере, для которого cookie будет доступен. 
  Если не указать, cookie будет доступен только для текущего пути.

secure
  Указывает, что cookie будет передаваться только по защищенному соединению (HTTPS). 
  Это помогает защитить cookie от перехвата.

HttpOnly
  Указывает, что cookie не будет доступен через JavaScript (например, через document.cookie). 
  Это помогает защитить cookie от атак типа XSS (межсайтовый скриптинг).

SameSite=   (не поддерживается старыми браузерами, выпущенными до 2017 года)
  Strict
    Cookies с этим атрибутом никогда не отправляются с запросами, инициированными с других сайтов.
    Это обеспечивает высокий уровень защиты от CSRF, но может ухудшить пользовательский опыт, 
    так как пользователи могут не быть распознаны при переходе по законным ссылкам.

  Lax
    позволяет отправлять cookies с запросами, инициированными с других сайтов, только в безопасных случаях:
      Метод HTTP является "безопасным" (например, GET).
      Запрос инициирован навигацией на верхнем уровне (например, переход по ссылке).

*/