
// Given an array of 5 test scores [85, 92, 78, 96, 88] , calculate the total and average score using a for
// loop:
// Loop through each score in the array
// Add each score to a running total
// After the loop, divide total by number of tests
// Display: "Total: 439, Average: 87.8"


// let score = [85, 92, 78, 96, 88];

// let total = 0;

// for (let i = 0; i > score.length; i++) {

//   total += score[i]; };

// let average = total / score.length;

// console.log("Total:", total, ", Average:", avg);



// Task 2: Shopping Cart Total
// You have a shopping cart with items and prices [12.99, 8.50, 25.00, 4.75, 15.25] . Calculate the total cost:
// Use a for loop to iterate through each price
// Add each price to a running total
// Apply 8% tax to the final total
// Display: "Subtotal: $66.49, Tax: $5.32, Total: $71.81


// let items = [12.99, 8.50, 25.00, 4.75, 15.25];

// let subtotal = 0 ; 

// for( let i = 0; i < items.length ; i++  ){

//   subtotal += items[i];
// };

// let tex = subtotal * 0.08;

// let total = subtotal + tex;

// console.log("Subtotal:", subtotal.toFixed(2)  , " TAX : ", tex.toFixed(2), " Total", total.toFixed(2)   );



// Task 3: Multiplication Table Generator
// Given a number (e.g., 7), create its multiplication table from 1 to 10:
// Use a for loop from 1 to 10
// Multiply the given number by each loop counter
// Display each result: "7 x 1 = 7", "7 x 2 = 14", etc.
// Show all 10 multiplication results

// let number = 7;

// for(let i = 1; i < 10; i++){

//   console.log( i * number    );
  

// }



// Task 4: Password Strength Checker
// Given a password string, analyze its strength by counting different character types:
// Loop through each character in the password
// Count uppercase letters, lowercase letters, numbers, and special characters
// Based on counts, determine strength: "Weak", "Medium", "Strong", "Very Strong"
// Display the counts and overall strength rating



// let password = "AccjoijhjogfDDDDDDDD125@";

// let upper  = 0;
// let lower = 0;
// let number = 0;
// let special = 0;


// for(let i = 0; i < password.length; i++){   


//   let char = password[i];

//   if (char >= "A" && char <= "Z") {
//         upper++;
//     } else if (char >= "a" && char <= "z") {
//         lower++;
//     }else if( char >= "0" && char <= "9"){
//       number++

//     }else{
//       special++

//     }
// }

// let strength = "";

// if (password.length < 6 || (upper === 0 && number === 0)) {
//     strength = "Weak";
// } else if (upper > 0 && lower > 0 && number > 0 && special === 0) {
//     strength = "Medium";
// } else if (upper > 0 && lower > 0 && number > 0 && special > 0 && password.length >= 8) {
//     strength = "Strong";
// } else if (upper > 1 && lower > 1 && number > 1 && special > 1 && password.length >= 12) {
//     strength = "Very Strong";
// } else {
//     strength = "Medium";
// }

// console.log("Uppercase:", upper);
// console.log("Lowercase:", lower);
// console.log("Numbers:", number);
// console.log("Special Characters:", special);
// console.log("Strength:", strength);



// Task 5: Student Attendance Tracker
// Given an array of attendance records ["Present", "Absent", "Present", "Late", "Present"] for 5 days:
// Loop through each day's record
// Count present days, absent days, and late days
// Calculate attendance percentage (Present + Late = attended)
// Display: "Present: 3, Absent: 1, Late: 1, Attendance: 80%"



// let records =  ["Present", "Absent", "Present", "Late", "Present" , "Late"];

// let present = 0;
// let absent = 0;
// let late = 0;

// for(let i =0 ; i < records.length; i++){

//   let day = records[i];

//   if (day=== "Present") {
//     present++;
    
//   }else if( day === "Absent"){
//     absent++;

//   }
  
//   else if(day === "Late"){
//     late++;
//   }

// }
// let attended = present + late;

// let percentage = (attended / records.length) * 100;

// console.log("Present:", present);
// console.log("Absent:", absent);
// console.log("Late:", late);
// console.log("Attendance:", percentage.toFixed(0) + "%");


// Task 6: Temperature Converter
// Given an array of Celsius temperatures [0, 15, 25, 30, 35] , convert each to Fahrenheit:
// Loop through each Celsius temperature
// Convert using formula: F = (C × 9/5) + 32
// Store results in a new array or display each conversion
// Show: "0°C = 32°F", "15°C = 59°F", etc.

// let celsius =  [0, 15, 25, 30, 35]; 

// for( let i = 0; i < celsius.length; i++){

//   let c = celsius[i]
//   let f =  (c * 9 / 5) + 32;

//   console.log( ` ${c}c = ${f}f    `    );
  
// }


// let fahr = [77, 86, 95,  59, 32]


// for(let x =0; x< fahr.length; x++  ){

//     let f = fahr[x];
//     let c = (f - 32) * 5 / 9;
//     console.log( ` ${f}f = ${c}c    `    );

// }


// Task 7: Inventory Stock Check
// Given product quantities [5, 0, 12, 3, 0, 8] , identify stock status:
// Loop through each product quantity
// Categorize: Out of Stock (0), Low Stock (1-5), In Stock (6+)
// Count items in each category
// Display: "Out of Stock: 2 items, Low Stock: 2 items, In Stock: 2 items"


// let product = [5, 0, 12, 3, 0, 8];
// let stock_Out = 0;
// let stock_Lowe = 0;
// let stock_in = 0;

// for(let i=0; i< product.length ; i++){

//     let q = product[i];
//     if (q===0) {

//         stock_Out++
        
//     }else if ( q >=1 && q <= 5  ){

//     stock_Lowe++

//     }else if ( q >=6  ){

//     stock_in++

// }
// }
// console.log(
  
//   ` Out of stock: ${stock_Out}items, Low Stock: ${stock_Lowe}items, stock In: ${stock_in}     `
  
  
// );

// WHILE LOOP SCENARIOS
// Task 8: ATM Withdrawal Simulator
// Starting with account balance of $500, simulate withdrawals:
// Keep asking for withdrawal amounts while balance > 0
// Each withdrawal reduces the balance
// Stop when balance reaches 0 or user enters 0
// Display remaining balance after each transaction
// Final message: "Account empty" or "Session ended, Balance: $X


// let balance = 500;

// while(balance > 0){

// let withdrawal = prompt("Enter Your withdrawal Balace");

// if(withdrawal === 0){

//      console.log("Session ended, Balance: $" + balance);
//         break;
// }else if ( withdrawal > balance) {
//         console.log("Insufficient funds! You have only $" + balance);
// }else {
//         balance -= withdrawal;
//         console.log("You withdrew $" + withdrawal + ". Remaining balance: $" + balance);
//     }
//     if (balance === 0) {
//         console.log("Account empty");
//         break;
//     }
// }

// Task 9: Number Guessing Game
// The computer picks a random number between 1-50, player keeps guessing:
// Continue asking for guesses while guess is incorrect
// Give hints: "Too high" or "Too low" after each wrong guess
// Count the number of attempts
// Stop when correct number is guessed
// Display: "Correct! You guessed it in X attempts"


// let secretNumber = Math.floor(Math.random() * 50) + 1;
// let guess;
// let attempts = 0;

// while (true) {

//     guess = parseInt(prompt("Guess a number between 1 and 50: "));
//     attempts++;
//      if (guess===secretNumber) {

//         console.log("Correct! You guessed it in " + attempts + " attempts.");
//         break
        
//      }else if( guess > secretNumber){

//         console.log( "  Too high! Try again."       );
        
//      }else if( guess < secretNumber){

//         console.log( "  Too Low! Try again."       );
        
//      }
// }

// Task 10: Dice Rolling Challenge
// Player rolls dice until they get three 6's in a row:
// Keep rolling dice while streak of 6's is less than 3
// Reset streak counter if any roll is not a 6
// Count total number of rolls
// Display each roll result and current streak
// Final message: "Success! Got three 6's in X total rolls


// let streak = 0;
// let totalRolls = 0;

// while (streak < 3) {
   
//     let roll = Math.floor(Math.random() * 6) + 1;
//     totalRolls++;

//     console.log(" Roll:", roll);

//     if (roll === 6) {
//         streak++;
//         console.log(" Current Streak:", streak);
//     } else {
//         streak = 0;
//         console.log(" Streak broken! Back to 0.");
//     }
// }

// console.log(" Success! Got three 6's in " + totalRolls + " total rolls.");

// Task 11: Savings Goal Tracker
// Person saves $25 each week toward a $500 goal:
// Start with $0 saved
// Keep adding $25 each week while total < $500
// Count the number of weeks
// Display weekly progress: "Week X: Saved $Y, Total: $Z"
// Final message: "Goal reached in X weeks!

// let totalSaved = 0;
// let week = 0;

// while (totalSaved < 500) {
//     week++;
//     totalSaved += 25;
//     console.log("Week " + week + ": Saved $25, Total: $" + totalSaved);
// }

// console.log(" Goal reached in " + week + " weeks!");
 

// Task 12: Password Login System
// User has 3 attempts to enter correct password "admin123":
// Keep asking for password while attempts < 3 AND password is wrong
// Count failed attempts
// Give feedback after each wrong attempt
// Stop when correct password entered or attempts exhausted
// Display: "Access granted" or "Account locked after 3 failed attempts

// let correctPassword = "admin123";
// let attempts = 0;
// let enteredPassword = "";

// while (attempts < 3 && enteredPassword !== correctPassword) {
//     enteredPassword = prompt("Enter password:");
//     attempts++;

//     if (enteredPassword === correctPassword) {
//         console.log(" Access granted");
//         break;
//     } else {
//         console.log(" Wrong password! Attempts left: " + (3 - attempts));
//     }
// }

// if (enteredPassword !== correctPassword && attempts === 3) {
//     console.log("Account locked after 3 failed attempts");
// }

// Task 13: Battery Drain Simulator
// Phone battery starts at 100% and drains 15% per hour:
// Keep draining battery while percentage > 0
// Reduce battery by 15% each hour
// Count hours passed
// Display hourly status: "Hour X: Battery at Y%"
// Final message: "Phone died after X hours

// let battery = 100;
// let hour = 0;

// while (battery > 0) {
//     hour++;
//     battery -= 15;
//     if (battery < 0) battery = 0;
//     console.log("Hour " + hour + ": Battery at " + battery + "%");
// }

// console.log(" Phone died after " + hour + " hours");

// Task 14: Population Growth Calculator
// City population of 10,000 grows 3% annually until it reaches 50,000:
// Keep calculating new population while current < 50,000
// Increase population by 3% each year
// Count the number of years
// Display yearly growth: "Year X: Population is Y"
// Final message: "Population reached 50,000+ in X years"


// let population = 10000;
// let year = 0;

// while (population < 50000) {
//     year++;
//     population += population * 0.03;
//     console.log("Year " + year + ": Population is " + Math.round(population));
// }

// console.log(" Population reached 50,000+ in " + year + " years");


// Task 15: Menu-Driven Calculator
// Display calculator menu until user chooses to exit:
// Keep showing menu while user doesn't select "Exit"
// Options: 1-Add, 2-Subtract, 3-Multiply, 4-Divide, 5-Exit
// Perform selected operation with two numbers
// Display result and return to menu
// Stop only when user selects option 


// let choice;

// while (choice !== 5) {
//     choice = parseInt(prompt("1-Add\n2-Subtract\n3-Multiply\n4-Divide\n5-Exit\nChoose an option:"));

//     if (choice >= 1 && choice <= 4) {
//         let num1 = parseFloat(prompt("Enter first number:"));
//         let num2 = parseFloat(prompt("Enter second number:"));
//         let result;

//         if (choice === 1) result = num1 + num2;
//         else if (choice === 2) result = num1 - num2;
//         else if (choice === 3) result = num1 * num2;
//         else if (choice === 4) result = num2 !== 0 ? num1 / num2 : "Cannot divide by 0";

//         console.log("Result:", result);
//     } 
//     else if (choice === 5) {
//         console.log(" Exiting calculator...");
//     } 
//     else {
//         console.log(" Invalid option. Try again!");
//     }
// }
