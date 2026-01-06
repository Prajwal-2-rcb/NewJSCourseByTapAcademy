//Methods of Array with callbacks
let numbers=[1,4,9,16];

function squareRoot(x){
    return Math.sqrt(x);

}

let res=numbers.map(squareRoot);

console.log(numbers);
console.log(res);

//Using anonymous function
//Function without name is called anonymous function
let result=numbers.map(function(x){
    return Math.sqrt(x);
});
console.log("Using anonymous function:");
console.log(numbers);
console.log(result);

let result1=numbers.map((x)=>{
    return Math.sqrt(x);
});
console.log("Using arrow function with return:");
console.log(numbers);
console.log(result1);

//Using arrow function when there is single line of code
let result2=numbers.map((x)=>Math.sqrt(x));
console.log("Using arrow function:");
console.log(numbers);
console.log(result2);

