// denoted by single quotes ('') or double quotes ("")

const name = "sushant"
const repoCount = 50

// console.log(name + repoCount + " value");
console.log(`Hello, my name is ${name} and my repo count is ${repoCount}`);


const gameName = new String('sushant-iitm')  // type on console and see the magic
console.log(gameName);
console.log(gameName[0]);

console.log(gameName.__proto__);
console.log(gameName.length);
console.log(gameName.toUpperCase());
console.log(gameName.charAt(3));
console.log(gameName.indexOf('t'));



const newString = gameName.substring(0, 4)
console.log(newString);


const anotherString = gameName.slice(-12, 11)
console.log(anotherString);


const newStringOne = "      sushant     "
console.log(newStringOne);
console.log(newStringOne.trim());

//  To Know More? Please refer to : https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim


const url = "https://linkedIn.com/sushantiitm.com"
console.log(url.replace('I', 'i'))
console.log(url);
console.log(url.includes('sushant'));
console.log(url.split('/'));
