/* cspell: disable */

/*
new Date() - создаёт объекты Date
Date.now() - возвращает количество миллисекунд

*/

const date = new Date("August 20, 1998 09:30:00") // создаёт объекты Date
console.log("🚀 ~ date:", date.toString())

// Возвращает ms
Date.now() // ms
Date.parse(dateString) // ms
Date.UTC() // ms, но обрабатывает их как UTC
date.getTime()  // 903594600000
date.valueOf()  // 903594600000


date.getDay() // 4
date.getFullYear() // 1998
date.getMonth() // 7
date.getDate() // 20
date.getHours() // 9
date.getMinutes() // 30
date.getSeconds() // 0
date.getMilliseconds() // 123

date.getTimezoneOffset() // -180 (GMT+03:00)


// Возвращает строку
date.toString() //  "Thu Aug 20 1998 09:30:00 GMT+0300 (Москва, летнее время)"

date.toISOString()  //  "1998-08-20T06:30:00.000Z"
date.toJSON()  //  "1998-08-20T06:30:00.000Z"
date.toUTCString() //  "Thu, 20 Aug 1998 06:30:00 GMT"

date.toDateString() //  "Thu Aug 20 1998"

date.toTimeString() // "09:30:00 GMT+0300 (Москва, летнее время)"
date.toLocaleTimeString("it-IT") //  "09:30:00"



// Конструктор Date() создаёт объекты Date
/*
Date()
new Date()
new Date(ms) 
new Date(dateString)
new Date(dateObject)
new Date(year, monthIndex)
...
new Date(year, monthIndex, day, hours, minutes, seconds, milliseconds)

*/

const date1 = new Date("December 17, 1995 03:24:00"); // Sun Dec 17 1995 03:24:00 GMT...
const date2 = new Date("1995-12-17T03:24:00");  // Sun Dec 17 1995 03:24:00 GMT...

console.log(date1 === date2); // false
console.log(date1 - date2); // 0



/*    Date.now() возвращает количество миллисекунд    */

Date.now() // 1741854992560

/*    Date.parse() анализирует строковое представление даты и возвращает временную метку даты  */

Date.parse("1970-01-01T00:00:00Z"); // 0
Date.parse("1970-01-01T00:30:00Z"); // 1800000
Date.parse("04 Dec 1995 00:12:00 GMT"); // 818035920000


/*  Date.UTC()
  принимает параметры, представляющие компоненты даты и времени
  возвращает количество миллисекунд с 00:00:00 UTC 1 января 1970 года.
*/

new Date(Date.UTC(96, 1, 2, 3, 4, 5)); // "Fri, 02 Feb 1996 03:04:05 GMT"
new Date(Date.UTC(0, 0, 0, 0, 0, 0)); // "Sun, 31 Dec 1899 00:00:00 GMT"


/*    "August 20, 1998 09:30:00"
getDate() - возвращает день месяца.   
getDay() - возвращает день недели, где 0 означает воскресенье
getFullYear() - возвращает год.
getHours() - возвращает количество часов
getMilliseconds() - возвращает миллисекунды.
getMinutes() - возвращает количество минут
getMonth() - возвращает месяц в виде значения, начинающегося с 0
getSeconds() - возвращает количество секунд.
getTime() - возвращает количество миллисекунд с 1 января 1970 года по всемирному координированному времени.
getTimezoneOffset() - возвращает разницу в минутах между UTC и в местном часовом поясе.

getUTCDate() .... UTC для всемирного времени

setDate(value) ....
setUTCDate(value) ....
*/

date.getDay() // 4
date.getFullYear() // 1998
date.getMonth() // 7
date.getDate() // 20
date.getHours() // 9
date.getMinutes() // 30
date.getSeconds() // 0
date.getMilliseconds() // 123

date.getTime() // 903594600000
date.getTimezoneOffset() // -180 (GMT+03:00)




/*    toDateString() - возвращает строку, представляющую часть даты, соответствующую местному часовому поясу     */

const date3 = new Date(1993, 6, 28, 14, 39, 7);

date3.toString()  // "Wed Jul 28 1993 14:39:07 GMT+0200 (CEST)"
date3.toDateString()  // "Wed Jul 28 1993"



/*    
  toString() - возвращает строку, представляющую эту дату в местном часовом поясе.
  toISOString() / toJSON() - возвращает строку, представляющую эту дату в формате строки даты и времени, 
упрощённом формате, основанном на ISO 8601, длина которого всегда составляет 24 или 27 символов 
(YYYY-MM-DDTHH:mm:ss.sssZ или ±YYYYYY-MM-DDTHH:mm:ss.sssZ соответственно). Часовой пояс всегда UTC, 
о чём свидетельствует суффикс Z.
*/

date.toString() //  "Thu Aug 20 1998 09:30:00 GMT+0300 (Москва, летнее время)"
date.toISOString()  //  "1998-08-20T06:30:00.000Z"
date.toJSON()  //  "1998-08-20T06:30:00.000Z"


/*  toLocaleDateString() - возвращает строку с учётом языка, представляющую часть даты в локальном часовом поясе  */

const date4 = new Date(Date.UTC(2012, 11, 20, 3, 0, 0));
const options = {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric",
};

date4.toLocaleDateString("de-DE", options);  // Donnerstag, 20. Dezember 2012
date4.toLocaleDateString("ar-EG", options);  // الخميس، ٢٠ ديسمبر، ٢٠١٢
date4.toLocaleDateString(undefined, options);  // Thursday, December 20, 2012


/*  toLocaleString() - возвращает строку с языковым представлением этой даты в локальном часовом поясе */

date4.toLocaleString("en-GB", { timeZone: "UTC" }) //  day-month-year order and 24-hour time without AM/PM
// Expected output: "20/12/2012, 03:00:00"

date4.toLocaleString("ko-KR", { timeZone: "UTC" })  // year-month-day order and 12-hour time with AM/PM
// Expected output: "2012. 12. 20. 오전 3:00:00"




/*   toLocaleTimeString() - возвращает строку с учётом языка, представляющую часть времени этой даты в локальном часовом поясе */

const date5 = new Date("August 20, 1998 09:30:00 GMT+00:00");
const date6 = new Date("August 20, 1998 09:30:00 GMT+03:00");

date5.toLocaleTimeString("en-US") // "12:30:00 AM"
date6.toLocaleTimeString("en-US") // "9:30:00 AM"
date.toLocaleTimeString("en-US") // "9:30:00 AM"

date5.toLocaleTimeString("it-IT") //  "12:30:00"
date6.toLocaleTimeString("it-IT") //  "09:30:00"
date.toLocaleTimeString("it-IT") //  "09:30:00"




/*  toTimeString() - возвращает строку, представляющую часть даты, соответствующую времени в местном часовом поясе. */

date.toTimeString() // "09:30:00 GMT+0300 (Москва, летнее время)"



/*  toUTCString() - возвращает строку, представляющую эту дату/
с возможностью указания отрицательных лет. 
часовой пояс всегда UTC. 
toGMTString() — это псевдоним этого метода. 
*/

const d = new Date(0);
d.toUTCString() // 'Thu, 01 Jan 1970 00:00:00 GMT'
date.toUTCString() //  "Thu, 20 Aug 1998 06:30:00 GMT"


/*  valueOf() - возвращает количество миллисекунд с 1 января 1970 года по всемирному координированному времени. */

d.valueOf() //  0
date.valueOf()  // 903594600000