/* cspell: disable */

/*    useSyncExternalStore    (введен в React 18)

позволяет компонентам подписываться на внешние источники данных 
(например, сторонние библиотеки управления состоянием или глобальные хранилища) 
и получать обновления состояния. 

Этот хук предназначен для обеспечения согласованности и синхронности при работе с внешними хранилищами.

const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot?);

  subscribe: Функция, которая регистрирует подписчика на изменения в внешнем хранилище. Она должна возвращать функцию для отмены подписки.
  getSnapshot: Функция, которая возвращает текущее состояние из внешнего хранилища. Это значение будет использоваться для обновления компонента.
  getServerSnapshot (опционально): Функция, которая возвращает начальное состояние для серверного рендеринга. Это значение будет использоваться при первом рендере на сервере.

  snapshot: Текущее состояние, полученное из внешнего хранилища. Компонент будет перерисован, когда это значение изменится.


1) Компонент вызывает useSyncExternalStore, передавая функции subscribe и getSnapshot.
2) React регистрирует подписку на изменения в внешнем хранилище.
3) Когда состояние в хранилище изменяется, React вызывает getSnapshot, 
  чтобы получить новое состояние и обновить компонент. 
  

 */

// Пример внешнего хранилища
/*Мы создаем простое хранилище 
с состоянием count, 
функцией subscribe для регистрации слушателей и 
функцией setState для обновления состояния. */
const store = {
  state: { count: 0 },
  listeners: new Set(),
  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  },
  setState(newState) {
    this.state = { ...this.state, ...newState };
    this.listeners.forEach((listener) => listener());
  },
  getSnapshot() {
    return this.state;
  },
};

// используем useSyncExternalStore, чтобы подписаться на изменения в хранилище и получить текущее состояние.
// При нажатии на кнопку мы вызываем setState, чтобы увеличить счетчик.
// то вызывает обновление всех подписчиков, и компонент Counter перерисовывается с новым значением.
function Counter() {
  const snapshot = useSyncExternalStore(store.subscribe, store.getSnapshot);

  return (
    <div>
      <h1>Счетчик: {snapshot.count}</h1>

      <button onClick={() => store.setState({ count: snapshot.count + 1 })}>
        Увеличить
      </button>
    </div>
  );
}

export default Counter;
