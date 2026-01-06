//Some 
//returns true if at least one element satisfies the condition
let marks=[45,67,89,23,12,90,56,78,34,66];

let hasGradeA=marks.some((x)=>x>=90);

console.log("Marks:",marks);
console.log("Has Grade A (>=90):",hasGradeA);

//Every
//returns true if all elements satisfy the condition
let allPassed=marks.every((x)=>x>=12);
console.log("All students passed (>=12):",allPassed);

//Find 
//returns the first element that satisfies the condition
let findFirstHighMark=marks.find((x)=>x>80);
console.log("First mark greater than 80:",findFirstHighMark);

//FindIndex
//returns the index of the first element that satisfies the condition
let findIndexLowMark=marks.findIndex((x)=>x<20);
console.log("Index of first mark less than 20:",findIndexLowMark);

//sort 
//sorts the array in ascending order by default
let fruits=["Banana","Apple","Mango","Orange"];
console.log("Fruits before sorting:",fruits);
fruits.sort();
console.log("Fruits after sorting:",fruits);
