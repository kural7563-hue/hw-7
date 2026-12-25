let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

let even = [];
let odd = [];

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0) {
        even.push(numbers[i]);
    } else {
        odd.push(numbers[i]);
    }
}

console.log("Чётные числа:", even);
console.log("Нечётные числа:", odd);




// let games = [
//     { title: "Minecraft", year: 2011, rating: 9.5 },
//     { title: "GTA 5", year: 2013, rating: 9.8 },
//     { title: "PUBG", year: 2017, rating: 8.5 },
//     { title: "Roblox", year: 2006, rating: 9.0 }
// ];

// let sum = 0;
// let bestGame = games[0];

// for (let i = 0; i < games.length; i++) {
//     console.log(games[i].title);

//     sum += games[i].rating;

//     if (games[i].rating > bestGame.rating) {
//         bestGame = games[i];
//     }
// }

// let average = sum / games.length;

// console.log("Средний рейтинг:", average);
// console.log("Лучшая игра:", bestGame.title);
// console.log("Её рейтинг:", bestGame.rating);




// let numbers = [1, 2, 3, 4, 5];
// let reversed = [];

// for (let i = numbers.length - 1; i >= 0; i--) {
//     reversed.push(numbers[i]);
// }

// console.log(reversed);




// let words = [];

// while (true) {
//     let word = prompt("Введи слово (стоп для завершения):");

//     if (word === null || word.toLowerCase() === "стоп") {
//         break;
//     }

//     if (!words.includes(word)) {
//         words.push(word);
//     }
// }

// console.log("Уникальные слова:", words.join(", "));





// let queue = ["Аня", "Боря", "Вика"];

// queue.push("Гена");
// queue.push("Дима");
// queue.unshift("Катя");

// console.log("Первый:", queue[0]);
// console.log("Последний:", queue[queue.length - 1]);

// queue.shift();
// queue.shift();

// console.log("Оставшиеся:", queue.join(", "));





// let grades = [5, 4, 3, 5, 4, 5, 2, 4];

// let sum = 0;
// let max = grades[0];
// let min = grades[0];
// let fives = 0;

// for (let i = 0; i < grades.length; i++) {
//     sum += grades[i];

//     if (grades[i] > max) {
//         max = grades[i];
//     }

//     if (grades[i] < min) {
//         min = grades[i];
//     }

//     if (grades[i] === 5) {
//         fives++;
//     }
// }

// let average = sum / grades.length;

// console.log("Средняя оценка:", average);
// console.log("Максимальная оценка:", max);
// console.log("Минимальная оценка:", min);
// console.log("Количество пятёрок:", fives);

