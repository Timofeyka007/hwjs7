console.log("--- Завдання 1 ---");
const numbers = [1, 5, 9];
console.log("Початковий масив:", numbers);
numbers[1] = 10;
console.log("Оновлений масив (другий елемент = 10):", numbers);

console.log("--- Завдання 2 ---");
const fruits = ["Яблуко", "Банан", "Апельсин"];
console.log("Початковий масив рядків:", fruits);
fruits.push("Груша");
console.log("Масив після додавання рядка:", fruits);

console.log("--- Завдання 3 ---");
const numbersToSum = [5, 12, 8, 25, 10];
let sum = 0;
for (let i = 0; i < numbersToSum.length; i++) {
  sum += numbersToSum[i];
}
console.log("Масив чисел:", numbersToSum);
console.log("Сума всіх чисел:", sum);

console.log("--- Завдання 4 ---");
const fiveNumbers = [10, 20, 30, 40, 50];
for (let i = 0; i < fiveNumbers.length; i++) {
  console.log(`Елемент за індексом ${i}:`, fiveNumbers[i]);
}

console.log("--- Завдання 5 ---");
const words = ["Кіт", "Програмування", "Дім", "JavaScript", "Книга"];
console.log("Рядки з довжиною більше 5 символів:");
for (let i = 0; i < words.length; i++) {
  if (words[i].length > 5) {
    console.log(words[i]);
  }
}

console.log("--- Завдання 6 ---");
const tenNumbers = [14, 58, 23, 91, 4, 76, 35, 99, 12, 67];
let maxNumber = tenNumbers[0];
for (let i = 1; i < tenNumbers.length; i++) {
  if (tenNumbers[i] > maxNumber) {
    maxNumber = tenNumbers[i];
  }
}
console.log("Масив з 10 чисел:", tenNumbers);
console.log("Максимальне значення:", maxNumber);

console.log("--- Завдання 7 ---");
const arrayOfNumbers = [11, 24, 35, 48, 52, 63, 70, 81, 96, 103];
console.log("Масив:", arrayOfNumbers);
console.log("Парні числа з масиву:");
for (let i = 0; i < arrayOfNumbers.length; i++) {
  if (arrayOfNumbers[i] % 2 === 0) {
    console.log(arrayOfNumbers[i]);
  }
}
