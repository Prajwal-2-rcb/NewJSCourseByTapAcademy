//Deep Copy example in JavaScript

let originalArray = [[1, 2], [3, 4]];;
console.log("Original Array:", originalArray);
// Creating a deep copy using structuredClone
let deepCopyArray = structuredClone(originalArray);
console.log("Deep Copy of Original Array:", deepCopyArray);

// Modifying original array
originalArray[0].push(5);
console.log("After modifying Original Array:");
console.log("Original Array:", originalArray);
console.log("Deep Copy Array:", deepCopyArray); // deepCopyArray remains unaffected


//Array of objects shallow copy vs deep copy
let objArray=[{a:1}, {b:2}];
console.log("Original Object Array:", objArray);
// Shallow copy using spread operator
let shallowCopyObjArray=[...objArray];
console.log("Shallow Copy of Object Array:", shallowCopyObjArray);
// Modifying original array
objArray[0].a=10;
console.log("After modifying Original Object Array:");
console.log("Original Object Array:", objArray);
console.log("Shallow Copy Object Array:", shallowCopyObjArray); // shallowCopyObjArray is affected because it references the same objects

// Deep copy using structuredClone
let deepCopyObjArray=structuredClone(objArray);
console.log("Deep Copy of Object Array:", deepCopyObjArray);

// Modifying original array
objArray[1].b=20;
console.log("After modifying Original Object Array again:");
console.log("Original Object Array:", objArray);
console.log("Deep Copy Object Array:", deepCopyObjArray); // deepCopyObjArray remains unaffected