/* cspell: disable */
// Поиск кратчайшего пути в графе

/*
1. создаем объект кротчайших путей, массив проверенных путей, и объект соседних вершин
2. Создаем массив ключей и проходимся по ключам (без стартового)
3. В объект кротчайших путей помещаем ключи
4. Те что ведут от стартового записываем стоимоть, остальные пока не известны === 10000000
5. Из значений находим самый короткий
6. Запускаем цикл: 
  - пока есть корокий, добавляем соседей в объет соседей, 
  - проходимcя по ключам соседей, и прибавляем новую стоимость путей к старой, если она < 10000000
  - добавляем в массив проверенных ключ (надо для fn нахождения меньшего)
  - и присваиваем новый короткий для новой итерации цикла
7. Возвращаем объект посчитанных кратчайшего путей от старта до других ключей
*/

const graph = {
  a: { b: 2, c: 1 },
  b: { f: 7 },
  c: { d: 5, e: 2 },
  d: { f: 2 },
  e: { f: 1 },
  f: { g: 1 },
  g: {}
}

function shortPath(graph, start, end) {
  const costs = {} // кротчайшие пути
  const processed = [] // проверенные узлы
  let neighbors = {} // соседние вершины рассматриваемого узла 
  
  Object.keys(graph).forEach(node => {
    if (node !== start) {
      let value = graph[start][node] // 2 // 1 // undefined ...
      costs[node] = value || 100000000 // costs: { b: 2, c: 1, d: 100000000, e: 100000000, f: 100000000, g: 100000000 }
    }
  })

  let node = findNodeLowestCost(costs, processed)
  console.log("🚀 ~ shortPath ~ node:", node) // с

  while (node) {
    const cost = costs[node] // 1
    neighbors = graph[node] // { d: 5, e: 2 }
    Object.keys(neighbors).forEach(neighbor => {
      let newCost = cost + neighbors[neighbor] // 6, 3
      if (newCost < costs[neighbor]) { // 6 < 100000000
        costs[neighbor] = newCost // 10000000 = 6
      }
    })
    processed.push(node) // [ 'c' ] // [ 'c', 'b' ] // [ 'c', 'b', 'e' ] ...
    node = findNodeLowestCost(costs, processed) // 1 = 3
  }

  return costs // { b: 2, c: 1, d: 6, e: 3, f: 4, g: 5 }
}


function findNodeLowestCost(costs, processed) {
  let lowestCost = 100000000
  let lowestNode;
  Object.keys(costs).forEach(node => { // Object.keys(costs): [b,c,d,e.f]
    let cost = costs[node] // 2 // 1 // 100000000 ...
    if (cost < lowestCost && !processed.includes(node)) { // [ 'c' ] // [ 'c', 'b' ] // [ 'c', 'b', 'e' ] ...
      lowestCost = cost // 100000000 = 2
      lowestNode = node // null = 2 // 2 = 1
    }
  })
  return lowestNode // 1
}

console.log(shortPath(graph, 'a', 'g'));