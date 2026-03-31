/* cspell: disable */

/*      useImperativeHandle

Позволяет вам настраивать значение, которое будет возвращаться при использовании рефа в родительском компоненте. 
Это полезно, когда вы хотите предоставить определенные методы или свойства для управления дочерним компонентом.

useImperativeHandle(ref, createHandle, [dependencies]);

  - ref: реф, который будет передан родительскому компоненту.
  - createHandle: функция, которая возвращает объект с методами или свойствами, которые вы хотите предоставить.
  - dependencies: массив зависимостей, который определяет, когда нужно обновить объект.

  
forwardRef

  Если вы хотите, чтобы родитель мог получить ref на элемент внутри функционального компонента, 
  нужно использовать forwardRef.
  Без forwardRef ref не будет передан в функциональный компонент.

  forwardRef — это функция в React, которая позволяет функциональному компоненту принимать ref 
  от родительского компонента и передавать его дальше (обычно к DOM-элементу или другому компоненту). 
  Это нужно, потому что по умолчанию функциональные компоненты не принимают ref напрямую.

  forwardRef принимает функцию с двумя аргументами: props и ref. 
  Внутри этой функции вы можете передать ref дальше, например, к DOM-элементу.

*/

const CustomInput = forwardRef((props, ref) => {
  const inputRef = useRef(null);

  useImperativeHandle(ref, () => ({
    focus: () => {
      if (inputRef.current) {
        inputRef.current.focus();
      }
    },
    clear: () => {
      if (inputRef.current) {
        inputRef.current.value = "";
      }
    },
  }));

  return <input ref={inputRef} {...props} type="text" />;
});

function ParentComponent() {
  const inputRef = useRef();

  return (
    <div>
      <CustomInput ref={inputRef} placeholder="Введите текст" />
      <button onClick={inputRef.current.focus}>Focus Input</button>
      <button onClick={inputRef.current.clear}>Clear Input</button>
    </div>
  );
}
