//Functions 
//Type 1

let a=10;
let b=20;
function add(){
    let c;
    c=a+b;
    console.log("Sum of "+a+" and "+b+" is: "+c);
}
add();

//Type2 

let x=10;
let y=20;
function sum(){
    let z;
    z=x+y;
    return z;
}
let res=sum();
console.log("Sum of "+x+" and "+y+" is: "+res);

//Type 3
function mul(p,q){
    let r;
    r=p*q;
    console.log("Multiplication of "+p+" and "+q+" is: "+r);
}
let m1=5;
let n1=6;
mul(m1,n1);


//Type 4
function multiply(m,n){
    let o;
    o=m*n;
    return o;
}
let a1=10;
let b1=20;
let result=multiply(a1,b1);
console.log("Multiplication of "+a1+" and "+b1+" is: "+result);