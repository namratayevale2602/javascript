// undefined

let first_name;
console.log(first_name)

first_name = "Namrata";
console.log(first_name)

// undefined data type supports only for let and var keywords for const we have to assign value compalsary

//null

let myvar = null;
console.log(typeof myvar ,myvar) // typeof will show object its a bug in javascript

myvar = "Namrata";
console.log(myvar);


// bigint

let mynumber = BigInt(12);
let num1 = BigInt(12365478965412365478965412365478965412365479);

console.log(mynumber);

console.log(num1)

console.log(Number.MAX_SAFE_INTEGER)