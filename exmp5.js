//types of functions in javascript
//1. Function Declaration
function greet(){
    console.log("Hello, welcome to JavaScript functions!");
}
greet();

//2. Function Expression
const farewell=function(){
    console.log("Goodbye! See you next time.");
}
farewell();

//3. Arrow Function
const add=(a,b)=>{
    let sum=a+b;
    console.log("Sum of "+a+" and "+b+" is: "+sum);
}
add(15,25);

//Arrow Function with single line
const mul=(num)=>num*num;
let number=7;
console.log("Square of "+number+" is: "+mul(number));

//4. Immediately Invoked Function Expression (IIFE)
(function(){
    console.log("This is an IIFE executing immediately!");
})();

