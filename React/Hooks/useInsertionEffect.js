/* cspell: disable */

/*      useInsertionEffect (введен в React 18)

выполняется до того, как React внесет изменения в DOM. 
Это позволяет библиотекам, которые управляют стилями (например, библиотеки CSS-in-JS), 
вставлять динамический CSS перед тем, как React обновит DOM.

Используйте, когда вам нужно вставить динамические стили или другие изменения, 
которые должны произойти до того, как React обновит DOM. 
Это может быть полезно для библиотек, которые управляют стилями, 
чтобы избежать мерцания или других визуальных артефактов.


useInsertionEffect(() => {
  // Код эффекта для вставки стилей
}, [dependencies]);


!!!

useInsertionEffect предназначено для авторов библиотек CSS-in-JS. 
Если вы не работаете над библиотекой CSS-in-JS и вам нужно место для внедрения стилей, то, 
скорее всего, вам подойдут useEffect или useLayoutEffect вместо этого.


*/

function DynamicStyleComponent() {
  useInsertionEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      .dynamic {
        color: red;
        font-weight: bold;
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style); // Очистка стилей при размонтировании
    };
  }, []); // Пустой массив зависимостей, эффект выполнится только один раз

  return <div className="dynamic">This text will be red and bold.</div>;
}
