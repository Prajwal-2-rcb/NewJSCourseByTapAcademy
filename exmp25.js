function fun1(){
    console.log("Fun1 started execution");
    console.log("Fun1 ended execution");
}

function fun2(){
    console.log("Fun2 started execution");
    let start=Date.now(); //current time in milliseconds
    let delay=5000; //5 seconds delay 1 sec =1000 milliseconds
    let end=start+delay;
    console.log("fun2 executing.....");
    while(Date.now()<=end){
        //busy-wait loop to simulate a blocking operation
    }
    console.log("fun2 completed");
}
function fun3(){
    console.log("Fun3 started execution");
    let start=Date.now(); //current time in milliseconds
    let delay=3000; //3 seconds delay 1 sec =1000 milliseconds
    let end=start+delay;
    console.log("fun3 executing.....");
    while(Date.now()<=end){
        //busy-wait loop to simulate a blocking operation
    }
    console.log("Fun3 ended execution");
}
function fun4(){
    console.log("Fun4 started execution");
    console.log("Fun4 ended execution");
}
console.log("Starting functions...");
fun1();
setTimeout(fun2,5000); //fun2 is a long running function
//it takes two parameters first is callback function second is delay in milliseconds
//we are adding this fun2 into callback queue after 5 seconds and its execution 
// will happen when call stack is empty
setTimeout(fun3,2000); //fun3 is a long running function
//it takes two parameters first is callback function second is delay in milliseconds
//we are adding this fun3 into callback queue after 2 seconds and its execution 
// will happen when call stack is empty
fun4();
console.log("All functions completed.");