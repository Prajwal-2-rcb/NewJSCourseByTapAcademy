//Promises in JavaScript?

const prm = new Promise(function executeFunc(resolve, reject) {
  console.log("Water has statrted boiling");
  setTimeout(() => {
    console.log("Water has boiled");
    resolve("Success: Water boiled successfully");
  }, 3000);
});
prm
  .then((data) => {
    console.log("Data:", data);
  })
  .catch((err) => {
    console.log("Error:", err);
  });
//Flow of Execution of this code
//First Global Execution context will be created
//Next Execution Context for Executor Function inside a promise will be created ..
//setTimeout will be registered into the browser
//Remaining lines in the executor function will be executed and GEC and EC both were cleared.
//Then after 3 seconds the callback function inside a setTimeout will move into macrotask queue
//Then eventloop is always scanning the call stack if it is empty then it will execute this function
//When we call resolve or reject inside the callback then control will come to the then or catch
//then the callback inside the then or catch will  be inserted into the microtaskqueue
//microtaskqueue is exists  to store all the callbacks related to promises
//then again event loop is scanning the call stack when it is empty then it will put the taks waitibg in the microtaskqueue

//What happens when there are functions in both macro and micro queue for which we will give priority
//For that we will give one example .

setTimeout(() => {
  console.log("Macro task");
}, 4000);
//Always the preority will give to Micro task queue when there are task waiting in both macro and micro..
//Whenever in JavaScript we have to go from one macrotask to another between two macrotasks execution first 
//all the micro tasks execution need to complete 
