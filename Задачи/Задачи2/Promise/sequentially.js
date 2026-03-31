/* cspell: disable */

/*
для выполнения массива функций, которые возвращают обещания последовательно, 
гарантируя, что каждое обещание будет выполнено до начала следующего.
*/

async function executeSequentially(functions) {
    const results = []; // Массив для хранения результатов

    for (const func of functions) {
        // Убедимся, что функция возвращает промис
        const result = await func(); 
        results.push(result); // Сохраняем результат
    }

    return results; // Возвращаем массив результатов
}
