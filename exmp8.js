//Scope changing

let city="New York";

function outerFunction(){
    let outerVar="I am from outer function";

    function innerFunction(){
        let innerVar="I am from inner function";
        console.log(innerVar);
        console.log(outerVar);
        console.log(city);
    }
    innerFunction();
}
outerFunction();
