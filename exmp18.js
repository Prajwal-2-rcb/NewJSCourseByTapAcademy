//Shallow copy and deep copy example in JavaScript

// Shallow Copy Example
//Two objetcs are created, ar1 and shallowCopy. The shallowCopy is created using the spread operator which creates a new array with the same elements as ar1. However, if ar1 contained objects or arrays as elements, the references to those objects would be copied, not the objects themselves.
//Whatever changes made to original array ar1 will not affect the shallowCopy and vice versa.
let ar1 = [1, 2, 3, 4, 5];
console.log("Original Array ar1:", ar1);
let shallowCopy = [...ar1]; // Using spread operator for shallow copy
console.log("Shallow Copy of ar1:", shallowCopy);

// Modifying original array
ar1.push(6);
console.log("After modifying ar1:");
console.log("ar1:", ar1);
console.log("shallowCopy:", shallowCopy);



//Shallow copy using slice
let ar2 = [10, 20, 30, 40, 50];
console.log("Original Array ar2:", ar2);
let shallowCopy2 = ar2.slice(); // Using slice for shallow copy
console.log("Shallow Copy of ar2:", shallowCopy2);
// Modifying original array
ar2.pop();
console.log("After modifying ar2:");
console.log("ar2:", ar2);
console.log("shallowCopy2:", shallowCopy2);


//Shallow copy in two dimensional array
let arr3 = [[1, 2], [3, 4]];
console.log("Original 2D Array arr3:", arr3);
let shallowCopy3 = [...arr3];

console.log("Shallow Copy of arr3:", shallowCopy3);
// Modifying original array
arr3[0].push(5);
console.log("After modifying arr3:");
console.log("arr3:", arr3);
console.log("shallowCopy3:", shallowCopy3); // Note that shallowCopy3 is affected because it references the same inner arrays

//By using shallow copy we can copy only addresses of inner objects or arrays, not the actual inner objects or arrays themselves.
//So Deep Copy is needed to create a copy of inner objects or arrays as well.