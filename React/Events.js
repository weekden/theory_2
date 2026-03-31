/* cspell: disable */

/*      Обработка событий

- позволяет вам реагировать на действия пользователя, такие как клики, ввод текста и другие взаимодействия.
- использует синтаксис, похожий на HTML

Основные аспекты обработки событий:

  1) Синтаксис: 
      - camelCase для имен событий (вместо onclick вы используете onClick)
      - передаются как атрибуты в JSX.

  2) Обработчики событий: это функции, которые вызываются при возникновении события
    - можно определить как методы класса 
    - можно определить как функции в функциональных компонентах.

  3) Передача параметров:
    - стрелочные функции   ---     onClick={() => handleClick(param)}
    - методы bind          ---     onClick={handleClick.bind(this, param)}

  4) Предотвращение стандартного поведения: event.preventDefault();

  5) Обработка событий в классовых компонентах:

      Нужно привязывать обработчики событий к контексту класса, чтобы они могли использовать this. Это можно сделать в конструкторе или с помощью стрелочных функций.

      this.handleClick = this.handleClick.bind(this); // Привязка в конструкторе

*/

class MyComponent extends React.Component {
  constructor(props) {
    super(props);
    this.handleClick = this.handleClick.bind(this); // Привязка в конструкторе
  }

  handleClick() {
    console.log("Кнопка нажата!");
  }

  render() {
    return <button onClick={this.handleClick}>Нажми меня</button>;
  }
}

///////////////

import React, { useState } from "react";

function ClickCounter() {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount(count + 1);
  };

  return (
    <div>
      <h1>Количество кликов: {count}</h1>
      <button onClick={handleClick}>Нажми меня</button>
    </div>
  );
}

export default ClickCounter;

/* */
/* */
/* */
/* */
