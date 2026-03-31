/* cspell: disable */

// Вы используете Redux Toolkit для создания хранилища и написания сокращений / действий в сжатой форме:
// Создайте файл store.js и настройте хранилище с помощью Redux Toolkit:
// store.js
import { configureStore, createSlice } from "@reduxjs/toolkit";
// Создание среза (slice)
const counterSlice = createSlice({
  name: "counter",
  initialState: { value: 0 },
  reducers: {
    increment: (state) => {
      state.value += 1;
    },
    decrement: (state) => {
      state.value -= 1;
    },
  },
});
// Экспортируем действия
export const { increment, decrement } = counterSlice.actions;
// Создание хранилища
export const store = configureStore({
  reducer: {
    counter: counterSlice.reducer,
  },
});

//
//
//
//
//
//
// Вы используете React-Redux для предоставления хранилища вашему приложению React
// и доступа к состоянию или действиям отправки внутри компонентов:

// Теперь подключите Redux к вашему приложению, используя Provider из react-redux:
// index.js
import React from "react";
import ReactDOM from "react-dom";
import { Provider } from "react-redux";
import { store } from "./store";
import { App } from "./App";

ReactDOM.render(
  <Provider store={store}>
    <App />
  </Provider>,
  document.getElementById("root")
);
//
//
//
//
//
//
//
//Теперь вы можете использовать состояние и действия Redux в ваших компонентах
// с помощью хуков useSelector и useDispatch:
// App.js
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { increment, decrement } from "./store";

export const App = () => {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();
  return (
    <div>
      <h1>Счетчик: {count}</h1>
      <button onClick={() => dispatch(increment())}>Увеличить</button>
      <button onClick={() => dispatch(decrement())}>Уменьшить</button>
    </div>
  );
};
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
