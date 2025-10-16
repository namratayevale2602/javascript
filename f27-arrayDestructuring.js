// array destructuring

const myarray = ["value1","value2","value3","value4"];
// let myvar1 = myarray[0];
// let myvar2 = myarray[1];

let [myvar1 , myvar2] = myarray;

console.log("value of myvar1 = ", myvar1);
console.log("value of myvar2 = ", myvar2);

let mynewarray = myarray.slice(2);

console.log(mynewarray)


