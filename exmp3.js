//pattern programming using loops examples
//pattern1
//*****
let row = "";
for (let i = 1; i <= 5; i++) {
  row = row + "*";
}
console.log(row);

//pattern2
/*
 *****
 *****
 *****
 *****
 *****
 */

let row1;
for (let i = 1; i <= 5; i++) {
  row1 = "";
  for (let j = 1; j <= 5; j++) {
    row1 = row1 + "*";
  }
  console.log(row1);
}

//pattern3
/*
 *****
 *   *
 *   *
 *   *
 *   *
 *****
 */

let row2;
let n = 5;
for (let i = 0; i < n; i++) {
  row2 = "";

  for (let j = 0; j < n; j++) {
    if (i == 0 || i == n - 1 || j == 0 || j == n - 1) {
      row2 = row2 + "*";
    } else {
      row2 = row2 + " ";
    }
  }
  console.log(row2);
}

//pattern4

let row3;
let m = 16;
for (let i = 0; i < m; i++) {
  row3 = "";

  for (let j = 0; j < m; j++) {
    if (
      i == 0 ||
      i == m - 1 ||
      j == 0 ||
      j == m - 1 ||
      j == Math.floor(m / 2) ||
      i == Math.floor(m / 2) ||
      i == j ||
      i + j == m - 1||
      i+j==Math.floor(m/2)||
      i-j==Math.floor(m/2)||
      i+j==(m-1)+Math.floor(m/2)||
      j-i==Math.floor(m/2)
    ) {
      row3 = row3 + "*";
    } else {
      row3 = row3 + " ";
    }
  }
  console.log(row3);
}
