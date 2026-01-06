//Conditional Statements in JavaScript

// Example 1: Using if-else statement
let age = 20;
if(age>=18){
    console.log("You are an adult.");
}
else{
    console.log("You are a minor.");
}

//Example 2: Using if-else if-else statement
let score = 85;
if(score >= 90){
    console.log("Grade: A");
}   
else if(score >= 80){
    console.log("Grade: B");
}
else if(score >= 70){
    console.log("Grade: C");
}
else{
    console.log("Grade: F");
}
//Example 3: Using switch statement
let day = 3;    
switch(day){
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;  
    case 6:
        console.log("Saturday");
        break;
    case 7:
        console.log("Sunday");
        break;
    default:
        console.log("Invalid day");
}

//Grouping cases in switch statement
let fruit = "Banana";
switch(fruit){
    case "Apple":
    case "Banana":
        console.log("This is a common fruit.");
        break;
    case "Dragonfruit":
        console.log("This is an exotic fruit.");
        break;
    default:
        console.log("Unknown fruit.");
}

//Ternery operator
let age1=12;
let message=age1>=18?"You are an adult.":"You are a minor.";
console.log(message);
