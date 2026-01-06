//callback functions
function add(a,b){
    return a+b;

}
function sub(a,b){
    return a-b;
}   
function mul(a,b){
    return a*b;
}
function div(a,b){
    return a/b;
}

function calculator(a,b,callback){
    return callback(a,b);
}
let result1=calculator(10,5,add);
console.log("Addition:",result1);
let result2=calculator(10,5,sub);
console.log("Subtraction:",result2);
let result3=calculator(10,5,mul);   
console.log("Multiplication:",result3);
let result4=calculator(10,5,div);
console.log("Division:",result4);




//Example 2 of callback functions

function circleArea(radius)
{
    return Math.PI*radius*radius;
}

function squareArea(side)
{
    return side*side;
}

function equilateralTriangleArea(side)
{
    return (Math.sqrt(3)/4)*side*side;
}

function calculateArea(value,callback)
{
    return callback(value);
}
let area1=calculateArea(5,circleArea);
console.log("Area of Circle:",area1);
let area2=calculateArea(4,squareArea);  
console.log("Area of Square:",area2);
let area3=calculateArea(6,equilateralTriangleArea);
console.log("Area of Equilateral Triangle:",area3);