//MultiDimensional Arrays
//Definition: An array that contains other arrays as its elements, allowing for the representation of data in multiple dimensions (e.g., 2D, 3D).

let arr = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

console.log("2D Array:");
console.log(arr);

//Looping through 2D array
for (let i = 0; i < arr.length; i++) {
  for (let j = 0; j < arr[i].length; j++) {
    console.log(`Element at [${i}][${j}]: ${arr[i][j]}`);
  }
}

//Three Dimensional Array
let arr3D = [
  [
    [50, 70],
    [40, 60],
  ],
  [
    [80, 90],
    [70, 100],
  ],
];

console.log("3D Array:");
console.log(arr3D);

//Looping through 3D array
for (let i = 0; i < arr3D.length; i++) {
  for (let j = 0; j < arr3D[i].length; j++) {
    for (let k = 0; k < arr3D[i][j].length; k++) {
      console.log(`Element at [${i}][${j}][${k}]: ${arr3D[i][j][k]}`);
    }
  }
}
