//Social Meadia Example before going to Promises and async await
function loadDashBoard(id, callback) {
  let error;//undefined means no error because undefined is falsy value
  setTimeout(() => {
    if (error) {
      return callback(error);
    }
    console.log("Fetching user data....");
    setTimeout(() => {
      if (error) {
        return callback(error);
      }
      console.log("Fetching userfriends list....");
      setTimeout(() => {
        if (error) {
          return callback(error);
        }
        console.log("Fetching user posts....");
        setTimeout(() => {
          if (error) {
            return callback(error);
          }
          console.log("Fetching user comments....");
        }, 2000);
      }, 2000);
    }, 2000);
  }, 2000);
}
//What is the problem here?
//This is callback hell or pyramid of doom
//How to avoid this callback hell?
//We can avoid this callback hell using Promises and async await
//We will see this in next examples
function errorHandler(err) {
  console.log("Error occurred: " + err);
}
console.log("Start loading dashboard...");
loadDashBoard(1, errorHandler);

