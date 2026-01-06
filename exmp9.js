//closures
//A closure is a function that remembers its outer variables and can access them.
//Function can return another function which can access the variables of the parent function even after the parent function has finished execution.
function fun1(){
    console.log("Fun1 ");
    function fun2(){
        console.log("Fun2 ");
    }
    return fun2;
}
let exmp=fun1();
exmp();

//Lexical scoping -- After the execution of outerFunction is over, innerFunction still has access to outerVar means 
//still that is stored in memory because innerFunction forms a closure.
//leexical scoping means it continues to exist in the memory even though its parent function has finished execution.
//because innerfunction creates a closure.
//where inner function forms the closurte around the data of the outer function.
function outerFunction(){
    console.log("Outer function started");
    let outerVar="I am from outer function";
    function innerFunction(){
        console.log("Inner function started");
        console.log(outerVar);
        console.log("Inner function ended");
    }
    console.log("Outer function ended");
    return innerFunction;
}
let innerFun=outerFunction();
innerFun();

//Difference between closure and lexical scope define 
//Lexical scope is the visibility of variables based on the structure of the code.
//Closure is a function that retains access to its lexical scope even when the function is executed outside that scope.
function createCounte()
{
    let counter=0;
    return function()
    {
        counter=counter+1;
        console.log(counter);
    }
   
}
let counterFun=createCounte();
counterFun();
counterFun();
counterFun();