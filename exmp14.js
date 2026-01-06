//Filter 

let numbers=[1,4,9,16];

function isEven(x){
    return x%2==0;
}

let res=numbers.filter(isEven)

console.log("Even numbers using named function:");
console.log(numbers);
console.log(res);

//Using anonymous function
let result=numbers.filter(function(x){
    return x%2==0;
});
console.log("Even numbers using anonymous function:");
console.log(numbers);
console.log(result);

//Using arrow function with return
let result1=numbers.filter((x)=>{
    return x%2==0;
});
console.log("Even numbers using arrow function with return:");
console.log(numbers);
console.log(result1);

//Using arrow function with single line of code
let result2=numbers.filter((x)=>x%2==0);
console.log("Even numbers using arrow function:");
console.log(numbers);
console.log(result2);