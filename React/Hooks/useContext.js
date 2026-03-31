/* cspell: disable */

/*    useContext
- передает данные через дерево компонентов без необходимости передавать пропсы на каждом уровне.
-  полезно для глобальных данных, таких как текущая аутентификация пользователя, тема приложения или настройки локализации.

1) Создание контекста:
  Сначала вы создаете контекст с помощью React.createContext(). 
  Это создает объект контекста, который содержит два компонента: Provider и Consumer.

2) Provider: 
  Компонент Provider используется для обертывания части вашего приложения, 
  где вы хотите предоставить данные контекста. 
  Он принимает value как пропс, который будет доступен всем дочерним компонентам.

3) Consumer: 
  Компонент Consumer позволяет вам получать данные контекста. 
  Однако с введением useContext использование Consumer стало менее распространенным.
  Вместо использования Consumer, вы можете использовать хук useContext, чтобы получить значение контекста в функциональных компонентах.

*/

// Создаем контекст
const MyContext = createContext();

// Создайте компонент Provider
function MyProvider({ children }) {
  const value = {
    name: "Alex",
    age: 21,
  };

  return <MyContext.Provider value={value}>{children}</MyContext.Provider>;
}

// Использование useContext в дочерних компонентах: (лучшие использовать его)
function MyComponent() {
  const contextValue = useContext(MyContext);
  return (
    <div>
      <p>Name: {contextValue.name}</p>
      <p>Age: {contextValue.age}</p>
    </div>
  );
}

// Использование Consumer в дочерних компонентах:
function MyComponentConsumer() {
  return (
    <MyContext.Consumer>
      {(context) => (
        <div>
          <p>Name: {context.name}</p>
          <p>Age: {context.age}</p>
        </div>
      )}
    </MyContext.Consumer>
  );
}

// Оборачивайте ваше приложение в Provider:
function App() {
  return (
    <MyProvider>
      <MyComponent />
      <MyComponentConsumer />
    </MyProvider>
  );
}
