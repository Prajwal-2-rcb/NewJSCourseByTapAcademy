//Asynchronus JavaScript Example
//What is Asynchronus JavaScript?
//Asynchronus JavaScript allows certain operations to be executed independently of the main program flow.
// This means that while waiting for a long-running operation to complete (like a network request or a timer),
//  other code can continue to run without being blocked.
//javascript is a single-threaded
//what is single-threaded?
//Single-threaded means that JavaScript has only one call stack and can execute only one task at a time.
//In asynchronous programming, certain operations are offloaded to the browser or environment (like Node.js) to be handled separately.
//Once these operations are complete, they notify the main thread via callbacks, promises, or async/await syntax,
// allowing the main program to continue executing other code in the meantime.
//JavaScript called as Single threaded blocking Synchronusly executing programming language
//What are web APIs?
//Web APIs are built-in browser features that allow JavaScript to perform tasks asynchronously.
//Examples of web APIs include setTimeout, DOM events, and AJAX requests (XMLHttpRequest or Fetch API).
//These APIs run outside the main JavaScript thread and notify the main thread when they are complete,
// allowing other code to run in the meantime.
//Taking all the feautures outside browser environment like Node.js also provides similar APIs for asynchronous operations,
// such as file system operations and network requests.
//JavaScript Engine in the browser ,taking this browser outside is nothing but Node.js 
function task1() {
  console.log("Task 1 started");
    setTimeout(() => {
        console.log("Task 1 completed");
    }, 5000); //5 seconds delay
}
function task2() {
  console.log("Task 2 started");
    setTimeout(() => {
        console.log("Task 2 completed");
    }, 3000); //3 seconds delay
}
function task3() {
  console.log("Task 3 started");
    setTimeout(() => {
        console.log("Task 3 completed");
    }, 6000); //6 seconds delay
}
console.log("Starting tasks...");
task1();
task2();
task3();
console.log("All tasks initiated.");
