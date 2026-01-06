//HTTP is a communication protocol which computers used to communicate with each other  via the interet
//fetch takes two parameters
//one url and another one options
//options is object

//Get the data from the server
let data = await fetch("https://api.restful-api.dev/objects", {
  method: "GET",
});
let text = await data.json();
console.log(text);

// Go and type rest api for free in chrome

//Post the data into server means save
//Here we need to send request body how it looks like
//method
//Headers ---  Content Type-what type of data we are going to send example json --- application/json
//Accept -- What type of data we are going to accept -- example json --- application/json
//Authorization -- when two computers are communicating we need some security we have username and password here
//User-agent -- Information about our computer -- which browser , which os
//Finally Body Where we are sending actual data in the foramt of JSON but it should be in string  "JSON"

async function testRestAPI() {
  let exmp = {
    name: "Apple MacBook Pro 16",
    data: {
      year: 2019,
      price: 1849.99,
      "CPU model": "Intel Core i9",
      "Hard disk size": "1 TB",
    },
  };

  let data1 = await fetch("https://api.restful-api.dev/objects", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(exmp),
  });
  let text1 = await data1.json();
  console.log(text1);
}
testRestAPI();

let data2 = await fetch("https://api.restful-api.dev/objects/6", {
  method: "DELETE",
});
let text2 = await data2.json();
console.log(text2);
