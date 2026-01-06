//Hoisting Example
console.log(greet()); // Output: "Hello, World!"
function greet() {
  return "Hello, World!";
}

//Types of Scope in JavaScript
//1. Global Scope
let globalVar = "I am a global variable";
function checkGlobalScope() {
  console.log(globalVar); // Accessible here
}
checkGlobalScope();
console.log(globalVar); // Accessible here

//2. Local Scope
function checkLocalScope() {
  let localVar = "I am a local variable";
  console.log(localVar); // Accessible here
}
checkLocalScope();
// console.log(localVar); // Unaccessible here, would throw an error

//3. Block Scope
if (true) {
  let blockVar = "I am a block-scoped variable";
  console.log(blockVar); // Accessible here
}
// console.log(blockVar); // Unaccessible here, would throw an error

//4. Function Scope
function checkFunctionScope() {
  let functionVar = "I am a function-scoped variable";
  console.log(functionVar); // Accessible here
}
checkFunctionScope();
// console.log(functionVar); // Unaccessible here, would throw an error

//Block Scope with var
if (true) {
  var blockVarVar = "I am a var variable";
  console.log(blockVarVar); // Accessible here
}
console.log(blockVarVar); // Accessible here due to var not being block-scoped