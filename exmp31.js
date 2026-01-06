//Async and  await in Promises
//Event loop is like traffic police
function exmp() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("Task completed");
      resolve();
    }, 3000);
  });
}
// exmp()
//   .then(() => {
//     console.log("Promise Fulfilled");
//   })
//   .catch(() => {
//     console.log("Promise failed");
//   });  
// Insted of using this we are writing below by using async and await
// listen javascript exmp is a function inside which i have promise and inside which which we
//have a asynchronous code this will take time you do one thing you wait for this function for execution
//Whenever inside a function you make use of keyword await compulsorly function should be declared as async
//We are telling hey javascript run is a function inside which asynchronous code executing
//Asynchronous code which we need to wait for

//Suppose i need to handle both success and failure then we need to use try and catch
// async function run() {
//   await exmp();
//   //if it is successful come to next line
//   console.log("Promise fulfilled");
// }
async function run() {
  try {
    await exmp();
    console.log("Promise fulfilled");
  } catch (error) {
    console.log("Promise failed");
  }
}

run();
//Flow of execution
//GEC will be created next EC of run created and next EC of exmp will be
//created and then EC of run is suspended and it will go to suspended state of web api (browser)
//Then inside exmp there is a promise so promise object will be created
//and inside it there is a setTimeout which will be registered into webapi
//after 3 seconds it will go to macrotaskqueue and after that event loop
//takes it and put into call stack if it is empty
//then after resolve is called then JavaScript came to know that
//there was an asynchronus function which was suspended and waiting for this particular operation to finish
//then automatically it takes it from web api and put into call stack
//then next line where it was paused from there it will execute
