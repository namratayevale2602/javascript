
winning_number = 19
guess = +prompt("Enter your guessing number : ") // + is using for int

if(winning_number === guess){
    console.log("Win!!!")
}
else{
    if(winning_number > guess){
        console.log("Guessing number is too small")
    }else{
        console.log("Guessing number is too big")
    }
}