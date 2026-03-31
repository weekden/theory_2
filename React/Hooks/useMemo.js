/* cspell: disable */

/*    useMemo

Позволяет мемоизировать (кэшировать) вычисленные значения, 
чтобы избежать повторных вычислений при каждом рендере.

Если a или b не изменяются, 
computeExpensiveValue не будет вызываться повторно, что улучшает производительность.

const memoizedValue = useMemo(() => {
  return computeExpensiveValue(a, b);
}, [a, b]); // Массив зависимостей


ExpensiveComponent: Этот компонент принимает a и b как пропсы. 
Он использует useMemo, чтобы кэшировать результат вычисления computeExpensiveValue(a, b).

Массив зависимостей [a, b]: Если вы нажмете кнопку "Increment A", a изменится, 
и React пересчитает memoizedValue, вызвав computeExpensiveValue снова. 



*/

// Функция тяжелых вычислений
const computeExpensiveValue = (a, b) => {
  return a + b;
};

// Мемоизация
function ExpensiveComponent({ a, b }) {
  const memoizedValue = useMemo(() => computeExpensiveValue(a, b), [a, b]);

  return <div>Computed Value: {memoizedValue}</div>;
}

function App() {
  const [count, setCount] = useState(0);
  const [a, setA] = useState(1);
  const [b, setB] = useState(2);

  return (
    <div>
      <ExpensiveComponent a={a} b={b} />
      <button onClick={() => setCount(count + 1)}>
        Increment Count: {count}
      </button>
      <button onClick={() => setA(a + 1)}>Increment A: {a}</button>
      <button onClick={() => setB(b + 1)}>Increment B: {b}</button>
    </div>
  );
}

export default App;
