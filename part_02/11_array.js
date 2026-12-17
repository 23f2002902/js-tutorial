const states = ["Bihar", "UP", "TamilNadu"]
const districts = ["Patna", "Lucknow", "Chennai"]

// states.push(districts)
// states.pop()
// console.log(states);
// console.log(states[3][0]);

// const combined = states.concat(districts);
// console.log(combined);

// spread   ------- most used method
// const spreaded = [...states, ...districts]
// console.log(spreaded);


const array = [1, 2, 3, [4, 5, 6], 7, [6, 7, [4, 5]]]

const real_array = array.flat(Infinity)
console.log(real_array);

console.log(Array.isArray("Sushant"));
console.log(Array.from("Sushant"));
console.log(Array.from({name : "Sushant"}));

let score1 = 100
let score2 = 200
let score3 = 300

console.log(Array.of(score1, score2, score3));