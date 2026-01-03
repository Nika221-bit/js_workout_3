function iseven(num){
    if(typeof num !== "number"){
        console.log("wrong input")
    }
    else if(num % 2 === 0){
        console.log("even")
    }
    else{console.log("odd")}
   return num;}


console.log(iseven(4)); // "Even"
console.log(iseven(7)); // "Odd"
