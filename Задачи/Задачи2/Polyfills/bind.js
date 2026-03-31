/* cspell: disable */

if (!Function.prototype.bind) {
  Function.prototype.bind = function(context) {
    const fn = this;  // Сохраняем оригинальную функцию
    
    const args = Array.prototype.slice.call(arguments, 1); // чтобы получить все аргументы, переданные в bind, кроме первого (который является контекстом).

    // Возвращаем новую функцию, которая будет вызвана позже.
    return function () {
      // объединяет аргументы, переданные в bind, с аргументами, которые будут переданы при вызове новой функции.
      const boundArgs = args.concat(Array.prototype.slice.call(arguments));
      
      return fn.apply(context, boundArgs); // вызваем оригинальную функцию с установленным контекстом и объединенными аргументами.
    };
  };
}