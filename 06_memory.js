// Stack Memory (uses in Primitive), Heap Memory (uses in Non - Primitive)

let myYoutubename = "sushantiitm"

let anotherName = myYoutubename
anotherName = "iitmsushant"
console.log(myYoutubename);
console.log(anotherName);


//  -----------------------------------
let userOne = {
    email : "sushant@google.com",
    upi : "user@ybl"
}
let userTwo = userOne

userTwo.email = "sushant@isro.com"

console.log(userOne.email);
console.log(userTwo.email);

// -------------------------------------