/* cspell: disable */

/*      useOptimistic

позволяет оптимизированно обновлять пользовательский интерфейс, 
обеспечивая более отзывчивое взаимодействие с пользователем. 

Он используется для реализации оптимистичных обновлений, когда вы предполагаете, 
что действие (например, изменение данных) будет успешным, 
и сразу обновляете состояние интерфейса, не дожидаясь подтверждения от сервера.


const [optimisticState, addOptimistic] = useOptimistic(state, updateFn);

  state: Текущее состояние, которое вы хотите обновить оптимистично.
  updateFn: Функция, которая принимает текущее состояние и возвращает новое состояние. Эта функция будет использоваться для обновления состояния.

  optimisticState: Текущее оптимистичное состояние, которое обновляется на основе вызова addOptimistic.
  addOptimistic: Функция, которую вы вызываете для обновления состояния. Она принимает новое значение и обновляет optimisticState.


Когда вы вызываете addOptimistic, состояние обновляется немедленно, 
что позволяет пользователю видеть изменения сразу.
Если действие завершится неудачно (например, сервер вернет ошибку), 
вы можете откатить изменения и вернуть состояние к предыдущему значению.

  */

function TaskList() {
  const [tasks, setTasks] = useState(["Задача 1", "Задача 2"]);
  const [optimisticTasks, addOptimistic] = useOptimistic(
    tasks,
    (prevTasks, newTask) => {
      return [...prevTasks, newTask]; // Добавляем новую задачу
    }
  );

  const addTask = async (newTask) => {
    // Оптимистично обновляем состояние
    addOptimistic(newTask);

    try {
      // Имитация отправки новой задачи на сервер
      await fetch("/api/tasks", {
        method: "POST",
        body: JSON.stringify({ task: newTask }),
        headers: {
          "Content-Type": "application/json",
        },
      });
    } catch (error) {
      // Обработка ошибки, если сервер вернул ошибку
      console.error("Ошибка при добавлении задачи:", error);
      // Здесь можно откатить изменения, если это необходимо
    }
  };

  return (
    <div>
      <h1>Список задач</h1>
      <ul>
        {optimisticTasks.map((task, index) => (
          <li key={index}>{task}</li>
        ))}
      </ul>
      <button onClick={() => addTask("Новая задача")}>Добавить задачу</button>
    </div>
  );
}

export default TaskList;
