/* cspell: disable */

add(5)(9)(-4)(1)

function add(x) {
  return function(y) {
    if (y !== undefined) {
      return add(x + y); // Возвращаем новую функцию с накопленной суммой
    }
    
    return x; // Если аргумент не передан, возвращаем накопленную сумму
  }
}

