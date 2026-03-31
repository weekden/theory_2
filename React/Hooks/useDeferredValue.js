/* cspell: disable */

/*      useDeferredValue 

позволяет отложить обновление некритичной части пользовательского интерфейса. 
Это полезно, когда вы хотите, чтобы более важные обновления происходили первыми, 
а менее важные обновления могли быть отложены.

const deferredValue = useDeferredValue(value);

useDeferredValue принимает значение и возвращает "отложенное" значение. 
Это значение будет обновляться с некоторой задержкой, позволяя более важным обновлениям происходить быстрее.

*/

export function App() {
  const [inputValue, setInputValue] = useState("");
  const deferredInputValue = useDeferredValue(inputValue);

  return (
    <div>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <p>Immediate Value: {inputValue}</p>
      <p>Deferred Value: {deferredInputValue}</p>
    </div>
  );
}
