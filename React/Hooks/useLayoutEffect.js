/* cspell: disable */

/*      useLayoutEffect

Похож на useEffect, но вызывается синхронно после всех изменений DOM. 
Срабатывает после изменений в DOM, но перед перерисовкой браузера.

Это позволяет вам измерять макет (layout) и вносить изменения, 
которые должны быть видимы пользователю до того, как они будут отрисованы.

Это может быть полезно для анимаций или для обеспечения правильного макета.


useLayoutEffect(() => {
  // Код эффекта
  return () => {
    // Очистка (опционально)
  };
}, [dependencies]);


!!! useLayoutEffect может негативно сказаться на производительности. По возможности используйте useEffect
  

*/

function LayoutComponent() {
  const boxRef = useRef(null);

  useLayoutEffect(() => {
    const box = boxRef.current;
    if (box) {
      const { width, height } = box.getBoundingClientRect(); // объект, содержащий информацию о размере элемента и его позиции относительно области просмотра (viewport).
      console.log(`Width: ${width}, Height: ${height}`);
      // Здесь можно внести изменения в DOM на основе измерений
    }
  }, []); // Пустой массив зависимостей, эффект выполнится только один раз

  return (
    <div
      ref={boxRef}
      style={{ width: "100px", height: "100px", backgroundColor: "lightblue" }}
    >
      Box
    </div>
  );
}
