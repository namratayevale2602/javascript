// primitive vs referance data type 

let num1 = 6;
let num2 = num1
console.log("value is num1 is ", num1)
console.log("value is num2 is ", num2)
num1++;
console.log("after increment number")
console.log("value is num1 is ", num1)
console.log("value is num2 is ", num2)

// primitive type only first value will change. second value still remain.

// referance type
 
let array1 = ["item1","item2"];
let array2 = array1;
console.log("array1", array1);
console.log("array2", array2);

array1.push("item3");
console.log("After updating array");
console.log("array1", array1);
console.log("array2", array2);


// video time - 03.07.     <script src="f22-diffdatatype.js"></script>
