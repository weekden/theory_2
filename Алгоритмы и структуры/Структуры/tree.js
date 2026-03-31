/* cspell: disable */


/*      3. Дерево
- это иерархическая структура данных, состоящая из узлов, где каждый узел может иметь несколько дочерних узлов. 
- корень дерева — это верхний узел
- листья — узлы без дочерних узлов.

Бинарное дерево:
  - каждый узел имеет не более двух дочерних узлов, называемых левым и правым.
  Применение: алгоритмы поиска и сортировки.

Бинарное дерево поиска (BST):
  - для каждого узла все значения в левом поддереве меньше, а в правом — больше.
  Применение: Эффективный поиск, вставка и удаление элементов
  
Сбалансированное дерево:
  это подмножество бинарных деревьев, которые поддерживают балансировку, чтобы гарантировать, что высота дерева остается логарифмической по отношению к количеству узлов. 
  Примеры: AVL-деревья, красно-черные деревья.
    AVL-деревья: Поддерживают балансировку, проверяя разницу высот левого и правого поддеревьев для каждого узла. 
.                  Если разница превышает 1, выполняются повороты для восстановления баланса.
.      30     =>     20        =>        20          =>       20          =>      20
.     /             /  \                /  \                 /  \                /  \
.    20           10    30            10    30             10    40            10    30
.   /                                         \                 /  \                /  \
.  10                                         40              30    50            25    40     
.                                               \             /                           \  
.                                                50         25                             50   
.


Красно-черные деревья: Используют цветовую маркировку узлов (красный или черный) и определенные правила для поддержания сбалансированности.
.        10(B)
.       /    \
.     5(R)   15(R)
.    /  \     /  \
.  3(B) 7(B) 12(B) 20(B)

4. Дерево отрезков (Segment Tree):
  Используется для хранения интервалов и выполнения запросов на диапазон.
  Применение: Эффективные операции на диапазонах, такие как сумма, минимум и максимум.

5. Дерево Фенвика (Fenwick Tree):
  Используется для эффективного вычисления префиксных сумм.
  Применение: Быстрые обновления и запросы на диапазон.

6. N-арное дерево:
  Каждый узел может иметь до N дочерних узлов.
  Применение: Используется в файловых системах и базах данных.

*/

// Бинарное дерево поиска (BST)

class TreeNode {
  constructor(value) {
    this.value = value
    this.left = null
    this.right = null
  }
}

class BinarySearchTree {
  constructor() {
    this.root = null
  }

  add(value, rootNode = this.root) {
    if (this.root === null) {
      this.root = new TreeNode(value)
      return this
    }

    if (rootNode.value > value) {
      if (rootNode.left) {
        this.add(value, rootNode.left)
      } else {
        rootNode.left = new TreeNode(value)
        return this
      }
    } 

    if (rootNode.value < value) {
      if (rootNode.right) {
        this.add(value, rootNode.right)
      } else {
        rootNode.right = new TreeNode(value)
        return this
      }
    }

    return this
  }

  contains(value, rootNode = this.root) {
    if (this.root === null) {
      console.log(null)
      return
    }
    if (rootNode.value === value) {
      console.log('contains', value, true)
      return
    } else {
      if (rootNode.value > value) {
        if (rootNode.left) {
          this.contains(value, rootNode.left)
        } else {
          console.log('contains', value, false)
          return
        }
      }

      if (rootNode.value < value) {
        if (rootNode.right) {
          this.contains(value, rootNode.right)
        } else {
          console.log('contains', value, false)
          return
        }
      }
    }
    
  }
}

const tree = new BinarySearchTree()
tree.add(5).add(3).add(8).add(4).add(9).add(7).add(1).contains(9)
