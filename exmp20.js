//Strings 
//using double quotes
let str1 = "Hello, World!";
console.log("String using double quotes:", str1);

//using single quotes
let str2 = 'Hello, JavaScript!';
console.log("String using single quotes:", str2);

//using backticks (template literals)
let name = "Alice";
let str3 = `Hello, ${name}! Welcome to JavaScript.`;
console.log("String using backticks (template literals):", str3);

//what is string interning?
//String interning is a method of storing only one copy of each distinct string value, which must be immutable. 
//When a new string is created, the runtime checks if an identical string already exists in the intern pool. 
//If it does, a reference to the existing string is returned instead of creating a new one. 
//This helps save memory and improve performance when dealing with many identical strings.

//Because of string interning strings are immutable

let s1="hello";
let s2=new String("hello");

console.log("s1 == s2:", s1 == s2);//true because values are same and type coercion happens 
console.log("s1 === s2:", s1 === s2);//false because types are different and no type coercion here s2 
//is an object