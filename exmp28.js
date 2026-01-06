//What are Promises in JavaScript?
//Promises are objects
//Whenver we are creating objects of promises we must give a function as an argument to the Promise constructor
//This function itself takes two functions as arguments these two functions are by convention named as resolve and reject
//When the asynchronous operation is completed successfully we call the resolve function
//Inside promise object we have state which can be pending , fulfilled an unfullfilled(rejected)
//Initially when promise is created its state is pending
//When we call resolve function the state of promise changes to fulfilled
//When we call reject function the state of promise changes to rejected
//Function passed to Promise constructor is called executor function
//To change the state of promise from pending to fulfilled we call resolve function
//To change the state of promise from pending to rejected we call reject function
//First and formost we need to pass resolve and reject functions as parameters to the executor function
//These functions are provided by JavaScript engine internally
//We just need to call these functions based on the result of asynchronous operation
//We need to provide a message in the resolve and reject functions other wise it will be undefined

let prm = new Promise((resolve, reject) => {
  console.log("Inside Promise executor function");
  //this function is executed immediately when promise is created
  //but why this function is executed immediately because promise constructor calls this function internally
  reject("Promise rejected"); //changing state from pending to rejected
});
// console.log("Promise object created:", prm);
//Whatever we passing data in reject or resolve it can be accesssed outside using then and catch methods
//then method is used to handle fulfilled state of promise
//catch method is used to handle rejected state of promise
// prm.then((data) => {
//   console.log("Inside then method:", data);
// });
// prm.catch((err) => {
//   console.log("Inside catch method:", err);
// });
//Writing both then and catch methods
prm
  .then((data) => {
    console.log("Inside then method:", data);
  })
  .catch((err) => {
    console.log("Inside catch method:", err);
  });
