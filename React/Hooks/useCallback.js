/* cspell: disable */

/*    useCallback
- Позволяет мемоизировать функции, чтобы избежать их пересоздания при каждом рендере. 
- Это полезно, когда вы передаете функции в дочерние компоненты, чтобы предотвратить их повторный рендер.

  const memoizedCallback = useCallback(() => {
    // Функция
  }, [dependencies]); // Массив зависимостей
  
Используйте useCallback, когда вам нужно передать функции в дочерние компоненты, 
и вы хотите избежать их пересоздания при каждом рендере.

Если родительский компонент изменяет свое состояние (например, с помощью useState), 
это может привести к повторному рендеру всех его дочерних компонентов. 
Например, если в компоненте App изменяется состояние, то Button будет перерисован.

handleClick — это функция, которая кэшируется с помощью useCallback
Это позволяет избежать ненужных повторных рендеров компонента Button, если handleClick передается в качестве пропса.


Здесь текст "Click Me" передается в компонент Button как children. 
React автоматически обрабатывает это и делает children доступным внутри компонента.

*/

// В этом компоненте Button вы деструктурируете пропсы
function Button({ onClick, children }) {
  console.log("Rendering button:", children); // Здесь children будет текст "Click Me"
  return <button onClick={onClick}>{children}</button>;
}

function App() {
  const handleClick = useCallback(() => {
    console.log("Button clicked!");
  }, []); // Функция не зависит от состояния

  return (
    <div>
      <Button onClick={handleClick}>Click Me</Button>
    </div>
  );
}

export default App;
