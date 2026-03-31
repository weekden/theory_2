/*    Инструменты для тестирования в React

1) Jest:  это фреймворк для тестирования JavaScript, который часто используется с React.
2) React Testing Library:  это библиотека для тестирования компонентов React.
3) Enzyme: это библиотека для тестирования React-компонентов (Enzyme не поддерживает React 17 и выше)
4) Cypress: это инструмент для энд-ту-энд тестирования, который позволяет тестировать ваше приложение в реальных условиях

*/

//   React Testing Library

import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import MyComponent from "./MyComponent";

test("renders button and responds to click", () => {
  render(<MyComponent />);
  const button = screen.getByRole("button", { name: /click me/i });
  fireEvent.click(button);
  expect(screen.getByText(/you clicked/i)).toBeInTheDocument();
});
