//Arrays 
//Collecrion of elements stored in a single variable 
//Elements can be of any data type

let arr=["Apple","Banana","Orange","Mango"];

//Accessing elements
console.log("First Element: "+arr[0]);
console.log("Second Element: "+arr[1]);


//Array of different data types
let mixedArr=[10,"Hello",true,5.5];
console.log("Mixed Array: "+mixedArr);

//Creating a Empty Array using Array constructor
let emptyArr=new Array(5);
console.log("Empty Array: "+emptyArr);
//Adding elements to the empty array
emptyArr[0]="First";
emptyArr[1]="Second";
console.log("Array after adding elements: "+emptyArr);

//Iterating through an array
for(let i=0;i<arr.length;i++){
    console.log("Element at index "+i+": "+arr[i]);
}

//Uding for...of loop
for(let x of arr)
{
    console.log("Element: "+x);
}