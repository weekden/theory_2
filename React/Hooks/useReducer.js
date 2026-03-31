/* cspell: disable */

/*    useReducer
- Альтернатива useState, которая позволяет управлять сложным состоянием с помощью редюсера, аналогично Redux.
-  Использовать, когда логика обновления состояния требует нескольких действий 
  или когда состояние зависит от предыдущего состояния.

const [state, dispatch] = useReducer(reducer, initialState);

  - state: текущее значение состояния.
  - dispatch(action): функция, которая отправляет действия для обновления состояния.
      - Когда вы вызываете dispatch, React автоматически вызывает редюсер с текущим состоянием и переданным действием. 
      - обычно содержит как минимум тип действия (type)
  - reducer(state, action): функция, которая определяет, как состояние изменяется в ответ на действия.
  - initialState: начальное значение состояния.

*/

const initialState = { count: 0 };

function reducer(state, action) {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    case "decrement":
      return { count: state.count - 1 };
    default:
      throw new Error();
  }
}

function Counter() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div>
      <h1>Счетчик: {state.count}</h1>
      <button onClick={() => dispatch({ type: "increment" })}>Увеличить</button>
      <button onClick={() => dispatch({ type: "decrement" })}>Уменьшить</button>
    </div>
  );
}
