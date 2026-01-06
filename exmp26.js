//setInterval example
//setInterval is used to execute a function repeatedly at specified intervals (in milliseconds).
//Browser will register the function and after the specified interval it will push the function to callback queue
//Again it will reset the timer for next interval
//Event loop will check whether the call stack is empty or not
//If call stack is empty then it will push the function from callback queue to call stack for execution
function greet() {
    console.log("Hello! This message is displayed every 2 seconds.");
}
// setInterval(greet, 2000);
//  //greet function will be called every 2 seconds (2000 milliseconds)
//it will keep executing indefinitely until cleared using clearInterval
//The setInterval returns an interval ID which can be used to clear the interval later if needed
//Example of clearing the interval after 10 seconds
let intervalId = setInterval(greet, 2000);
setTimeout(()=>clearInterval(intervalId),10000);
//If i not use setTimeout if i use clearInterval immediately after setInterval
//then greet function will not be executed even once
//This will clear the interval after 10 seconds, stopping further executions of greet function
