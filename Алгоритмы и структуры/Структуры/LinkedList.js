/* cspell: disable */

/*                                            2. Список
Односвязный список: Каждый элемент (узел) содержит данные и ссылку на следующий узел.

.  O -next-> O -next-> O -next-> null

Двусвязный список: Каждый узел содержит данные, ссылку на следующий узел и ссылку на предыдущий узел.

.       <-prev-     <-prev-    
.  null -------- O -------- O -------- null
.       -next->     -next->    -next->

Реализации списка:
  Очередь (FIFO): (первым пришел — первым вышел).
  Стек (LIFO): (последним пришел — первым вышел).


*/

class Node {
  constructor(value, next = null, prev = null) {
    this.value = value;
    this.next = next;
    this.prev = prev;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
  }

  prepend(value) {
    const node = new Node(value, this.head);

    if (this.head) {
      this.head.prev = node;
    }
    this.head = node;

    if (!this.tail) {
      this.tail = node;
    }
    return this;
  }

  append(value) {
    if (!this.head) {
      return this.prepend(value);
    }

    const node = new Node(value);

    this.tail.next = node;
    node.prev = this.tail;
    this.tail = node;

    return this;
  }
}

const list = new LinkedList();
list.append(0).append(1).prepend(2);
console.log(list);

/*      
Стек ("последний пришел — первый вышел") (LIFO)
- это структура данных, работающая по принципу" (LIFO)
- использует связный список

.                             add(3)
.                           ⇙ 
(1) <-next- (2) <-next- (root: 3)
.                           ⇘
.                             delete()

*/

class StackNode {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class Stack {
  constructor() {
    this.root = null;
    this.size = 0;
  }

  isEmpty() {
    return this.size === 0;
  }

  push(value) {
    const oldNode = this.root;
    this.root = new StackNode(value);
    this.root.next = oldNode;
    this.size++;
    return this;
  }

  pop() {
    if (this.isEmpty()) {
      return;
    }
    this.root = this.root.next;
    this.size--;
    return this;
  }
}

const stack = new Stack();
stack.push(1).push(2).pop().push(3);

/*      4. Очередь
- это структура данных, работающая по принципу "первый пришел — первый вышел" (FIFO). 
- Элементы добавляются в один конец (задний), а удаляются с другого (передний).
- использует связный список

.   +                   +                       +                           -
1 (first)          1 (first)                 1 (first)                  
| ⇖ (last)         | ⤸  (last)               |                           | ⤸ first
.                  2                         2                           2
.                                            | ⤸ (last)                  |
.                                            3                           3 (last)

*/

class QueueNode {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class Queue {
  constructor() {
    this.first = null;
    this.last = null;
  }

  isEmpty() {
    return this.first === null;
  }

  enqueue(value) {
    const oldLast = this.last;
    this.last = new QueueNode(value);
    if (!this.first) {
      this.first = this.last;
    } else {
      oldLast.next = this.last;
    }

    return this;
  }

  dequeue() {
    if (this.isEmpty()) return this;
    this.first = this.first.next;
  }
}

const queue = new Queue();
queue.enqueue(1).enqueue(2).enqueue(3).enqueue(4).dequeue();
console.log(queue);

/*
Queue {
  first: QueueNode {
    value: 2,
    next: QueueNode { value: 3, next: [QueueNode] }
  },
  last: QueueNode { value: 4, next: null }
}
*/