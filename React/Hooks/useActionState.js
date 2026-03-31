/* cspell: disable */

/*      useActionState

используется для управления состоянием формы в React. 
Он позволяет вам обрабатывать действия, такие как отправка формы, 
и обновлять состояние на основе результатов этого действия. 


Этот хук может быть полезен для управления состоянием загрузки, ошибок и успешных ответов от сервера.

const [state, formAction, isPending] = useActionState(fn, initialState, permalink?);

  fn: Функция, которая выполняет действие (например, отправка данных формы на сервер).
  initialState: Начальное состояние, которое будет использоваться для управления состоянием формы.
  permalink (опционально): Может использоваться для управления состоянием в зависимости от URL.

  state: Текущее состояние, которое обновляется на основе результатов действия.
  formAction: Функция, которую вы вызываете для выполнения действия (например, отправки формы).
  isPending: Булевое значение, указывающее, находится ли действие в процессе выполнения (например, отправка данных).

  */

function MyForm() {
  const initialState = { name: "", email: "" };

  const [state, formAction, isPending] = useActionState(async (formData) => {
    // Имитация отправки данных на сервер
    const response = await fetch("/api/submit", {
      method: "POST",
      body: JSON.stringify(formData),
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error("Ошибка при отправке данных");
    }

    return await response.json(); // Возвращаем ответ от сервера
  }, initialState);

  const handleSubmit = (event) => {
    event.preventDefault();
    formAction(state); // Вызываем действие с текущим состоянием формы
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={state.name}
        onChange={(e) => setState({ ...state, name: e.target.value })}
        placeholder="Имя"
      />
      <input
        type="email"
        value={state.email}
        onChange={(e) => setState({ ...state, email: e.target.value })}
        placeholder="Email"
      />
      <button type="submit" disabled={isPending}>
        {isPending ? "Отправка..." : "Отправить"}
      </button>
      {state.error && <p style={{ color: "red" }}>{state.error}</p>}
    </form>
  );
}

export default MyForm;
