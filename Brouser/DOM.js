/* cspell: disable */

/*        Document Object Model (DOM)
структуру документа в виде дерева объектов
взаимодействовать с HTML и XML документами

Структура дерева: документ в виде иерархической структуры, где каждый элемент, атрибут и текстовый узел являются объектами
  Корнем дерева является объект document

Объекты и методы: Каждый элемент - объект, и у этих объектов есть свойства и методы.

DOM – не только для браузеров
браузер автоматически корректирует код при построении DOM.

Window =>
  DOM (Document): document       
  BOM (Browser): location, history, screen, 
  JavaScript: Object, Array, Function


Существует 12 типов узлов. Но на практике мы в основном работаем с 4 из них:

  document – «входная точка» в DOM.
  узлы-элементы – HTML-теги, основные строительные блоки.
  текстовые узлы – содержат текст.
  комментарии – иногда в них можно включить информацию, которая не будет показана, но доступна в DOM для чтения JS.

    document.documentElement – объект <html>
    document.body – объект <body> (может быть равен null)
    document.head - <head>
    #text - Текст внутри элементов образует текстовые узлы, обозначенные как, он находится всегда на самом нижнем уровне.
    #comment - все, что есть в HTML, даже комментарии, является частью DOM.

  Дочерние узлы (или дети) – элементы, непосредственные дети узла.
  Потомки – все элементы, которые лежат внутри данного, включая детей, их детей и т.д.
  Соседи – это узлы, у которых один и тот же родитель.


DOM-коллекции – только для чтения
DOM-коллекции живые
  

Для всех узлов: parentNode, childNodes, firstChild, lastChild, previousSibling, nextSibling.
Только для узлов-элементов: parentElement, children, firstElementChild, lastElementChild, previousElementSibling, nextElementSibling.

Метод	                  Ищет по...	      Ищет внутри элемента?   	Возвращает живую коллекцию?
querySelector	          CSS-selector	            ✔	                 -
querySelectorAll	      CSS-selector	            ✔	                  -
getElementById	        id	                      -	                  -
getElementsByName	      name	                    -	                  ✔
getElementsByTagName	  tag or '*'	              ✔	                  ✔
getElementsByClassName	class	                    ✔	                  ✔

elem.matches(css), который проверяет, удовлетворяет ли элемент CSS-селектору.
elem.closest(css) ищет ближайшего по иерархии предка, соответствующему данному CSS-селектору. Сам элемент также включён в поиск.
elemA.contains(elemB) вернёт true, если elemB находится внутри elemA (elemB потомок elemA) или когда elemA==elemB.



Главные свойства DOM-узла:
  nodeType - Свойство nodeType позволяет узнать тип DOM-узла. Его значение – числовое: 1 для элементов,3 для текстовых узлов, и т.д. Только для чтения.
  innerHTML - Внутреннее HTML-содержимое узла-элемента. Можно изменять.
  outerHTML - Полный HTML узла-элемента. Запись в elem.outerHTML не меняет elem. Вместо этого она заменяет его во внешнем контексте.
  nodeValue/data - Содержимое узла-неэлемента (текст, комментарий). Эти свойства практически одинаковые, обычно мы используем data. Можно изменять.
  textContent - Текст внутри элемента: HTML за вычетом всех <тегов>. Запись в него помещает текст в элемент, при этом все специальные символы и теги интерпретируются как текст. Можно использовать для защиты от вставки произвольного HTML кода.
  hidden - CSS display:none.




Например у <input> (HTMLInputElement) есть свойства value, type, 
у элементов <a> (HTMLAnchorElement) есть href и т.д.

Атрибуты – это то, что написано в HTML.
Свойства – это то, что находится в DOM-объектах.

Методы для работы с атрибутами:

elem.hasAttribute(name) – проверить на наличие.
elem.getAttribute(name) – получить значение.
elem.setAttribute(name, value) – установить значение.
elem.removeAttribute(name) – удалить атрибут.
elem.attributes – это коллекция всех атрибутов.
elem.dataset.about.

Нужен нестандартный атрибут. Но если он начинается с data-, тогда нужно использовать dataset.
"data-about", то обратиться к нему можно как elem.dataset.about.

*/

/*
Методы для создания узлов:

  document.createElement(tag) – создаёт элемент с заданным тегом,
  document.createTextNode(value) – создаёт текстовый узел (редко используется),
  elem.cloneNode(deep) – клонирует элемент, если deep==true, то со всеми дочерними элементами.

Вставка и удаление:

  node.append(...nodes or strings) – вставляет в node в конец,
  node.prepend(...nodes or strings) – вставляет в node в начало,
  node.before(...nodes or strings) – вставляет прямо перед node,
  node.after(...nodes or strings) – вставляет сразу после node,
  node.replaceWith(...nodes or strings) – заменяет node.
  node.remove() – удаляет node.
Устаревшие методы:

  parent.appendChild(node)
  parent.insertBefore(node, nextSibling)
  parent.removeChild(node)
  parent.replaceChild(newElem, node)
  Все эти методы возвращают node.

Если нужно вставить фрагмент HTML, то elem.insertAdjacentHTML(where, html) вставляет в зависимости от where:

  "beforebegin" – вставляет html прямо перед elem,
  "afterbegin" – вставляет html в elem в начало,
  "beforeend" – вставляет html в elem в конец,
  "afterend" – вставляет html сразу после elem.
  Также существуют похожие методы elem.insertAdjacentText и elem.insertAdjacentElement, они вставляют текстовые строки и элементы, но они редко используются.

Чтобы добавить HTML на страницу до завершения её загрузки:

document.write(html)
*/

/*
Для управления классами существуют два DOM-свойства:

  className – строковое значение, удобно для управления всем набором классов.
  classList – объект с методами add/remove/toggle/contains, удобно для управления отдельными классами.

Свойство style.cssText соответствует всему атрибуту "style", полной строке стилей.
Метод getComputedStyle(elem, [pseudo]) возвращает объект, похожий по формату на style. Только для чтения.
*/

/*
У элементов есть следующие геометрические свойства (метрики):

  offsetParent – ближайший CSS-позиционированный родитель или ближайший td, th, table, body.
  offsetLeft/offsetTop – позиция в пикселях верхнего левого угла относительно offsetParent.
  offsetWidth/offsetHeight – «внешняя» ширина/высота элемента, включая рамки.
  clientLeft/clientTop – расстояние от верхнего левого внешнего угла до внутренного. Для операционных систем с ориентацией слева-направо эти свойства равны ширинам левой/верхней рамки. Если язык ОС таков, что ориентация справа налево, так что вертикальная полоса прокрутки находится не справа, а слева, то clientLeft включает в своё значение её ширину.
  clientWidth/clientHeight – ширина/высота содержимого вместе с внутренними отступами padding, но без полосы прокрутки.
  scrollWidth/scrollHeight – ширина/высота содержимого, аналогично clientWidth/Height, но учитывают прокрученную, невидимую область элемента.
  scrollLeft/scrollTop – ширина/высота прокрученной сверху части элемента, считается от верхнего левого угла.
*/

/*
Размеры:

Ширина/высота видимой части документа (ширина/высота области содержимого): document.documentElement.clientWidth/Height

Ширина/высота всего документа со всей прокручиваемой областью страницы:

let scrollHeight = Math.max(
  document.body.scrollHeight, document.documentElement.scrollHeight,
  document.body.offsetHeight, document.documentElement.offsetHeight,
  document.body.clientHeight, document.documentElement.clientHeight
);
Прокрутка:

Прокрутку окна можно получить так: window.pageYOffset/pageXOffset.

Изменить текущую прокрутку:

window.scrollTo(pageX,pageY) – абсолютные координаты,
window.scrollBy(x,y) – прокрутка относительно текущего места,
elem.scrollIntoView(top) – прокрутить страницу так, чтобы сделать elem видимым (выровнять относительно верхней/нижней части окна).


Любая точка на странице имеет координаты:

Относительно окна браузера – elem.getBoundingClientRect().
Относительно документа – elem.getBoundingClientRect() плюс текущая прокрутка страницы.
*/
