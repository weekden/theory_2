/* cspell: disable */

/* 
Конвертировать традиционная Node.js обратный вызов функции для возврата обещания.
*/

// Предположим, у нас есть функция, которая использует колбек для чтения файла:

const fs = require('fs');

// Традиционная функция с колбеком
function readFileCallback(filePath, callback) {
    fs.readFile(filePath, 'utf8', (err, data) => {
        if (err) {
            return callback(err);
        }
        callback(null, data);
    });
}

/////////////////

function readFilePromise(filePath) {
    return new Promise((resolve, reject) => {
        fs.readFile(filePath, 'utf8', (err, data) => {
            if (err) {
                return reject(err); // Отклоняем промис при ошибке
            }
            resolve(data); // Разрешаем промис с данными
        });
    });
}

///////////////////

readFilePromise('example.txt')
    .then(data => {
        console.log('Содержимое файла:', data);
    })
    .catch(error => {
        console.error('Ошибка при чтении файла:', error.message);
    });




/////////////////////////////////////////////////////////////

function someAsyncFunction(arg1, arg2) {
    return new Promise((resolve, reject) => {
        // Вызов асинхронной функции с колбеком
        asyncFunction(arg1, arg2, (err, result) => {
            if (err) {
                return reject(err);
            }
            resolve(result);
        });
    });
}
