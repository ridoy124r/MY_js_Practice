// 1. Student Grade Analyzer
// Scenario: Analyze student scores to assign grades, calculate the class average, and count the passes.
// Example Data (Array of Objects):
// [
//   { name: "Alice", score: 88, class: "Math" },
//   { name: "Bob", score: 52, class: "Math" },
//   { name: "Charlie", score: 95, class: "Math" },
//   { name: "Diana", score: 71, class: "Math" }
// ]

// Conditions to Use:
// forEach: Iterate over the students to sum scores and assign grades.
// if/else: Determine the letter grade (e.g., A: ≥90, B: ≥80, C: ≥70, Fail: <60).
// for or while: Loop over the data again to count how many students scored ≥70.



// const students = [  { name: "Alice", score: 88, class: "Math" }, 
//     { name: "Bob", score: 52, class: "Math" },

//   { name: "Charlie", score: 95, class: "Math" },

//    { name: "Diana", score: 71, class: "Math" },
//  ]


//  let totalScore = 0; 

//  students.forEach( student => {

//     totalScore+= student.score;

//     if(student.score >= 90){

//         student.grade = "A";
//     }else if (student.score >= 80) {
//        student.grade = "B";
//     }else if (student.score >= 70) {
//        student.grade = "C";
//     }else {
//     student.grade = "Fail";
//   }

//  } );

//  let classAvarege = totalScore / students.score

// let passCount = 0;

// for(let i = 0; i > students.length; i++ ){

//  if ( students[i].score >= 70   ) {
//      passCount++;
//  }

// };


// console.log("Students with Grades:");

// students.forEach(s => console.log(`${s.name}: ${s.score} => ${s.grade}`));

// console.log(`Class Average: ${classAvarege.toFixed(2)}`);
// console.log(`Number of students passed (score >= 70): ${passCount}`);


// 2. Inventory Management System
// Scenario: Check product stock levels and list low-stock items.
// Example Data (Array of Objects):
// [
//   { id: 101, name: "Laptop", price: 1200, stock: 5 },
//   { id: 102, name: "Mouse", price: 25, stock: 0 },
//   { id: 103, name: "Keyboard", price: 75, stock: 12 },
//   { id: 104, name: "Monitor", price: 300, stock: 1 }
// ]

// Conditions to Use:
// forEach: Iterate and print all product names and their stock.
// if/else: Check if stock === 0 (out of stock) or stock < 5 (low stock).


// const products = [
//   { id: 101, name: "Laptop", price: 1200, stock: 5 },
//   { id: 102, name: "Mouse", price: 25, stock: 0 },
//   { id: 103, name: "Keyboard", price: 75, stock: 12 },
//   { id: 104, name: "Monitor", price: 300, stock: 1 }
// ];

// products.forEach( product =>{ 

//   console.log(  ` Product: ${product.name}  Stock: ${product.stock}      `   );

//   if(  product.stock === 0    ){

//     console.log(   " out of stock ");
    
//   }else if(   product.stock < 5  ){

//     console.log( " low stock   "  );
    
//   }else{
//     console.log("Stock In ");
    
//   }

//  console.log('----------------------');

// });


// 3. User Profile Filter
// Scenario: Filter users based on age and active status and then list their names.
// Example Data (Array of Objects):
// [
//   { name: "Ella", age: 24, isActive: true },
//   { name: "Frank", age: 35, isActive: true },
//   { name: "Grace", age: 29, isActive: false },
//   { name: "Henry", age: 41, isActive: true }
// ]

// Conditions to Use:
// forEach: Iterate over the users to perform checks.
// if/else: Select users where isActive is true AND age is less than 30.
// for: Loop over a new array containing only the filtered user names.


// const users = [
//   { name: "Ella", age: 24, isActive: true },
//   { name: "Frank", age: 35, isActive: true },
//  { name: "Grace", age: 29, isActive: false },
//   { name: "Henry", age: 41, isActive: true }
  
// ];


// let filteredNames = [ ];

// users.forEach( user =>  {


// if(user.isActive && user.age < 30 ){


//     filteredNames.push(user.name);
// }

// }   );

// for ( let i =0; i < filteredNames.length; i++   ) {


// console.log(filteredNames[i]);
  
// }


// 4. Recipe Ingredient Calculator
// Scenario: Analyze recipe ingredients to see if you have enough on hand.
// Example Data (Object containing an Array):
// {
//   recipeName: "Pancakes",
//   servings: 4,
//   ingredients: [
//     { name: "Flour", quantity: 200, unit: "g", onHand: 150 },
//     { name: "Milk", quantity: 300, unit: "ml", onHand: 500 },
//     { name: "Egg", quantity: 2, unit: "count", onHand: 1 }
//   ]
// }

// Conditions to Use:
// for: Loop through the ingredients array to check supply levels.
// if/else: Determine if onHand is less than quantity (missing ingredients).
// forEach: Loop through the ingredients array to print a formatted list of all items needed.



// const recipe = {
//   recipeName: "Pancakes",
//   servings: 4,
//   ingredients: [
//     { name: "Flour", quantity: 200, unit: "g", onHand: 150 },
//     { name: "Milk", quantity: 300, unit: "ml", onHand: 500 },
//     { name: "Egg", quantity: 2, unit: "count", onHand: 1 }
//   ]
// };

// for (let i = 0; i < recipe.ingredients.length; i++) {
//   const ingredient = recipe.ingredients[i];
//   if (ingredient.onHand < ingredient.quantity) {
//     ingredient.status = "Missing";
//   } else {
//     ingredient.status = "Available";
//   }
// }


// console.log(`Recipe: ${recipe.recipeName}`);
// console.log(`Servings: ${recipe.servings}`);
// console.log("Ingredients needed:");

// recipe.ingredients.forEach(item => {
//   console.log(
//     `${item.name}: ${item.quantity}${item.unit} (On Hand: ${item.onHand}) - ${item.status}`
//   );
// });



// . Bookstore Search
// Scenario: Find books published before a certain year and summarize the collection.
// Example Data (Array of Objects):
// [
//   { title: "Novel A", author: "X. Y.", genre: "Fiction", year: 2010 },
//   { title: "Tech B", author: "A. B.", genre: "Non-Fiction", year: 1998 },
//   { title: "Poetry C", author: "J. K.", genre: "Poetry", year: 2005 },
//   { title: "Old Manual", author: "S. T.", genre: "Reference", year: 1985 }
// ]

// Conditions to Use:
// while: Loop until you've found the first three books published before 2000.
// if/else: Check if year is less than 2000.
// forEach: Iterate over the entire array and print the title and author of every book.

// const books = [
//   { title: "Novel A", author: "X. Y.", genre: "Fiction", year: 2010 },
//   { title: "Tech B", author: "A. B.", genre: "Non-Fiction", year: 1998 },
//   { title: "Poetry C", author: "J. K.", genre: "Poetry", year: 2005 },
//   { title: "Old Manual", author: "S. T.", genre: "Reference", year: 1985 }
// ];


// let oldBooks = [];
// let index = 0;

// while (oldBooks.length < 3 && index < books.length) {
//   if (books[index].year < 2000) {
//     oldBooks.push(books[index]);
//   }
//   index++;
// }


// console.log("First three books published before 2000:");
// oldBooks.forEach(book => {
//   console.log(`${book.title} by ${book.author} (${book.year})`);
// });

// console.log("----------------------------");


// console.log("All books in collection:");
// books.forEach(book => {
//   console.log(`${book.title} by ${book.author}`);
// });


// Scenario: Calculate total spending and flag individual expenses that are over budget.
// Example Data (Array of Objects):
// [
//   { date: "2024-03-01", amount: 45.50, category: "Groceries" },
//   { date: "2024-03-01", amount: 150.00, category: "Rent" },
//   { date: "2024-03-02", amount: 12.75, category: "Coffee" },
//   { date: "2024-03-03", amount: 95.00, category: "Dinner" }
// ]

// Conditions to Use:
// forEach: Calculate the total sum of all amounts.
// for: Loop through the expenses to check for high-cost items.
// if/else: Flag an expense if amount is greater than 100.00.


// 7. Voting Eligibility Check
// Scenario: Determine which voters are eligible (≥18) and process the list.
// Example Data (Array of Objects):
// [
//   { id: 1, name: "Leo", age: 19, registered: false },
//   { id: 2, name: "Mia", age: 17, registered: true },
//   { id: 3, name: "Noah", age: 30, registered: true },
//   { id: 4, name: "Olive", age: 18, registered: false }
// ]

// Conditions to Use:
// forEach: Iterate and check every voter's eligibility.
// if/else: Check if age is ≥18 AND if registered is true.
// while: Loop and print the names of voters until you encounter the first voter who is not registered.


// const voters = [
//   { id: 1, name: "Leo", age: 19, registered: false },
//   { id: 2, name: "Mia", age: 17, registered: true },
//   { id: 3, name: "Noah", age: 30, registered: true },
//   { id: 4, name: "Olive", age: 18, registered: false }
// ];

// voters.forEach(voter => {
//   if (voter.age >= 18 && voter.registered) {
//     voter.status = "Eligible to Vote";
//   } else if (voter.age >= 18 && !voter.registered) {
//     voter.status = "Needs to Register";
//   } else {
//     voter.status = "Not Eligible (Underage)";
//   }
// });


// console.log("Voter Status List:");
// voters.forEach(v => {
//   console.log(`${v.name} (${v.age}) → ${v.status}`);
// });

// console.log("\nNames until first unregistered voter:");
// let index = 0;
// while (index < voters.length) {
//   if (!voters[index].registered) {
//     console.log(`${voters[index].name} (Not Registered)`);
//     break;
//   }
//   console.log(voters[index].name);
//   index++;
// }

// Scenario: Calculate the total length of a playlist and filter out short songs.
// Example Data (Array of Objects):
// [
//   { title: "Song 1", artist: "A", durationSeconds: 180 },
//   { title: "Song 2", artist: "B", durationSeconds: 250 },
//   { title: "Song 3", artist: "C", durationSeconds: 15 },
//   { title: "Song 4", artist: "D", durationSeconds: 320 }
// ]

// Conditions to Use:
// while: Loop through the array to accumulate the total duration, stopping if the total exceeds 600 seconds.
// if/else: Check if durationSeconds is less than 60 (too short for the radio).
// forEach: Create a new array containing only the titles of songs that are longer than 150 seconds.



const playlist = [
  { title: "Song 1", artist: "A", durationSeconds: 180 },
  { title: "Song 2", artist: "B", durationSeconds: 250 },
  { title: "Song 3", artist: "C", durationSeconds: 15 },
  { title: "Song 4", artist: "D", durationSeconds: 320 },


  
  { title: "Song 5", artist: "D", durationSeconds: 320 }
];


let totalDuration = 0;
let inde = 0;

while (inde < playlist.length && totalDuration <= 600) {
  totalDuration += playlist[inde].durationSeconds;
  inde++;
}
console.log(totalDuration);


console.log(`Total playlist duration (until 600s limit): ${totalDuration} seconds`);

playlist.forEach(song => {
  if (song.durationSeconds < 60) {
    console.log(` "${song.title}" is too short for radio.`);
  } else {
    console.log(`"${song.title}" is suitable for radio.`);
  }
});


const longSongs = [];
playlist.forEach(song => {
  if (song.durationSeconds > 150) {
    longSongs.push(song.title);
  }
});

console.log("Songs longer than 150 seconds:");
console.log(longSongs);

// 0. Data Aggregator
// Scenario: Calculate the sum and average of numerical data, and find the minimum and maximum.
// Example Data (Array of Objects):
// [
//   { value: 42 },
//   { value: 15 },
//   { value: 87 },
//   { value: 22 }
// ]

// Conditions to Use:
// forEach: Iterate to calculate the total sum and count.
// for: Loop through the array to find the minimum and maximum value.
// if/else: Update the minimum/maximum variables inside the loop when a smaller/larger number is found. Store the results in a summary object (e.g., { totalSum: 166, min: 15, max: 87 }).



// const data = [
//   { value: 42 },
//   { value: 15 },
//   { value: 87 },
//   { value: 22 }
// ];


// let totalSum = 0;
// let count = 0;

// data.forEach(item => {
//   totalSum += item.value;
//   count++;
// });

// let average = totalSum / count;

// let min = data[0].value;
// let max = data[0].value;

// for (let i = 1; i < data.length; i++) {
//   if (data[i].value < min) {
//     min = data[i].value;
//   } else if (data[i].value > max) {
//     max = data[i].value;
//   }
// }


// const summary = {
//   totalSum: totalSum,
//   average: average,
//   min: min,
//   max: max
// };


// console.log(" Data Summary:");
// console.log(summary);


// 11. Ticket Validator
// Scenario: Validate tickets and separate valid ones from invalid ones.
// Example Data (Array of Objects):
// [
//   { id: "T001", destination: "Tokyo", valid: true },
//   { id: "T002", destination: "Paris", valid: false },
//   { id: "T003", destination: "London", valid: true },
//   { id: "T004", destination: "Rome", valid: true },
//   { id: "T005", destination: "Berlin", valid: false }
// ]

// Conditions to Use:
// for: Loop through the array to count how many tickets are valid.
// if/else: Check the valid status and the destination (e.g., print a special message if the destination is 'Paris' and it's valid).
// forEach: Iterate over the array to build a new array containing only the objects where valid is true.



// const tickets = [
//   { id: "T001", destination: "Tokyo", valid: true },
//   { id: "T002", destination: "Paris", valid: false },
//   { id: "T003", destination: "London", valid: true },
//   { id: "T004", destination: "Rome", valid: true },
//   { id: "T005", destination: "Berlin", valid: false }
// ];

// let validCount = 0;


// for (let i = 0; i < tickets.length; i++) {
//   if (tickets[i].valid) {
//     validCount++;
//   }

  
//   if (tickets[i].destination === "Paris") {
//     if (tickets[i].valid) {
//       console.log(` Ticket to Paris (${tickets[i].id}) is valid!`);
//     } else {
//       console.log(` Ticket to Paris (${tickets[i].id}) is invalid.`);
//     }
//   }
// }

// console.log(`Total valid tickets: ${validCount}`);

// const validTickets = [];
// tickets.forEach(ticket => {
//   if (ticket.valid) {
//     validTickets.push(ticket);
//   }
// });

// console.log("Valid Tickets:", validTickets);

// 12. Weather Report Processor
// Scenario: Analyze daily temperatures and conditions.
// Example Data (Array of Objects):
// [
//   { day: "Mon", highTemp: 28, isSunny: true },
//   { day: "Tue", highTemp: 22, isSunny: false },
//   { day: "Wed", highTemp: 31, isSunny: true },
//   { day: "Thu", highTemp: 25, isSunny: false }
// ]

// Conditions to Use:
// forEach: Iterate and print a summary of each day.
// if/else: Check if highTemp is >30 AND isSunny is true (a heatwave day).
// while: Loop until you find the first day where isSunny is false.

// const weather = [
//   { day: "Mon", highTemp: 28, isSunny: true },
//   { day: "Tue", highTemp: 22, isSunny: false },
//   { day: "Wed", highTemp: 31, isSunny: true },
//   { day: "Thu", highTemp: 25, isSunny: false }
// ];


// weather.forEach(day => {
//   console.log(`${day.day}: ${day.highTemp}°C, Sunny: ${day.isSunny}`);
  

//   if (day.highTemp > 30 && day.isSunny) {
//     console.log(`${day.day} is a heatwave day!`);
//   }
// });

// let i = 0;
// while (i < weather.length) {
//   if (!weather[i].isSunny) {
//     console.log(`🌧 First non-sunny day: ${weather[i].day}`);
//     break;
//   }
//   i++;
// }


// 13. Task Completion Checker
// Scenario: Track task status and count tasks by priority.
// Example Data (Array of Objects):
// [
//   { title: "Buy Milk", priority: "Low", completed: true },
//   { title: "Finish Report", priority: "High", completed: false },
//   { title: "Call Client", priority: "Medium", completed: false },
//   { title: "Book Flight", priority: "High", completed: true }
// ]

// Conditions to Use:
// for: Loop through the array to count the number of high-priority tasks.
// if/else: Check if priority is "High" and if completed is false.
// forEach: Create a new array of objects containing only the tasks that are not completed.




// const tasks = [
//   { title: "Buy Milk", priority: "Low", completed: true },
//   { title: "Finish Report", priority: "High", completed: false },
//   { title: "Call Client", priority: "Medium", completed: false },
//   { title: "Book Flight", priority: "High", completed: true }
// ];

// let highPriorityCount = 0;


// for (let i = 0; i < tasks.length; i++) {
//   if (tasks[i].priority === "High") {
//     highPriorityCount++;

//     if (!tasks[i].completed) {
//       console.log(`Incomplete High Priority Task: ${tasks[i].title}`);
//     }
//   }
// }

// console.log(`Total High Priority Tasks: ${highPriorityCount}`);

// const incompleteTasks = [];
// tasks.forEach(task => {
//   if (!task.completed) {
//     incompleteTasks.push(task);
//   }
// });

// console.log("Incomplete Tasks:", incompleteTasks);




// // 14. User Permissions
// Scenario: Determine a user's permissions based on their role configuration.
// Example Data (Config Object & User Array):
// // Permissions Configuration Object
// {
//   admin: ["read", "write", "delete", "manage"],
//   editor: ["read", "write"],
//   viewer: ["read"]
// }

// // User Data Array
// [
//   { name: "Sam", role: "editor" },
//   { name: "Tina", role: "admin" },
//   { name: "Max", role: "viewer" }
// ]

// Conditions to Use:
// forEach: Iterate over the User Data array.
// for: Inside the forEach, loop over the permissions array found in the Config object (using the user's role as the key).
// if/else: Check if the user's permissions array includes the action "delete".


// const permissions = {
//   admin: ["read", "write", "delete", "manage"],
//   editor: ["read", "write"],
//   viewer: ["read"]
// };

// const users = [
//   { name: "Sam", role: "editor" },
//   { name: "Tina", role: "admin" },
//   { name: "Max", role: "viewer" }
// ];

// users.forEach(user => {
//   console.log(` User: ${user.name}, Role: ${user.role}`);

//   const userPermissions = permissions[user.role];


//   for (let i = 0; i < userPermissions.length; i++) {
//     console.log(` - Permission: ${userPermissions[i]}`);
//   }

//   if (userPermissions.includes("delete")) {
//     console.log(` ${user.name} can delete items.`);
//   } else {
//     console.log(` ${user.name} cannot delete items.`);
//   }

//   console.log("-----------------------");
// });





// 15. Product Price Updater
// Scenario: Apply a 10% price increase only to products in the 'electronics' category.
// Example Data (Array of Objects):
// [
//   { id: 201, name: "Webcam", price: 50.00, category: "electronics" },
//   { id: 202, name: "Coffee Maker", price: 75.00, category: "home" },
//   { id: 203, name: "USB Drive", price: 15.00, category: "electronics" },
//   { id: 204, name: "Blender", price: 40.00, category: "home" }
// ]

// Conditions to Use:
// while: Loop until the price of the first 'electronics' item exceeds $60.00 (This forces multiple iterations of updates).
// if/else: Check if category is "electronics" and apply the price update (price ×1.10).
// forEach: Loop through the array after the updates to print the final, adjusted price for every product.


// const products = [
//   { id: 201, name: "Webcam", price: 50.00, category: "electronics" },
//   { id: 202, name: "Coffee Maker", price: 75.00, category: "home" },
//   { id: 203, name: "USB Drive", price: 15.00, category: "electronics" },
//   { id: 204, name: "Blender", price: 40.00, category: "home" }
// ];

// let index = 0;

// while (index < products.length) {
//   if (products[index].category === "electronics") {
//     products[index].price *= 1.10; 
//     if (products[index].price > 60) {
//       break;
//     }
//   }
//   index++;
// }

// products.forEach(product => {
//   console.log(`${product.name} (${product.category}) → $${product.price.toFixed(2)}`);
// });
