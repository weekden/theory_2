/* cspell: disable */

// Реализация функции для выбора элементов DOM по атрибуту данных

function selectElementsByDataAttribute(dataAttribute, callback) {
  // Создаем селектор для поиска элементов с указанным атрибутом данных
  const selector = `[data-${dataAttribute}]`;

  // Находим все элементы, соответствующие селектору
  const elements = document.querySelectorAll(selector);

  // Применяем колбэк-функцию к каждому найденному элементу
  elements.forEach((element) => {
    callback(element);
  });
}

// Пример использования
// Предположим, у нас есть несколько элементов с атрибутом data-role
// <div data-role="admin">Admin</div>
// <div data-role="user">User </div>
// <div data-role="guest">Guest</div>

selectElementsByDataAttribute("role", (element) => {
  // Изменяем цвет фона для каждого элемента
  element.style.backgroundColor = "lightblue";
  // Выводим текст элемента в консоль
  console.log(element.textContent);
});
