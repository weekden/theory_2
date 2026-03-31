/* cspell: disable */

/*      IndexedDB
- это встроенная в браузер база данных, 
низкоуровневый API для хранения значительных объемов структурированных данных на стороне клиента, 
включая файлы и большие двоичные объекты.

- позволяет хранить данные в виде объектов
- все операции выполняются асинхронно
- поддерживает транзакции (группа операций, которые должны завершиться либо успешно, либо с ошибкой)
- индексы позволяют быстро выполнять запросы к данным
- может хранить гораздо большие объемы данных, чем localStorage.
- база данных используется совместно несколькими вкладками, так как это один и тот же сайт

Технически данные обычно хранятся в домашнем каталоге пользователя вместе с настройками браузера, расширениями и т. д.

*/

///////////////////////////////////////////////////////////////////////////////////////////

/*       indexedDB.open(name, version)  ---   Создание и открытие базы данных

= indexedDB.open(name, version) - (подключиться к) базе данных.
= indexedDB.deleteDatabase(name) - удалить базу данных

Вызов возвращает openRequest объект, мы должны прослушивать события на нём:
  - success: база данных готова, в ней есть «объект базы данных» в openRequest.result, мы должны использовать его для дальнейших вызовов.
  - error: не удалось открыть.
  - upgradeneeded: база данных готова, но ее версия устарела / когда база данных ещё не существует 
  
db.onversionchange - запускается на «устаревшем» объекте базы данных. 
  информирует нас о попытке параллельного обновления, если текущая версия базы данных устаревает.
openRequest.onblocked -  сообщает, что где-то есть подключение к устаревшей версии, и оно не закрывается, 
  поэтому новое подключение невозможно установить.
*/

let request = indexedDB.open("myDatabase", 1);

request.onupgradeneeded = function(event) {
  // существующая версия базы данных меньше 2 (или она не существует)
  let db = openRequest.result;
  switch(event.oldVersion) { // existing db version
    case 0:
      // версия 0 означает, что у клиента не было базы данных 
    case 1:
      // у клиента была версия 1
  }
};

// И только если обработчик onupgradeneeded завершает работу без ошибок,
// запускается openRequest.onsuccess и база данных считается успешно открытой.
// продолжайте работать с базой данных, используя объект db
request.onsuccess = function(event) {
  let db = event.target.result;
  // База данных успешно открыта
};

request.onerror = function(event) {
  // Произошла ошибка при открытии базы данных
};



///////////////////////////////////////////////////////////////////////////////////////



/*                Работа с объектными хранилищами                 */

/*  Создание объектных хранилищ: 
Объектные хранилища используются для хранения данных. 
Хранилище объектов можно создать/изменить только при обновлении версии БД в обработчике upgradeneeded
  За пределами обработчика мы сможем добавлять/удалять/обновлять данные, 
  но хранилища объектов можно создавать/удалять/изменять только во время обновления версии.
Для каждого значения в хранилище должно быть уникальное значение key (число, дата, строка, двоичный файл или массив)

db.createObjectStore(name[, keyOptions]) - создания хранилища объектов (операция выполняется синхронно)
  name - название магазина, например, "books" для книг,
  keyOptions является необязательным объектом с одним из двух свойств:
    keyPath — путь к свойству объекта, которое IndexedDB будет использовать в качестве ключа, например id.
    autoIncrement — если true, то ключ для вновь сохранённого объекта генерируется автоматически в виде постоянно увеличивающегося числа.

db.objectStoreNames - получить список существующих объектов
  .length - Возвращает количество строк в strings.
  [index] / .item(index) - Возвращает строку с индексом index из strings.
  .contains(string) - Возвращает true, если содержит string, и false в противном случае.

db.deleteObjectStore(name) - удалить хранилище объектов
    */

//  использует id свойство в качестве ключа
let objectStore = db.createObjectStore("myObjectStore", { keyPath: "id" }); 




// создание / обновление базы данных без проверки версии

let openRequest = indexedDB.open("db", 2);
openRequest.onupgradeneeded = function() {
  let db = openRequest.result;
  if (!db.objectStoreNames.contains('books')) { // if there's no "books" store
    db.createObjectStore('books', {keyPath: 'id'}); // create it
  }
};




////////////////////////////////////////////////////////////////////////////////////////////////



/*                   Транзакции    
это группа операций, которые должны завершиться либо успешно, либо с ошибкой.

= db.transaction(store[, type]) - начать транзакцию
  store это название магазина, к которому будет обращаться транзакция, например "books". 
    Может быть массивом названий магазинов, если мы собираемся обращаться к нескольким магазинам.
  type – тип транзакции, один из:
    readonly – может только читать, по умолчанию.
    readwrite — может только считывать и записывать данные, но не создавать/удалять/изменять хранилища объектов.

.oncomplete = function() {} - определить момент успешного завершения
.abort() - вручную прервать транзакцию (отменяет все изменения, внесённые запросами, и запускает событие transaction.onabort)
.objectStore(name) - получаем объект хранилища
  key предоставляется только в том случае, если в хранилище объектов нет keyPath или autoIncrement опции.
  .put(value , [key]) - если уже есть значение с таким же ключом, оно будет заменено.
  .add(value , [key]) - если уже есть значение с таким же ключом, то запрос не выполняется и генерируется ошибка "ConstraintError"

*/

let transaction = db.transaction("books", "readwrite"); // Создайте транзакцию 
let books = transaction.objectStore("books"); // Получаем объект хранилища

let book = {
  id: 'js',
  price: 10,
  created: new Date()
};

let request = books.add(book); // Выполните запрос к объектному хранилищу

request.onsuccess = function() { // Обработайте запрос на успех
  console.log("Book added to the store", request.result);
};

request.onerror = function() {  // Обработайте запрос на ошибку
  console.log("Error", request.error);
};




///////////////////////////////////////////////////////////////////////////////////////////////////////////



/*  Обработка ошибок и управление транзакциями   */

/*  Обработка ошибок: 
Неудачный запрос автоматически прерывает транзакцию, отменяя все ее изменения.
Важно обрабатывать ошибки, возникающие при выполнении операций с базой данных. 
*/

transaction.onerror = function(event) {
  // Обработка ошибки транзакции
};


/*  Управление транзакциями: 
Транзакции обеспечивают целостность данных и позволяют выполнять несколько операций как единое целое. 
*/

let transaction = db.transaction(["myObjectStore"], "readwrite");



let transaction = db.transaction("books", "readwrite");
let book1 = { id: 'js', price: 10 };
let request = transaction.objectStore("books").add(book1);
//  добавляется новая книга с тем же ключом (id), что и существующая
// метод store.add генерирует "ConstraintError"

// Мы обрабатываем его, не отменяя транзакцию:
request.onerror = function(event) {
  // ConstraintError occurs when an object with the same id already exists
  if (request.error.name == "ConstraintError") {
    console.log("Book with such id already exists"); // обработайте ошибку
    event.preventDefault(); // не прерывайте транзакцию
    // используйте другой ключ для книги?
  } else {
    // непредвиденная ошибка, не могу с ней справиться
    // транзакция будет прервана
  }
};

transaction.onabort = function() {
  console.log("Error", transaction.error);
};






/*            Поиск (по ключу / по полю, использующему индекс)
По ключу - значение или диапазон значений 
  «диапазоны значений» — объекты IDBKeyRange, которые определяют допустимый «диапазон ключей».


IDBKeyRange объекты создаются с помощью следующих вызовов:
  IDBKeyRange.lowerBound(lower, [open]) означает: ≥lower (или >lower если open это правда)
  IDBKeyRange.upperBound(upper, [open]) означает: ≤upper (или <upper если open это правда)
  IDBKeyRange.bound(lower, upper, [lowerOpen], [upperOpen]) означает: между lower и upper. Если флаг «открыто» установлен, соответствующий ключ не входит в диапазон.
  IDBKeyRange.only(key) – диапазон, состоящий только из одного key, редко используемый.


Методы поиска: "query" - либо точным ключом, либо диапазоном ключей
  .get(query) – поиск первого значения по ключу или диапазону.
  .getAll([query], [count]) – поиск всех значений, ограничение на count если задано.
  .getKey(query) – поиск первого ключа, который удовлетворяет запросу, обычно это диапазон.
  .getAllKeys([query], [count]) – поиск всех ключей, удовлетворяющих запросу, обычно в диапазоне до count, если задан.
  .count([query]) — получите общее количество ключей, удовлетворяющих запросу, обычно это диапазон.

*/


books.get('js') // get one book
books.getAll(IDBKeyRange.bound('css', 'html'))  // get books with 'css' <= id <= 'html'
books.getAll(IDBKeyRange.upperBound('html', true)) // get books with id < 'html'
books.getAll()  // get all books
books.getAllKeys(IDBKeyRange.lowerBound('js', true))  // get all keys, where id > 'js'



/*
По полю, использующему индекс
  Чтобы выполнять поиск по другим полям объекта, 
  нам нужно создать дополнительную структуру данных под названием «индекс».

objectStore.createIndex(name, keyPath, [options]);

  name – название индекса,
  keyPath — путь к полю объекта, которое должен отслеживать индекс (мы будем искать по этому полю),
  option – необязательный объект со свойствами:
    unique — если это так, то в хранилище может быть только один объект с заданным значением в keyPath. 
      Индекс обеспечит это, выдав ошибку, если мы попытаемся добавить дубликат.
    multiEntry — используется только в том случае, если значение в keyPath является массивом. 
      В этом случае по умолчанию индекс будет рассматривать весь массив как ключ. 
      Но если multiEntry имеет значение true, то индекс будет хранить список объектов хранилища для каждого значения 
      в этом массиве. Таким образом, элементы массива становятся ключами индекса.

*/

openRequest.onupgradeneeded = function() {
  let books = db.createObjectStore('books', {keyPath: 'id'});
  let index = books.createIndex('price_idx', 'price'); // Индекс будет отслеживать price поле
};



//////////////////////////////////////////////////////////////////////////////////////////////////////



/*      Удаление из хранилища

delete(query) – удалить совпадающие значения с помощью запроса.
.clear() - очистите хранилище.
*/

books.delete('js'); // удалите книгу с идентификатором='js'


let request = priceIndex.getKey(5); //  найдите ключ, где цена = 5
request.onsuccess = function() {
  let id = request.result;
  let deleteRequest = books.delete(id);
};

books.clear();  // очистите хранилище.




/*          Запросы и фильтрация данных            */

/*  Запрос данных: 
Для получения данных используется метод get(), который позволяет извлекать данные по ключу. 
*/

let getRequest = objectStore.get(1);

getRequest.onsuccess = function(event) {
  let result = event.target.result;
  // Доступ к извлеченным данным
};


/*  Фильтрация данных с помощью индексов: 
Индексы позволяют выполнять запросы по определенным свойствам. 
*/

let index = objectStore.index("nameIndex");
let getRequest = index.get("John Doe");

getRequest.onsuccess = function(event) {
  let result = event.target.result;
  // Доступ к извлеченным данным по индексу
};






//////////////////////////////////////////////////////////////////////////////////////////////////////////////////



/*      Курсоры
Курсор — это специальный объект, который просматривает хранилище объектов по запросу 
и возвращает по одному ключу/значению за раз, тем самым экономя память.

store.openCursor(query, [direction]);
  query является ключом или диапазоном ключей, таким же, как для getAll.
  direction является необязательным аргументом, в каком порядке использовать:
    "next" — по умолчанию курсор перемещается вверх от записи с наименьшим значением ключа.
    "prev" – обратный порядок: вниз от записи с самым большим ключом.
    "nextunique""prevunique" — то же, что и выше, но пропускаются записи с одинаковым ключом (только для курсоров по индексам, например, при наличии нескольких книг с ценой = 5 будет возвращена только первая).


Основными методами наведения курсора являются:
  advance(count) – перемещайте курсор count вперед, пропуская значения.
  continue([key]) — переместите курсор к следующему значению в диапазоне (или сразу после key при наличии).
  
*/

// как GetAll, но с курсором:
let request = store.openCursor(query, [direction]);

// чтобы получить ключи, а не значения (например, getAllKeys): store.openKeyCursor





let transaction = db.transaction("books");
let books2 = transaction.objectStore("books");

let request = books2.openCursor();

// вызывается для каждой книги, найденной курсором
request.onsuccess = function() {
  let cursor = request.result;
  if (cursor) {
    let key = cursor.key; // ключ книги (поле идентификатора)
    let value = cursor.value; // book object
    console.log(key, value);
    cursor.continue();
  } else {
    console.log("No more books");
  }
};













/*      Обертка для обещания         */

let db = await idb.openDB('store', 1, db => {
  if (db.oldVersion == 0) {
    // perform the initialization
    db.createObjectStore('books', {keyPath: 'id'});
  }
});

let transaction = db.transaction('books', 'readwrite');
let books3 = transaction.objectStore('books');

try {
  await books3.add(book);
  await books3.add(book);

  await transaction.complete;

  console.log('jsbook saved');
} catch(err) {
  console.log('error', err.message);
}