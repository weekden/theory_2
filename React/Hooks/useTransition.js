/* cspell: disable */

/*      useTransition 

позволяет пометить переход между состояниями как неблокирующий. 
Это означает, что вы можете инициировать обновление состояния, 
которое может занять некоторое время, не блокируя пользовательский интерфейс.
Другие обновления могут происходить параллельно, что улучшает отзывчивость приложения.

const [isPending, startTransition] = useTransition();

  startTransition — это функция, которую вы вызываете для обертывания обновления состояния, которое может занять время.
  isPending — это булевое значение, которое указывает, находится ли переход в процессе выполнения.



*/

function App() {
  const [inputValue, setInputValue] = useState("");
  const [list, setList] = useState([]);
  const [isPending, startTransition] = useTransition();

  const handleChange = (event) => {
    const value = event.target.value;
    setInputValue(value);
    startTransition(() => {
      // Имитация долгого обновления
      const newList = Array.from({ length: 10000 }, (_, i) => `${value} ${i}`);
      setList(newList);
    });
  };

  return (
    <div>
      <input type="text" value={inputValue} onChange={handleChange} />
      {isPending && <p>Loading...</p>}
      <ul>
        {list.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
