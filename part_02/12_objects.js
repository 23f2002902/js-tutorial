// singleton

Object.create
// object literals

const mySym1 = Symbol("key1")
const mySym2 = Symbol("Key2")

const JSUser = {
    name : "Sushant",
    "full name" : "Sushant Kumar",
    mySym1: "mykey1",
    [mySym2]: "mykey2",
    age : 21,
    location : "Chennai",
    email : "email@gmail.com",
    isLoggedIn : false,
    lastLoginDays : ["Monday", "Saturday"]

}

console.log(JSUser.email);
console.log(JSUser["email"]);
console.log(JSUser["full name"]);
console.log(JSUser.mySym1);
console.log(typeof JSUser.mySym1);
console.log(JSUser[mySym2]);


JSUser.email = "demo@gmail.com"
// Object.freeze(JSUser)
JSUser.email = "gmail@gmail.com"
console.log(JSUser);



JSUser.greeting = function(){
    console.log("Hello JS User");
}

JSUser.greetingTwo = function(){
    console.log(`Hello JS User, ${this.name}!`);
}

console.log(JSUser.greeting);
console.log(JSUser.greeting());
console.log(JSUser.greetingTwo());


