/* cspell: disable */

if (typeof Object.create !== 'function') {
  Object.create = function(proto, propertiesObject) {
    // Проверка, является ли proto объектом или null
    if (typeof proto !== 'object' && proto !== null) {
        throw new TypeError('Argument must be an object or null');
    }

    // Создаем временный конструктор
    function F() {}
    F.prototype = proto;

    // Создаем новый объект
    const obj = new F();

    // Если передан объект свойств, добавляем их к новому объекту
    if (propertiesObject !== undefined) {
        Object.defineProperties(obj, propertiesObject);
    }

    return obj;
  };
}
