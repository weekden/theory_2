/* cspell: disable */

/*      Деструктуризаци


 */

//      Объекта

const person = {
  name: "Alice",
  age: 30,
  city: "New York",
};

// Деструктурирующее присваивание
const { name: namePerson, age } = person;

console.log(namePerson); // 'Alice'
console.log(age); // 30

//      Массива

const colors = ["1", "2", "3"];

// Деструктурирующее присваивание
const [one, , tree] = colors;

console.log(one); // '1'
console.log(tree); // '3'

/*      в аргументах функции       */

const user = {
  name: "Bob",
  age: 25,
};

function greet({ name, age }) {
  console.log(`Hello, my name is ${name} and I am ${age} years old.`);
}

greet(user); // 'Hello, my name is Bob and I am 25 years old.'

///////////

function sum([a, b]) {
  return a + b;
}

const numbers = [5, 10];

console.log(sum(numbers)); // 15

// Значения по умолчанию

const settings = {
  volume: 10,
};

const { volume, brightness = 50 } = settings;

console.log(volume); // 10
console.log(brightness); // 50 (значение по умолчанию)

// углубленное

const user1 = {
  id: 1,
  name: "Alice",
  address: {
    street: "123 Main St",
    city: "New York",
    zip: "10001",
  },
  hobbies: ["reading", "traveling", "swimming"],
};

const {
  name: namePerson2,
  address: { city, zip },
  hobbies: [firstHobby, secondHobby],
} = user1;

console.log(namePerson2); // 'Alice'
console.log(city); // 'New York'
console.log(zip); // '10001'
console.log(firstHobby); // 'reading'
console.log(secondHobby); // 'traveling'

/////////

function displayUser({ name, address: { city }, hobbies: [firstHobby] }) {
  console.log(`Name: ${name}`);
  console.log(`City: ${city}`);
  console.log(`First Hobby: ${firstHobby}`);
}

displayUser(user1);

////////////////

const user2 = {
  name: "Alice",
  address: {
    city: "New York",
  },
}; 

const user3 = {
  name: "Bob",
  // address отсутствует
};

// Деструктурируем user2
const {
  name: name1,
  address: { city: city1 = "Unknown" } = {}, // Если address отсутствует, используем пустой объект
} = user2;

console.log(name1); // 'Alice'
console.log(city1); // 'New York'

// Деструктурируем user3
const {
  name: name2,
  address: { city: city2 = "Unknown" } = {}, // Если address отсутствует, используем пустой объект
} = user3;

console.log(name2); // 'Bob'
console.log(city2); // 'Unknown' (так как address отсутствует)
