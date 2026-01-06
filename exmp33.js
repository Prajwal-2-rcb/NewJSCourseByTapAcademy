//JSON -- JavaScript Object Notation it looks like JS objects 
//it is used for the communications between the two softwares in a standardized way 
//Two softwares send and accept the data in a json format
//and how actually they going to Communicate using the concept called API s 
const weatherDataString = "{\"location\":{\"city\":\"Bengaluru\",\"country\":\"India\",\"latitude\":12.9716,\"longitude\":77.5946},\"currentWeather\":{\"temperatureCelsius\":28,\"humidityPercent\":65,\"wind\":{\"speedKmph\":12,\"direction\":\"NE\"},\"condition\":\"Partly Cloudy\",\"visibilityKm\":10,\"pressureHpa\":1012},\"forecast\":[{\"date\":\"2025-12-13\",\"minTempC\":22,\"maxTempC\":30,\"condition\":\"Sunny\",\"chanceOfRainPercent\":10},{\"date\":\"2025-12-14\",\"minTempC\":23,\"maxTempC\":29,\"condition\":\"Cloudy\",\"chanceOfRainPercent\":30},{\"date\":\"2025-12-15\",\"minTempC\":21,\"maxTempC\":27,\"condition\":\"Rain\",\"chanceOfRainPercent\":70}],\"lastUpdated\":\"2025-12-13T18:30:00+05:30\"}";
// \"  means don't treat " as double quotes 
// "{\"location\":\"123\"}"
console.log("Response ferom API:",weatherDataString);
// As we recieve the response from the api as an string 
//We need to convert it into JavaScript Object 
let parsedData=JSON.parse(weatherDataString);
console.log("Parsed data means JS Object:\n",parsedData);
// ⚠️ Rules of JSON:
// Keys must be in double quotes
// Values can be: string, number, boolean, null, array, object
// No functions
// No comments
// No trailing commas   ,,last comma 

// A JavaScript object is:
// A real data structure in JavaScript
// Stored in memory
// Used directly in code
// ✔ Keys can be without quotes
// ✔ Can have functions
// ✔ Can have comments
// ✔ Can have undefined

// JSON is for:
// Sending data between frontend ↔ backend
// APIs
// Storing config files
// Database storage

// JavaScript objects are for:
// Business logic
// Calculations
// UI handling
// State management

// JSON is a string format for data exchange.
// JavaScript objects are live data structures used in code.

// JSON is a lightweight, language-independent text format used to exchange data, 
// whereas JavaScript objects are in-memory data structures used for application logic and 
// can include functions, comments, and more flexible syntax.


//To convert from JSON String to JS Object we use parse method
//Whereas to convert JS Object to JSON String we use stringify method


console.log(parsedData.location.city);
console.log(parsedData.forecast[0].date);

const response={
   success:true,
   message:"data recieved"
};

const jsonString=JSON.stringify(response);

console.log("Json String need to send to server",jsonString);