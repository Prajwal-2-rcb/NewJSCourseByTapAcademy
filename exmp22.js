//Synchronus JavaScript
//What is Synchronus JavaScript?
//Synchronus JavaScript means that the code is executed line by line,
//  in the order it is written. Each line of code must complete its execution before the next line can be executed.
// This can lead to blocking behavior, where long-running operations (like network requests or heavy computations) can prevent subsequent code from running until they are finished.


//task1 may be like fetching Dashboard data from server
//task2 may be like fetching user profile data from server
//task3 may be like fetching notifications data from server
function task1() {
  console.log("Task 1 started");

  let start = Date.now(); //current time in milliseconds
  let delay = 5000; //5 seconds delay 1 sec =1000 milliseconds
  let end = start + delay;

  console.log("Task1 executing.....");
  while (Date.now() <= end) {
    //busy-wait loop to simulate a blocking operation
  }
  console.log("Task 1 completed");
}

function task2() {
  console.log("Task 2 started");

  let start = Date.now(); //current time in milliseconds
  let delay = 3000; //3 seconds delay 1 sec =1000 milliseconds
  let end = start + delay;

  console.log("Task2 executing.....");
  while (Date.now() <= end) {
    //busy-wait loop to simulate a blocking operation
  }
  console.log("Task 2 completed");
}

function task3() {
  console.log("Task 3 started");
  let start = Date.now(); //current time in milliseconds
  let delay = 6000; //6 seconds delay 1 sec =1000 milliseconds
  let end = start + delay;

  console.log("Task3 executing.....");
  while (Date.now() <= end) {
    //busy-wait loop to simulate a blocking operation
  }
  console.log("Task 3 completed");
}

console.log("Starting tasks...");
task1();
task2();
task3();
console.log("All tasks completed.");
