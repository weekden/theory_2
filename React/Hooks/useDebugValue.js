/* cspell: disable */

/*    useDebugValue

позволяет добавлять метки к пользовательским хукам, 
чтобы улучшить отладку и сделать их более понятными в React DevTools. 

Этот хук полезен, когда вы создаете пользовательские хуки и хотите, 
чтобы их состояние или значение было легко доступно и понятно при отладке.


useDebugValue(value, format?)

  value: 
    Значение, которое вы хотите отобразить в DevTools. 
    Это может быть любое значение, которое вы хотите использовать для отладки.
  format (опционально): 
    Функция форматирования, которая позволяет изменить способ отображения значения в DevTools. 
    Она принимает значение и возвращает строку.

 */

import { useState, useEffect, useDebugValue } from 'react';

function useFetch(url) {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error('Ошибка при загрузке данных');
        }
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [url]);

  // Используем useDebugValue для отображения состояния загрузки
  useDebugValue(isLoading ? 'Загрузка...' : 'Загружено');

  return { data, isLoading, error };
}

function MyComponent() {
  const { data, isLoading, error } = useFetch('https://api.example.com/data');

  if (isLoading) return <p>Загрузка...</p>;
  if (error) return <p>Ошибка: {error.message}</p>;

  return <pre>{JSON.stringify(data, null, 2)}</pre>;
}

export default MyComponent;
