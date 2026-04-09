import { useEffect, useLayoutEffect, useRef, useState } from "react";

const ControlledInput = () => {
  const intputRef = useRef(null);
  const [text, setText] = useState("");
  const onInput = () => {
    const input = intputRef.current;
    setText(input.value);
  };
  return (
    <>
      <input ref={intputRef} onInput={onInput} />
      <p>{text}</p>
    </>
  );
};

const Counter = () => {
  const [counter, setCounter] = useState(0);
  return (
    <>
      <p>{counter}</p>
      <button onClick={() => setCounter((prew) => prew + 1)}>+</button>
      <button onClick={() => setCounter((prew) => prew - 1)}>-</button>
    </>
  );
};

const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const inputRef = useRef(null);

  const addTodo = () => {
    const value = inputRef.current.value;
    if (!value) return;

    const newTodo = {
      id: Date.now(),
      text: value,
    };
    setTodos([...todos, newTodo]);
    inputRef.current.value = "";
  };

  const removeTodo = (id) => {
    setTodos(todos.filter((item) => item.id !== id));
  };
  return (
    <>
      <input ref={inputRef} type="text" />
      <button onClick={addTodo}>Add Todo</button>
      <ul>
        {todos.map((item) => (
          <li key={item.id}>
            {item.text}
            <button onClick={() => removeTodo(item.id)}>Remove</button>
          </li>
        ))}
      </ul>
    </>
  );
};

const userList = () => {
  const [list, setList] = useState([]);
  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users",
      );
      if (!response.ok) {
        throw new Error("Network was not ok");
      }

      const result = await response.json();
      setList(result);
    };
    fetchData();
  }, []);
  return (
    <ol>
      {list.map((item) => (
        <li key={item.id}>{item.name}</li>
      ))}
    </ol>
  );
};

const Parent = () => {
  const [count, setCount] = useState(0);

  const handleIncrease = () => {
    setCount((prev) => prev + 1);
  };
  return (
    <>
      <p>{count}</p>
      <Child handleIncrease={handleIncrease} />
    </>
  );
};

const Child = ({ handleIncrease }) => {
  return <button onClick={handleIncrease}>incr</button>;
};

const resizeContainer = () => {
  const [width, setWidth] = useState(0);
  const divRef = useRef(null);

  const updateSize = () => {
    const container = divRef.current;
    if (container) setWidth(container.offsetWidth);
  };

  useLayoutEffect(() => {
    updateSize();
    window.addEventListener("resize", updateSize);

    return () => {
      window.removeEventListener("resize", updateSize);
    };
  }, []);
  return (
    <>
      <div ref={divRef}></div>
      <p>current width = {width}</p>
    </>
  );
};
