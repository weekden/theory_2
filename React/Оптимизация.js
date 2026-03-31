/* cspell: disable */

import React, { useState, useMemo, useCallback, Suspense, lazy } from "react";

/*      Оптимизация производительности:

Что вызывает ререндеры в React компонентах?
  - Изменение state через setState или useState
  - Изменение props от родительского компонента
  - Изменение context значения
  - Перерендер родителя (все дети перерендериваются по умолчанию)

Основные методы оптимизации производительности:

1) Мемоизация компонентов. 
2) Использование useMemo и useCallback
3) Оптимизация рендеринга списков.
4) Избегайте ненужных рендеров: 
  - Используйте shouldComponentUpdate в классовых компонентах или React.PureComponent, чтобы предотвратить ненужные рендеры.
  - В функциональных компонентах используйте React.memo и хуки useMemo и useCallback.

5) Ленивая загрузка компонентов:
  Используйте React.lazy и <Suspense fallback={Loading}> для ленивой загрузки компонентов. 
  Suspense: Обработка асинхронных операций во время рендера

6) Оптимизация изображений:
  Используйте оптимизированные изображения и форматы, такие как WebP, чтобы уменьшить размер загружаемых файлов.
  Используйте srcSet для адаптивной загрузки изображений в зависимости от устройства.
*/

/* Мемоизация компонентов:  

Используйте React.memo для мемоизации функциональных компонентов. 
Когда использовать:
  - Компонент часто ререндерится с одинаковыми props
  - Рендер компонента дорогой
  - Props не меняются часто
*/

const MyComponent = React.memo(({ value }) => {
  console.log("Рендеринг MyComponent");
  return <div>{value}</div>;
});

/* useMemo и useCallback

useMemo позволяет мемоизировать вычисленные значения, 
useCallback — мемоизировать функции.

*/

function ExpensiveComputation({ number }) {
  const computeExpensiveValue = (num) => {
    console.log("Выполняю тяжелые вычисления...");
    return num * 2;
  };

  const memoizedValue = useMemo(() => computeExpensiveValue(number), [number]);

  return <h1>Результат: {memoizedValue}</h1>;
}

function Counter() {
  const [count, setCount] = useState(0);

  const increment = useCallback(() => {
    setCount((prevCount) => prevCount + 1);
  }, []);

  return (
    <div>
      <h1>Счетчик: {count}</h1>
      <button onClick={increment}>Увеличить</button>
    </div>
  );
}

/* Оптимизация рендеринга списков: 

При рендеринге списков используйте уникальные ключи для каждого элемента.
*/

const items = ["apple", "banana", "orange"];

function ItemList() {
  return (
    <ul>
      {items.map((item, index) => (
        <li key={index}>{item}</li> // Лучше использовать уникальные идентификаторы
      ))}
    </ul>
  );
}

/* Ленивая загрузка */

const LazyComponent = lazy(() => import("./LazyComponent"));

function App() {
  return (
    <Suspense fallback={<div>Загрузка...</div>}>
      <LazyComponent />
    </Suspense>
  );
}

/*      Как оптимизировать контекст (Context) для избежания лишних ререндеров?

ПРОБЛЕМА: Любое изменение контекста ререндерит всех потребителей
РЕШЕНИЕ: Разделение контекстов
ИЛИ: useMemo для значения

*/

/* */

/* */
/* */
