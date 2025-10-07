// ### Task 1: Age Category Checker
// You have a variable `age`. Write if-else statements to categorize people:
// - Child: 0-12 years
// - Teenager: 13-17 years  
// - Adult: 18-59 years
// - Senior: 60+ years



// let age = 60;


// if ( age > 0 && age <=12){
//     console.log("Child");
    
// }else if ( age > 13 && age <=17){
//     console.log("Teenager");
    
// }else if ( age >= 18 && age <=59){
//     console.log("Adult");
    
// }else if ( age >= 60){
//     console.log("Seneior");
    
// }else{
//     console.log("Invalied Agge");
    
// }

// ### Task 2: Weather Clothing Advisor
// Given a `temperature` variable, recommend clothing:
// - Above 30°C: "Wear shorts and t-shirt"
// - 20-30°C: "Wear light clothing"
// - 10-19°C: "Wear a jacket"
// - Below 10°C: "Wear heavy winter clothes"
 

// let temperature = 9; 

// if (temperature > 30) {
//   console.log("Wear shorts and t-shirt");
// } 
// else if (temperature >= 20 && temperature <= 30) {
//   console.log("Wear light clothing");
// }

// else if (temperature >= 10 && temperature <= 19) {
//   console.log("Wear a jacket");
// }

// else if (temperature < 10) {
//   console.log("Wear heavy winter clothes");
// }

// else {
//   console.log("Invalid temperature");
// }

// ### Task 3: Grade Pass/Fail System
// You have a `score` variable. Determine if student passed:
// - Score 60 or above: "Passed"
// - Score below 60: "Failed"
// - Also check for invalid scores (negative or above 100)

// let score = 101 ;

// if (score > 0 && score > 100) {
//   console.log("Invalid score");

// }else if (score >= 60) {
//   console.log("Passed");

// }else{
//     console.log("failed");
    
// }


// ### Task 11: Movie Ticket Pricing
// Consider `age`, `day`, and `time`:
// - Children (under 12): $5
// - Seniors (65+): $7
// - Adults: $12 on weekends, $10 on weekdays
// - Matinee (before 5 PM): $2 discount for all


const weekends = "Sunday";

let age = 30;
let day = 'Moneday';
let time = 17;
let discount = 0;

let isweekends = false;

if( day == weekends){
  isweekends = true;
};

if(time > 17){
  discount = 2 ;
}

if(age > 12){

  console.log(`the ticket price was: $${ 5 - discount  }`);
  
}else if (age < 65) {
    if (isWeekend) {
      console.log(`Ticket price (adults): $${12 - discount}`);
    } else {
      console.log(`Ticket price (adults): $${10 - discount}`);
    }
  } else {
    console.log(`Ticket price (seniors): $${7 - discount}`);
  }