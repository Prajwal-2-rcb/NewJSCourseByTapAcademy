//String methods and properties

let userInput=" Alice Johnson  |  ALICE@example.COM  |  JavaScript Developer and Coffee enthusiast. I love JavaScript  ";

let parts=userInput.split("|");
console.log("Parts after split:", parts);

let name=parts[0].trim();
console.log(name);
console.log(parts[0]);

//Convert email to lowercase
let email=parts[1].trim().toLowerCase();
console.log(email);

//includes method
let bio=parts[2].trim();
if(bio.includes("JavaScript")){
    console.log("Bio mentions JavaScript");
}


//index and lastIndexOf
let firstIndex=bio.indexOf("JavaScript");
console.log("First index of JavaScript in bio:", firstIndex);
let lastIndex=bio.lastIndexOf("JavaScript");
console.log("Last index of JavaScript in bio:", lastIndex);

//replace method and assign the result back to bio
//it replaces only first occurrence
bio=bio.replace("Coffee","tea");
console.log("Updated bio:", bio);

//Replace all using replaceAll
bio=bio.replaceAll("JavaScript","JS");
console.log("Bio after replaceAll:", bio);

//Slice method general structure string.slice(startIndex, endIndex)
console.log(bio.slice(0,bio.indexOf("and"))); //slices from 0 to index of 'and'

//length property
console.log("Length of bio:", bio.length);

//check email or not
console.log("Is email valid?", email.includes("@") && email.endsWith(".com"));

//Repeat method
let separator="-".repeat(30);

//Template literals
let profile=`
${separator}
Name: ${name}
Email: ${email}
Bio: ${bio}
Length of Bio: ${bio.length}
${separator}`

;

console.log("User Profile:\n", profile);