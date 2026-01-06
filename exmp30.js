//Promises chaining
function step1() {
  return new Promise((resolve, reject) => {
    console.log("Step1 started...");
    setTimeout(() => {
      console.log("Step1 successfull");
      resolve();
    }, 4000);
  });
}

function step2() {
  return new Promise((resolve, reject) => {
    console.log("Step2 started...");
    setTimeout(() => {
      console.log("Step2 successfull");
      resolve();
    }, 3000);
  });
}
function step3() {
  return new Promise((resolve,reject) => {
    console.log("Step3 started....");
    setTimeout(() => {
      console.log("Step3 successfull");
      resolve();
    }, 2000);
  });
}
function step4() {
  return new Promise((resolve,reject) => {
    console.log("Step4 started...");
    setTimeout(() => {
      console.log("Step4 completed");
      resolve();
    }, 1000);
  });
}

step1()
  .then(step2)
  .then(step3)
  .then(step4)
  .then(() => {
    console.log("All statements successfull");
  })
  .catch(() => {
    console.log("Promise failed");
  });
//Only one catch is enhalf it will handle all the errors if step1 funxtion is successful, then step2 and then
//step3 and then step4 and then finally all completed
//if it fails at any step then promise will be failed ..
