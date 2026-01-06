//Data Type: Number
let a=5;
console.log(a);
console.log(typeof a);
let b=1/0;
console.log(b);
console.log(typeof b);
let d=-1/0;
console.log(d);
console.log(typeof d);
let c=NaN;
console.log(c);
console.log(typeof c);
let e="hello"/2;
console.log(e);
console.log(typeof e);
let f=2.5;
console.log(f);
console.log(typeof f);
//Data Type: BigInt
let g=9007199254740991;
console.log(g);
console.log(typeof g);
//to define a BigInt, append 'n' to the end of the number and it is not applicable for decimal values
//we can't use BigInt with Number type directly in operations
let h=-9007199254740991n;
console.log(h);
console.log(typeof h);
//Data Type: String
let str1="Hello World";
console.log(str1);
console.log(typeof str1);
//Data Type: Boolean
let bool1=true;
console.log(bool1);
console.log(typeof bool1);
//Data Type: Undefined
let undef;
console.log(undef);
console.log(typeof undef);
//Type conversion
//number to string
let num=123;
console.log(num);
console.log(typeof num);
let str2=String(num);
console.log(str2);
console.log(typeof str2);
//boolean to string
let bool2=false;
console.log(bool2);
console.log(typeof bool2);
let str3=String(bool2);
console.log(str3);
console.log(typeof str3);
//string to number
let str4="456";
console.log(str4);      
console.log(typeof str4);
let num2=Number(str4);
console.log(num2);
console.log(typeof num2);
//parseInt and parseFloat
let str5="123Tap";
console.log(str5);
console.log(typeof str5);
let num3=parseInt(str5);
console.log(num3);
console.log(typeof num3);
let str6="Tap123";
console.log(str6);
console.log(typeof str6);
let num4=parseInt(str6);
console.log(num4);
console.log(typeof num4);
let str7=" 123Tap";
console.log(str7);
console.log(typeof str7);
let num5=parseInt(str7);    
console.log(num5);
console.log(typeof num5);
let str8="1 2 3";
console.log(str8);
console.log(typeof str8);
let num6=parseInt(str8);
console.log(num6);
console.log(typeof num6);
//boolean to number
let bool3=true;
console.log(bool3);
console.log(typeof bool3);
let num7=Number(bool3);
console.log(num7);
console.log(typeof num7);
//number to boolean
let num8=0;
console.log(num8);
console.log(typeof num8);
let bool4=Boolean(num8);
console.log(bool4);
console.log(typeof bool4);
let num9=5;
console.log(num9);
console.log(typeof num9);
let bool5=Boolean(num9);
console.log(bool5);
console.log(typeof bool5);
//string to boolean
let str9="";
console.log(str9);
console.log(typeof str9);
let bool6=Boolean(str9);
console.log(bool6);
let n=[];
console.log(n);
console.log(typeof n);
let boolean9=Boolean(n);
console.log(boolean9);
console.log(typeof boolean9);
let str10="Hello";
console.log(str10);
console.log(typeof str10);
let bool7=Boolean(str10);
console.log(bool7);
console.log(typeof bool7);

//Comparison Operaters
let x=5;
console.log(x==5);
console.log(x==="5");
console.log(x!=3);
console.log(x!=="5");

console.log(5=="5");

// All rare cases of type coercion in comparison
console.log(0==false);//true
console.log(0==="false");//false
console.log(""==false);//true
console.log(""==="false");//false
console.log(null==undefined);//true
console.log(null===undefined);//false
console.log(" \t\n"==0);//true
console.log(" \t\n"===0);//false
console.log("2" > 1);//true
console.log("01" == 1);//true
console.log("3" < 2);//false
console.log("4" === 4);//false
console.log(false == "0");//true
console.log(false === "0");//false
console.log(null >= 0);//true
console.log(undefined <= 0); //false   
console.log(undefined > 0);//   false
console.log(NaN == NaN);    //false
console.log(NaN === NaN);//false
console.log(isNaN(NaN));//true
console.log(isNaN("Hello"));//true
console.log(isNaN("123"));//false
console.log(isNaN(undefined));//true
console.log(isNaN({}));//true
console.log(NaN !== NaN);//true
console.log(Object.is(NaN, NaN));//true
console.log(Object.is(0, -0));//false
console.log(Object.is(0, 0));//true
