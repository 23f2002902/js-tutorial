// Primitive :
// 7 types : String, Number, Bullean, null, undefined, Symbol, BigInt


const score = 100
const scoreValue = 100.3

const isLoggedIn = false
const outsideTemp = null
let userEmail;

const id = Symbol('123')
const anotherId = Symbol('123')
console.log(typeof id);
console.log(typeof anotherId);



console.log(id === anotherId)

const bigNumber = 345454646125444684n
console.log(typeof(bigNumber));




// Reference (Non - Primitive) :
// Array, Objects, Functions

// Array
const details = ["Sushant", "IITM", "CHENNAI"]
console.log(typeof details);


// Object
let myObj = {
    name : "Sushant",
    college : "iitm",
    age : 21
}
console.log(typeof myObj);


// Function
const myFunction = function(){
    console.log("Hello Sushant!");
    
}
myFunction()


// Study More : https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions