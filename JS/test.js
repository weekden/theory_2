const getMoney = (money) => {
  let result = +money;
  result += result * 0.15;
  result -= result * 0.1;
  result -= 90;
  result /= 2;

  alert(`У вас осталось ${result} руб`);

  return result;
};

const money = prompt("Введите сумму зарплаты?");

getMoney(money);
