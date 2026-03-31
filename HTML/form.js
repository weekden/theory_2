/* cspell: disable  */

/*      <form>

action - куда отправлять данные
  "https://api.example.com/users"  - Абсолютный URL
  "/api/submit"                    - Относительный URL
  "" | "#" | "?page=results"       - Текущая страница
  "javascript:void(0)"             - Обработка через JS

method - метод отправки
  "GET" (по умолчанию), PUT, DELETE, PATCH


enctype - тип кодирования данных (ИГНОРИРУЕТСЯ для GET запросов!)
  "application/x-www-form-urlencoded" (по умолчанию) (name=Иван&city=Москва)
  "multipart/form-data" (для файлов) (Разделяет данные на части (parts) с границами)
  "text/plain" (простой текст - редко) (title=Заголовок content=Текст)


target - где открыть ответ
  "_blank"   - Новая вкладка
  "_self"    - Текущая вкладка (по умолчанию)
  "frame1"   - Конкретный фрейм

autocomplete - автозаполнение (on / off)
novalidate - отключить валидацию (Отключает ТОЛЬКО браузерную валидацию)
name - имя формы

<button
  type="submit" - отправка формы (по умолчанию у кнопки)
  type="button" - нейтральная кнопка
  type="reset" - сброс формы
>

<input type="submit">
<input type="reset">

*/

//
//
/*        связь поля с формой form="mainForm"

  <form id="mainForm"></form>
  <input type="text" name="name" form="mainForm">
  <button type="submit" form="mainForm">

  <!-- Поле находится вне формы, но относится к ней -->
  Если кнопка не связана с формой, то по умолчанию она НИЧЕГО не отправляет.

*/
//
//
/*        переопределение 

formaction - переопределение action
formmethod - переопределение method
formenctype - переопределение enctype
formtarget - переопределение target
formnovalidate - отключение валидации для кнопки

  <form action="/default-submit" method="POST">
    <input type="text" name="data">
    
    <button type="submit">Обычная отправка</button>
    <!-- Отправит POST на /default-submit -->
    
    <button type="submit" 
            formaction="/special-submit"
            formmethod="GET"
            formtarget="_blank"
            formnovalidate>
      Особая отправка
    </button>
    <!-- Отправит GET на /special-submit в новой вкладке без валидации -->
  </form>

*/
//
//
/*        <button> без атрибута type

<form action="/submit" method="POST">
    <input type="text" name="username" value="Иван">
    <button>Кнопка без type</button>
</form>

Результат: Кнопка ведет себя как type="submit"! Форма отправится!
Спецификация HTML: <button> по умолчанию type="submit"



*/
//
//
/*

*/
