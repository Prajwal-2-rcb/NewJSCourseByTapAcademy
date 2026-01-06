//Flow of execution 
//fun1 is small function which executes quickly
//when setTimeout is called it is related to browser API
//then browser will register the fun2 to be executed after 2 seconds
//Meanwhile fun3 is executed because it is small function
//After 2 seconds event loop takes fun2 from browser API and push it to callback queue
//Event loop will check whether the call stack is empty or not
//If call stack is empty then it will push the fun2 from callback queue to call stack for execution
//Nodejs contains both js engine and browser features like web APIs

function fun1() {
  console.log("Fun1 started execution");
  console.log("Fun1 ended execution");
}

function fun2() {
  console.log("Fun2 started execution");
  let start = Date.now(); //current time in milliseconds
  let delay = 5000; //5 seconds delay 1 sec =1000 milliseconds
  let end = start + delay;

  console.log("fun2 executing.....");
  while (Date.now() <= end) {
    //busy-wait loop to simulate a blocking operation
  }
  console.log("fun2 completed");
}
function fun3() {
  console.log("Fun3 started execution");
  console.log("Fun3 ended execution");
}

console.log("Starting functions...");
fun1();
setTimeout(fun2, 2000); //fun2 is a long running function
//it takes two parameters first is callback function second is delay in milliseconds
//we are adding this fun2 into callback queue after 2 seconds and its execution 
// will happen when call stack is empty
fun3();
console.log("All functions completed.");