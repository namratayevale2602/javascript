// And (&) and or (||) operator 

let first_name = "Namrata";
let age = 18;

if(first_name[1] === "a" && age > 18){
    console.log("Your name is start with N and age is above 18")
}else{
    console.log("Failed")
}

// using And (&&) operator if any one condition is failed then both condition are failed 

if(first_name[0] === "a" || age > 17){
    console.log("Your name is start with N and age is above 18")
}else{
    console.log("Failed")
}

// using Or (||) operator if any one condition is true then both condition are true