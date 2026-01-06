//Reduce 
//Using named function

let numbers = [1, 2, 3, 4, 5];

function sum(total,x){
    return total + x;
}
let res = numbers.reduce(sum);

console.log("Sum using named function:");
console.log(numbers);
console.log(res);

//Using anonymous function
let result =numbers.reduce(function(total,x){
    return total + x;
});

console.log("Sum using anonymous function:");
console.log(numbers);
console.log(result);

//Using arrow function with return
let result1=numbers.reduce((total,x)=>{
    return total + x;
});
console.log("Sum using arrow function with return:");
console.log(numbers);
console.log(result1);

//Using arrow function with single line of code
//General syntax: array.reduce((accumulator, currentValue) => /* expression */, initialValue)
let result2=numbers.reduce((total,x)=>total+x,0);
console.log("Sum using arrow function:");
console.log(numbers);
console.log(result2);