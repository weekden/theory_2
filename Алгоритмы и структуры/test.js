const array = [4, 3, 2, 9, 0, 6, 1, 7, 5, 8];
const arraySorted = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];

/*  quick sort () */

function quickSort(arr) {
  if (arr.length <= 1) {
    return arr;
  }

  const middle = Math.floor(arr.length / 2);
  const min = [];
  const max = [];

  for (let i = 0; i < arr.length; i++) {
    if (i === middle) {
      continue;
    }
    if (arr[i] < arr[middle]) {
      min.push(arr[i]);
    } else {
      max.push(arr[i]);
    }
  }

  return [...quickSort(min), arr[middle], ...quickSort(max)];
}

/* Сортировка выбором */

function selectionSort(arr) {
  for (let i = 0; i < arr.length; i++) {
    let minIndex = i;

    for (let j = i + 1; j < arr.length; j++) {
      if (arr[j] < arr[minIndex]) {
        minIndex = j;
      }
    }

    [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
  }

  return arr;
}

const sortArr = selectionSort(array);
console.log("🚀 ~ sortArr:", sortArr);

/*    Сортировка пузырьком    */

function bubbleSort(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j]] = [arr[j + 1]];
      }
    }
  }
  return arr;
}

const bubbleArr = bubbleSort(array);
console.log("🚀 ~ bubbleSort:", bubbleArr);

/*      quick sort      */

function quickSort(arr) {
  if (arr.length < 1) {
    return arr;
  }

  const middle = Math.floor(arr.length / 2);
  const less = [];
  const greater = [];

  for (let i = 0; i < arr.length; i++) {
    if (i === middle) {
      continue;
    }
    if (arr[i] < arr[middle]) {
      less.push(arr[i]);
    } else {
      greater.push(arr[i]);
    }
  }

  return [...quickSort(less), arr[middle], ...quickSort(greater)];
}

const quick = quickSort(array);
console.log("🚀 ~ quick:", quick);

/* Бинарный поиск рекурсией / деревом */

array.sort((a, b) => a - b);
// [ 0, 1, 2, 3, 4, 5, 6, 7, 8, 9 ]

function binarySearch(value, arr) {
  const middle = Math.floor(arr.length / 2);

  if (value === arr[middle]) return value;
  if (arr.length === 1) return -1;

  if (value < arr[middle]) {
    return binarySearch(value, arr.slice(0, middle));
  } else {
    return binarySearch(value, arr.slice(middle));
  }
}

binarySearch(5, array);

class Node {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

class BinaryTree {
  constructor() {
    this.root = null;
  }

  add(value, current = this.root) {
    if (!this.root) {
      this.root = new Node(value);
      return this;
    }

    if (value < current.value) {
      if (current.left) {
        return this.add(value, current.left);
      } else {
        current.left = new Node(value);
        return this;
      }
    } else {
      if (current.right) {
        return this.add(value, current.right);
      } else {
        current.right = new Node(value);
        return this;
      }
    }
  }

  contains(value, current = this.root) {
    if (!current) return console.log(false);
    if (value === current.value) return console.log(true);

    if (value < current.value) {
      return this.contains(value, current.left);
    } else {
      return this.contains(value, current.right);
    }
  }
}

const binary = new BinaryTree();
array.forEach((item) => binary.add(item));
binary.contains(7);

function cash(fn) {
  const cash = {};
  return function (n) {
    if (cash[n]) {
      console.log("from cash");
      return cash[n];
    } else {
      const result = fn(n);
      cash[n] = result;
      console.log("from function");
      return result;
    }
  };
}

const casher = cash(binarySearch);

casher(6, array);
casher(6, array);
