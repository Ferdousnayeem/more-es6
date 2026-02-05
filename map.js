const numbers = [4, 8, 2, 3, 5];
// const doubled1 = [];
// for (number of numbers){
//     const result = number *2;
//     doubled1.push(result)
// };

// console.log(doubled1);


const doubleIt = number => number * 2;
// const doubled2 = numbers.map(doubleIt);
const doubled2 = numbers.map(number => number * 2);

// console.log(doubled2);


const fiveTimes = numbers.map(number => number * 5);

// console.log(fiveTimes);


const squared = numbers.map(number => number * number);

// console.log(squared);


const friends = ['Zaved', 'Pavel', 'Noble', 'Kodbel'];
const nameLength = friends.map(friends => friends.length);

const firstLetters = friends.map(friend => friend[0]);
const lowerCased = friends.map(friend => friend[0].toLocaleLowerCase());

// console.log(nameLength);
// console.log(firstLetters);
// console.log(lowerCased);


// const result = numbers.map(number => {
//     console.log(number);
// });


const result = numbers.map((number, index) => {
    console.log(number*index);
    return index;
});

console.log(result);