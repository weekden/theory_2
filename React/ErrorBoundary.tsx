/* cspell: disable */

/*       Error Boundary

Error Boundary — это компонент в React, который позволяет обрабатывать ошибки в любом дочернем компоненте, логирует их и показывает fallback UI: 
  - возникающие в процессе рендеринга, 
  - в методах жизненного цикла 
  - в конструкторах дочерних компонентов. 
  
  
Что Error Boundary не делает:
  - Ошибки в обработчиках событий (onClick, onChange)
  - Асинхронный код (setTimeout, promise, async/await)
  - Ошибки в самом Error Boundary
  - Ошибки в серверном рендеринге (SSR)

Зачем нужен?

  1) Предотвращение краха приложения: ловить на дочерних компонентах, и предотвращать краха приложения.
  2) Улучшение пользовательского опыта: предоставлять собственных интерфейс.
  3) Логирование ошибок: поможет в отладке и мониторинге.

Как работает? использует два метода жизненного цикла:

  - static getDerivedStateFromError(error): МГНОВЕННО показывает fallback UI когда произошла ошибка
  - componentDidCatch(error, errorInfo): ПОСЛЕ показа fallback UI выполняет side effects

Где применять?
  - На корневом уровне: позволяет отслеживать любые ошибки, возникающие во всем дереве компонентов
  - Для отдельных компонентов: вокруг определенных компонентов, которые более подвержены ошибкам или которые вы хотите изолировать. (можно использовать несколько границ ошибок)

! Если вы не используете Error Boundary в React, любые необработанные ошибки в дереве компонентов приведут к сбою всего приложения, что приведет к повреждению пользовательского интерфейса или появлению пустого экрана. 

!  Tолько классовые компоненты. Но можно создать HOC для использования в функциональных компонентах.


*/

import React, { type ErrorInfo, type ReactNode } from "react";

type ErrorBoundaryProps = {
  children: ReactNode; // Дочерние компоненты
};

type ErrorBoundaryState = {
  hasError: boolean; // Состояние ошибки
  errorMessage: string; // Сообщение об ошибке
};

class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, errorMessage: "" };
  }

  // Этот метод вызывается, когда возникает ошибка
  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message, // Сохраняем сообщение об ошибке
    };
  }

  // Этот метод вызывается после того, как ошибка была поймана
  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
  }

  // Метод для сброса состояния ошибки
  private handleClick = () => {
    this.setState({ hasError: false, errorMessage: "" });
  };

  public render() {
    if (this.state.hasError) {
      // Если произошла ошибка, отображаем запасной интерфейс
      return (
        <div className="error-container">
          <h2>Что-то пошло не так.</h2>
          <p>{this.state.errorMessage}</p>
          <button onClick={this.handleClick}>Попробовать снова</button>
        </div>
      );
    }

    // Если ошибок нет, отображаем дочерние компоненты
    return this.props.children;
  }
}

export default ErrorBoundary;
