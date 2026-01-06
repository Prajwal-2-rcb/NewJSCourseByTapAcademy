//Fetch API
//Multiple software applications talk to each other
//but the one software never expose code or shares code with the other
//it will only share the data
//Go and click cat facts api there is first ninja url click on that
//and then execute this https://catfact.ninja/fact just added fact
//for multiple facts https://catfact.ninja/facts just added facts
//for breeds https://catfact.ninja/breeds just added breeds

//fetch will return promise
//fetch will execute asynchronously
//promise will be resolved or unresolved

// fetch("https://catfact.ninja/fact")
//   .then((res) => {
//     console.log(res);
//   })
//   .catch((error) => {
//     console.log("api failed");
//   });
//In response we will get raw data how to convert it into ASCII Format (English);
//We use res.text() it will fiurther return a promise

fetch("https://catfact.ninja/fact")
  .then((res) => {
    return res.text();
  })
  .then((txt) => {
    console.log("Fact", txt); //It will be in JSON
    console.log("JS Object", JSON.parse(txt)); //It will be in JS Object
  })
  .catch((error) => {
    console.log("api failed");
  });
//When url is wrong then catch will execute
//IF it reaches the server but data not get then then will execute

//To get directly JavaScript Object we use json() function
fetch("https://catfact.ninja/facts")
  .then((res) => {
    return res.json(); // Directly it will convert into JS Object
  })
  .then((txt) => {
    console.log("Fatcs", txt);
  })
  .catch(() => {
    console.log("API Failed");
  });

//Using Async and await
async function getCatFact() {
  try {
    const res = await fetch("https://catfact.ninja/facts");

    const data = await res.json();
    console.log("Response in a js object------------------\n", data);
  } catch (err) {
    console.log("API Failed", err.message);
  }
}
getCatFact();
