/* cspell: disable */

/*    useRef 

Позволяет вам создать реф, который может хранить любое значение, включая узлы DOM. 
Это полезно, когда вам нужно получить доступ к элементу DOM напрямую или сохранить значение, 
которое не вызывает повторный рендер компонента при изменении.

const myRef = useRef(initialValue);

  - myRef: объект, который содержит свойство current, где хранится значение.
  - initialValue: начальное значение, которое будет храниться в `current`.

<input ref={inputRef} /> устанавливает initialValue


! Не пишите и не читайте ref.current во время рендеринга.
  Вместо этого используйте обработчики событий или эффекты.

*/

function FocusInput() {
  const inputRef = useRef(null);

  const handleFocus = () => {
    if (inputRef.current) {
      inputRef.current.focus(); // Устанавливаем фокус на элемент
    }
  };

  return (
    <div>
      <input ref={inputRef} type="text" />
      <button onClick={handleFocus}>Focus Input</button>
    </div>
  );
}

//

function MyComponent() {
  // 🚩 Не записывайте ссылку во время рендеринга
  myRef.current = 123;

  // 🚩 Не читайте ссылку во время рендеринга
  return <h1>{myOtherRef.current}</h1>;
}

function MyComponent() {
  useEffect(() => {
    // ✅ Вы можете читать или записывать ссылки в effects
    myRef.current = 123;
  });

  function handleClick() {
    // ✅ Вы можете читать или записывать ссылки в обработчиках событий
    doSomething(myOtherRef.current);
  }
}

//

const firstRender = useRef(false);

useEffect(() => {
  if (!firstRender.current) {
    const data = getLocalStorage();

    setState((prevState) => ({
      ...prevState,
      ...data,
    }));

    loadPokemon();

    firstRender.current = true;
  }
}, [getLocalStorage, loadPokemon]);
