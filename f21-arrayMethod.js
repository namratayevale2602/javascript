// array push pop

let fruits = ["apple","mango","grapes"];
console.log(fruits)
// push - add last item

fruits.push("banana");
console.log(fruits)

//pop - remove last item
// fruits.pop();
let poppedFruit = fruits.pop()
console.log("popped fruit is", poppedFruit)
console.log(fruits)

// unshift - add starting
fruits.unshift("kiwi")
console.log(fruits)

//shift - remove from starting
let removefruit = fruits.shift();
console.log(removefruit)
console.log(fruits)