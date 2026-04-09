// const unique = (arr) => {
//   const set = new Set(arr);
//   return [...set];
// };

// console.log(unique([1, 2, 2, 4, 6, 7, 7, 8]));

// const isPalindrome = (str) => {
//   const replacedStr = str.toLowerCase().replaceAll(" ", "");
//   const revertedStr = replacedStr.split("").reverse().join("");
//   return revertedStr === replacedStr;
// };

// console.log(isPalindrome("A man a plan a canal Panama"));
// console.log(isPalindrome("Hello"));

// const highlightElements = () => {
//   const elem = document.querySelector(".highlight");
//   elem.textContent = "Выделенно";
// };

// // const dalay = (d) => {
// //   return new Promise((res, rej) => {
// //     setTimeout(() => res(), d);
// //   });
// // };

// // dalay(3000).then(() => {
// //   console.log("Прошла 1 секунда");
// // });

// const sumAsync = (arr) => {
//   return new Promise((res) =>
//     setTimeout(() => {
//       return res(arr.reduce((acc, item) => acc + item));
//     }, 1000),
//   );
// };

// sumAsync([1, 2, 3]).then((result) => {
//   console.log(result); // 6 через 1 секунду
// });

// const fetchAll = (ids) => {
//   return Promise.all(ids.map((id) => fetchData(id)));
// };

// const getUserData = (id) => {
//   return new Promise((res, rej) => {
//     if (typeof id === "number") {
//       res(`user id ${id}`);
//     } else {
//       rej(`Ошибка получения данных`);
//     }
//   });
// };

// const fetchAllSafe = (ids) => {
//   return Promise.allSettled(ids.map((id) => fetchData(id)));
// };

// const waitOrFail = (ms, shouldFail) => {
//   return new Promise((res, rej) => {
//     if (!shouldFail) {
//       setTimeout(() => {
//         res("done");
//       }, ms);
//     }
//     setTimeout(() => {
//       rej("Timeout");
//     }, ms);
//   });
// };

// const runSteps = (arr) => {
//   return Promise.all(arr.map((n) => fetchStep(n)));
// };

// async function safeGetData(id) {
//   try {
//     const result = await getData(id);
//     return result;
//   } catch {
//     return "Error";
//   }
// }

// const delayedValue = (value, ms) => {
//   return new Promise((res) => setTimeout(() => res(value), ms));
// };

// const firstResolved = (a, b) => {
//   return Promise.race([a, b].then((result) => console.log(result)));
// };

// const randomPromise = () => {
//   return new Promise((res, rej) => {
//     const num = Math.random();
//     return num > 0.5 ? res("Успех") : rej("ошибка");
//   });
// };

// const isAnagram = (str1, str2) => {
//   if (str1.length !== str2.length) return false;
//   const map = new Map();
//   for (let char of str1) {
//     if (map.has(char)) {
//       map.set(char, map.get(char) + 1);
//     } else {
//       map.set(char, 1);
//     }
//   }

//   for (let char of str2) {
//     if (!map.has(char)) return false;
//     map.set(char, map.get(char) - 1);
//   }
//   for (let count of map.values()) {
//     if (count !== 0) return false;
//   }
//   return true;
// };

// console.log("is anog" + isAnagram("Hello", "eHlol"));

// const deepClone = (obj) => {
//   return structuredClone(obj);
// };

// const uniqueBy = (arr, key) => {
//   const map = new Map();
//   for (let i = 0; i < arr.length; i++) {
//     const keyVal = arr[i][key];
//     if (!map.has(keyVal)) {
//       map.set(keyVal, arr[i]);
//     }
//   }
//   return [...map.values()];
// };

const slowFn = (x) => {
  /* долго считает */ return x * 2;
};
const fastFn = memoize(slowFn);

function memoize(fn) {
  const cache = new Map();
  return function (a) {
    if (cache.has(a)) return cache.get(a);
    cache.set(a, fn(a));
    return fn(a);
  };
}

console.log(fastFn(5)); // долго
console.log(fastFn(5));
// fastFn(5); // быстро, из кеша

const arrayToObject = (arr, key) => {
  const map = new Map();
  arr.forEach((item) => map.set(item[key], item));
  return Object.fromEntries(map);
};

console.log(
  arrayToObject(
    [
      { id: 1, name: "Alice" },
      { id: 2, name: "Bob" },
    ],
    "id",
  ),
);

const createCounter = () => {
  let count = 0;
  return function () {
    return ++count;
  };
};

const counter = createCounter();
console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3

function limitCalls(fn, num) {
  let count = 0;

  return function () {
    if (count >= num) return "Лимит исчерпан";
    count++;
    console.log(count);
    return fn();
  };
}

const limited = limitCalls(() => "ok", 2);
console.log(limited()); // "ok"
console.log(limited()); // "ok"
console.log(limited()); // "Лимит исчерпан"

function greet() {
  return `Hello, ${this.name}!`;
}
const user = { name: "Alice" };
const boundGreet = bindTo(greet, user);
console.log(boundGreet()); // "Hello, Alice!"

function bindTo(fn, obj) {
  return fn.bind(obj);
}

const invertObject = (obj) => {
  const result = {};
  Object.entries(obj).map((item) => (result[item[1]] = item[0]));
  return result;
};

console.log(invertObject({ a: 1, b: 2, c: 3 })); // {1: 'a', 2: 'b', 3: 'c'})

const sumUnique = (arr) => {
  const map = new Map();
  let result = 0;
  arr.forEach((item) => {
    if (!map.has(item)) {
      map.set(item, 1);
    } else {
      map.delete(item);
    }
  });

  for (let key of map.keys()) {
    result += key;
  }
  return result;
};
console.log(sumUnique([1, 2, 2, 3, 4, 4, 5])); // 1 + 3 + 5 = 9)
