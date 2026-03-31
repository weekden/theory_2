/* cspell: disable */

/*      7. Граф

Граф — это структура данных, которая представляет собой набор объектов (вершин или узлов), 
связанных между собой рёбрами (или связями). 

Основные компоненты графа:
Вершины (узлы): Основные элементы графа, которые могут представлять объекты, такие как города, люди, компьютеры и т. д.
Рёбра (связи): Связи между вершинами === взаимодействия между объектами. 
  Рёбра могут быть направленными или ненаправленными.

  A
 / \
B   C
 \ /
  D - G

  E
  |
  F



Виды графов:
  1. Ненаправленный граф: 
    - Рёбра не имеют направления. 
    - Если существует ребро между вершинами A и B, то можно перейти от A к B и от B к A.
  A -- B
  |    |
  C -- D

  2. Направленный граф (ориентированный граф) : 
    - Рёбра имеют направление. 
    - Если существует ребро от A к B, то можно перейти только от A к B, но не наоборот.

  A → B
  ↑   ↓
  C ← D

  3. Взвешенный граф:
    - Рёбра имеют веса (или стоимости), которые могут представлять расстояния, время, стоимость и т. д. 
    - Взвешенные графы могут быть как направленными, так и ненаправленными.

  A --2-- B
  |       |
  1       3
  |       |
  C --4-- D

  4. Дерево
  5. Ориентированный ациклический граф (DAG)

Представление графов:

  1. Матрица смежности: 
    Двумерный массив, где элемент [i][j] равен 1 (или весу ребра), если существует ребро между вершинами i и j, 
    и 0 в противном случае.

    const matrix = [
        [0,1,1,0,0,0,0],
        [0,0,0,0,1,0,0],
        [0,0,0,1,0,1,0],
        [0,0,0,0,1,0,0],
        [0,0,0,0,0,0,1],
        [0,0,0,0,1,0,0],
        [0,0,0,0,0,0,0],
    ]

  2. Список смежности: 
    Массив, где каждый элемент представляет вершину и содержит список её соседей

    const graph = {
      a: [ 'b', 'c' ],
      b: [ 'f' ],
      c: [ 'd', 'e' ],
      d: [ 'f' ],
      e: [ 'f' ],
      f: [ 'g' ]
    }
    
    const graph = {
      a: { b: 2, c: 1 },
      b: { f: 7 },
      c: { d: 5, e: 2 },
      d: { f: 2 },
      e: { f: 1 },
      f: { g: 1 },
      g: {}
    }

*/

class SocialNetwork {
  constructor() {
      this.adjacencyList = {};
  }

  // Добавление пользователя
  addUser (user) {
      if (!this.adjacencyList[user]) {
          this.adjacencyList[user] = [];
      }
  }

  // Добавление дружбы
  addFriendship(user1, user2) {
      this.adjacencyList[user1].push(user2);
      this.adjacencyList[user2].push(user1); // Дружба двусторонняя
  }

  // Поиск друзей
  getFriends(user) {
      return this.adjacencyList[user] || [];
  }

  // Поиск друзей друзей
  getFriendsOfFriends(user) {
      const friends = this.getFriends(user);
      const friendsOfFriends = new Set();

      friends.forEach(friend => {
          this.getFriends(friend).forEach(friendOfFriend => {
              if (friendOfFriend !== user) {
                  friendsOfFriends.add(friendOfFriend);
              }
          });
      });

      return Array.from(friendsOfFriends);
  }
}

// Пример использования
const network = new SocialNetwork();
network.addUser ('A');
network.addUser ('B');
network.addUser ('C');
network.addUser ('D');
network.addUser ('E');
network.addUser ('F');

network.addFriendship('A', 'B');
network.addFriendship('A', 'C');
network.addFriendship('B', 'D');
network.addFriendship('C', 'D');
network.addFriendship('E', 'F');

console.log("Друзья A:", network.getFriends('A')); // ['B', 'C']
console.log("Друзья друзей A:", network.getFriendsOfFriends('A')); // ['D']
console.log('🚀  network:', network)