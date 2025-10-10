// intro array 
// Referance type (Object)

// define - orderd collection of item

let fruits = ["apple","mango","kiwi"];
console.log("fruits list" , fruits);
console.log(fruits[2])

let numbers = [1,2,3,4,5,6];
console.log("numbers list", numbers)

let mixed = [1,2,3,"string",null,undefined];
console.log("mixed datatype", mixed)

fruits[1] = "banana";
console.log("fruits updated", fruits);

console.log("type of fruits : ", typeof fruits)

console.log(Array.isArray(fruits)) // method for check data type is array or not

