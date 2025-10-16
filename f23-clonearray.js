// clone array

let array1 = ["item1","item2"];
//first method
// let array2 = array1.slice(0); 

//second method
// let array2 = [].concat(array1);

// third method  (using spread operator)
// let array2 = [...array1];

// let array2 = array1;

// let array2 = array1.slice(0).concat(["item3","item4"]); 

// let array2 = [].concat(array1,["item3","item4"])

let array2 = [...array1,"item1","item2"]


array1.push("item3")
console.log(array1 === array2)

console.log("array1",array1)
console.log("array2",array2)