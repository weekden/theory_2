/* cspell: disable */

// В JavaScript нет встроенных абстрактных классов, но можно эмулировать:

class Shape {
  constructor(color) {
    if (new.target === Shape) {
      throw new Error("Cannot instantiate abstract class Shape");
    }
    this.color = color;
  }
  
  // Абстрактный метод - должен быть переопределен
  calculateArea() {
    throw new Error("Abstract method calculateArea must be implemented");
  }
}

class Circle extends Shape {
  constructor(color, radius) {
    super(color);
    this.radius = radius;
  }
  
  calculateArea() {
    return Math.PI * this.radius ** 2;
  }
}

// Тестируем:
const circle = new Circle("red", 5);
console.log(circle.calculateArea()); // 78.54 ✅

// const shape = new Shape("blue"); 
// Error: Cannot instantiate abstract class Shape ❌