//Array Methods
let arr = [10, 20, 30, 40, 50];

//1.push() - Adds element at the end
arr.push(60);
console.log("After push:", arr);

//2.unshift() - Adds element at the beginning
arr.unshift(0);
console.log("After unshift:", arr);

//3.pop() - Removes element from the end
let removedEnd = arr.pop();
console.log("After pop:", arr);
console.log("Removed Element from end:", removedEnd);

//4.shift() - Removes element from the beginning
let removedStart = arr.shift();
console.log("After shift:", arr);
console.log("Removed Element from start:", removedStart);

//5.splice() - Adds/Removes elements at a specific index
//General syntax: array.splice(startIndex, deleteCount, item1, item2, ...)
//Adding elements
arr.splice(2, 0, 25, 27); //at index 2, remove 0 elements, add 25 and 27

console.log("After splice (add):", arr);

//Removing elements
let removedElements = arr.splice(3, 2); //at index 3, remove 2 elements
console.log("After splice (remove):", arr);
console.log("Removed Elements:", removedElements);

//6.Finding index of an element
//if multiple elements are present, it returns the first index
let index = arr.indexOf(30);
console.log("Index of 30:", index);

//7.Finding last index of an element
arr.push(30);   
let lastIndex = arr.lastIndexOf(30);
console.log("Last Index of 30:", lastIndex);

//8.includes() - Checks if an element is present
let hasTwenty = arr.includes(20);
console.log("Array includes 20:", hasTwenty);