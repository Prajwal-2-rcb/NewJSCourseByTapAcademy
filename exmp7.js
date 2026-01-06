//Object Literal Notation

let car={
    name:"Kia Carnival",
    model:"2024",
    color:"White",
    price:8000000,
    start:function(){
        console.log(this.name+" is starting.");
    }

};



console.log("Car Name",car.name);

//pass by value
let a=10;
let b;
b=a;
console.log("Before changing values: a =",a," b =",b);
a=20;
console.log("After changing values: a =",a," b =",b);

//Pass by reference
let obj1={
    value:100
};
let obj2;
obj2=obj1;
console.log("Before changing values: obj1.value =",obj1.value," obj2.value =",obj2.value);
obj1.value=200;
console.log("After changing values: obj1.value =",obj1.value," obj2.value =",obj2.value);  


//Objects as a First Class Citizen
//1.Storing Object in a Variable
let person={
    name:"John Doe",
    age:30
};
console.log("Person Name:",person.name);



//2.Passing Object to a Function
function displayObject(obj){
    console.log("Object Name:",obj.name);
}
let c1={
    name:"Object One"
};
displayObject(c1);

//3.Returning Object from a Function
function exmp(){
    let c2={
        name:"Object Two"
    };
    return c2;
}
let returnedObj=exmp();
console.log("Returned Object Name:",returnedObj.name);


//Function as First Class Citizen because functions are also objects in JavaScript
function add(a,b){
    console.log("Sum:",a+b);
}

console.log("Function Name:",add.name);
console.log("Function Length:",add.length); //number of parameters

//Storing Function in a Variable
let sumFunction=add;
sumFunction(5,10);
console.log("Stored Function Name:",sumFunction.name);
//Passing Function to a Function


//The function collecting as input is called as higher order function
function operate(fun){
    fun(10,20);
}

//The function passed as argument is called as callback function
function sub(a,b){
    console.log("Difference:",a-b);
}
operate(sub);

