/* cspell: disable */

const numbers = [1, 2, 3, 4, 5];
const delimiter = ', ';

const result = joinNumbersWithDelimiter(numbers, delimiter);
console.log(result); // "1, 2, 3, 4, 5"


function joinNumbersWithDelimiterMin(numbers, delimiter) {
    return numbers.join(delimiter);
}

function joinNumbersWithDelimiter(numbers, delimiter) {
    if (!Array.isArray(numbers)) {
        throw new TypeError('First argument must be an array');
    }

    // Преобразуем каждый элемент массива в строку
    const stringArray = numbers.map(num => {
        if (typeof num !== 'number') {
            throw new TypeError('Array elements must be numbers');
        }
        return String(num);
    });

    // Объединяем строки с указанным разделителем
    return stringArray.join(delimiter);
}