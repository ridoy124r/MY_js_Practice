// Task 1: Basic Function
// Scenario: Greeting App
// Description: Create a function named greetUser that takes one argument, a name, and prints a personalized greeting to the console.
// Hint: Use function greetUser(name) { ... } and console.log().
// Example: // Call the function with your name to test it

function greetUser(name = " guest") {
  console.log("Hello", name);
}
greetUser("Sheikh Ridoy");

// Task 2: Function Return
// Scenario: Simple Math
// Description: Write a function addTwoNumbers that accepts two numbers and returns their sum..
// Hint: Use the return keyword. The function should not use console.log().
// Example: let result = addTwoNumbers(15, 20);

function addTwoNumbers(a, b) {
  return a + b;
}
let result = addTwoNumbers(10, 20);

console.log(result);

// Task 3: Arrow Function
// Scenario: Quick Double
// Description: Write an arrow function named doubleNumber that takes a number and returns that number multiplied by 2.
// Hint: Use the return keyword. The function should not use console.log().
// Example: let result = addTwoNumbers(15, 20);

let doubleNumber = (number) => {
  return number * 3;
};

let results = doubleNumber(20);
console.log(results);

// Task 4: Default Parameter
// Scenario: Dinner Cost
// Description: Create calculateTotal that takes a price and an optional taxRate. Default taxRate to 0.05 (5%).
// Hint: Set the default in the signature: (price, taxRate = 0.05). Return the full total.
// Example: let total = calculateTotal(100);

function calculateTotal(price, texRate = 0.05) {
  return price + price * 0.05;
}
let tottal = calculateTotal(100);
console.log(tottal);

// Scenario: Movie Ticket Price
// Description:Create a function named calculateTicketPrice that takes two parameters:
// price → the base ticket price
// discount → optional, default to 0.1 (10%)
// The function should return the final ticket price after applying the discount.
// Hint:Set the default in the signature: (price, discount = 0.1)

function calculateTicketPrice(price, discount = 0.1) {
  return price - price * 0.1;
}
let tottals = calculateTicketPrice(100);
console.log(tottals);

// Task 5: Arrow Function
// Scenario: String Length
// Description: Write a single-line arrow function getStringLength that takes a string and returns its length.
// Hint: Omit parentheses for the single parameter. Use the .length property.
// Example: let nameLength = getStringLength("LearnAboutFunction");

// let getStringLength = (str) => str.length ;{

// };

// let nameLength = getStringLength("LearnAboutFunction");
// console.log(nameLength);

// Task 6: Function Calling
// Scenario: Price Calculator
// Description: Write a function applyDiscount(price, percentage). Then, call it inside a main function finalPrice and print the result.
// Hint: Define two functions. The second function calls the first and uses its return value.
// Example: function applyDiscount(...) { ... }
// Function to apply discount
function applyDiscount(price, percentage) {
  return price - (price * percentage) / 100;
}

function finalPrice(price, percentage) {
  let discountedPrice = applyDiscount(price, percentage);
  console.log("discount Price Was:", discountedPrice);
  return discountedPrice;
}

finalPrice(1000, 15);

// Task 7: Conditional Return
// Scenario: Is Adult?
// Description: Create a function isAdult that takes an age and returns true if the age is 18 or greater, otherwise false.
// Hint: Use a comparison operator (>=) and the return keyword.
// Example: console.log(isAdult(20)); // Should be true

function isAdult(age) {
  if (age >= 18) {
    return true;
    console.log("u");
  } else {
    return false;
  }
}
console.log("", isAdult(20));
console.log(isAdult(15));

// Task 8: No Parameters
// Scenario: Random Number
// Description: CWrite a function generateRandomNum that takes no arguments and returns a random integer between 1 and 10 (inclusive).
// Hint: Use Math.random() multiplied by 10, then use Math.floor() and add 1.
// Example: let luckyNum = generateRandomNum();

function generateRandomNum() {
  return Math.floor(Math.random() * 10) + 1;
}

let luckyNum = generateRandomNum();
console.log("Your Lucky Num Is", luckyNum);

// Task 9: Multiple Parameters
// Scenario: Volume of a Box
// Description: Write a function boxVolume that takes length, width, and height and returns the volume.
// Hint: The formula is l×w×h.
// Example: let volume = boxVolume(5, 2, 3);

function boxVolume(length, width, height) {
  return length * width * height;
}

let volume = boxVolume(5, 8, 10);

console.log(volume);

// Task 10: Function Printing
// Scenario: To-Do List
// Description: Create a function printList that takes an array of strings and prints each one on a new line.
// Hint: Use a basic for loop or tasks.forEach(...) inside the function.
// Example: const tasks = ["Buy Milk", "Code", "Sleep"];

const tasks = ["Buy Milk", "Code", "Sleep"];

function printList(tasks) {
  tasks.forEach(function (tasks) {
    console.log(tasks);
  });
}

printList(tasks);

// ask 11: Conditional Logic
// Scenario: Temperature Check
// Description: Write checkTemp that takes a temperature. If it's over 30, return "It's hot!", otherwise return "It's mild or cool."
// Hint: Use an if/else block with two different return values.
// Example: console.log(checkTemp(35));

function checkTemp(temperature) {
  if (temperature > 30) {
    return "It's hot!";
  } else {
    return "It's mild or cool.";
  }
}

console.log(checkTemp(35)); // It's hot!
console.log(checkTemp(25)); // It's mild or cool.

// ask 12: Arrow + Default
// Scenario: Power Calculator
// Description: Write an arrow function power(base, exponent = 2) that returns the base raised to the power of the exponent.
// Hint: Use the exponent operator: **.
// Example: console.log(power(5)); // 25

const power = (base, exponent = 2) => base ** exponent;

console.log(power(5)); // 25
console.log(power(2, 3)); // 8

// Task 13: Template Literal
// Scenario: HTML Generator
// Description: Create a function makeListItem(content) that returns a string formatted as an HTML list item.
// Hint: Use Template Literals (backticks ``) to easily insert the content.
// Example: let item = makeListItem("Hello");

function makeListItem(content) {
  return `<li>${content}</li>`;
}

let item = makeListItem("Hello");
console.log(item);

// Task 14: Input Validation
// Scenario: Positive Check
// Description: Write a function isPositive(num) that returns true only if num is greater than 0.
// Hint: Focus solely on the condition num > 0.
// Example: console.log(isPositive(-5)); // false

function isPositive(num) {
  return num > 0;
}

console.log(isPositive(5));
console.log(isPositive(-5));

// Task 15: Side Effect
// Scenario: Counter
// Description: Declare let count = 0;. Write a function incrementCount that adds 1 to count each time it is called.
// Hint: The function does not need a return statement, only the modification: count = count + 1;.
// Example: incrementCount(); console.log(count);

let count = 0;

function incrementCount() {
  count = count + 1;
}

incrementCount();
incrementCount();
console.log(count);

// Task 16: Callback Concept
// Scenario: Simple Execution
// Description: Define a function execute(callback) that calls the function it receives. Pass an arrow function that prints "Task Done!" to execute.
// Hint: Call execute(() => { ... });
// Example: function execute(callback) { ... }

function execute(callback) {
  callback();
}

execute(() => {
  console.log("Task Done");
});

// Task 17: Array Access
// Scenario: First Element
// Description: Create a function getFirstElement that takes an array and returns the item at index 0.
// Hint: Use bracket notation: array[0].
// Example: const colors = ["Red", "Blue", "Green"];

function getFirstElement(array) {
  return array[0];
}

const colors = ["Red", "blue", "Green"];
console.log(getFirstElement(colors));

// Task 18: Object Access
// Scenario: User Info
// Description: Write a function getUserAge(user) that takes a user object and returns only their age.
// Hint: Use dot notation: user.age.
// Example: const user = { name: "Alice", age: 24 };

function getUserAge(user) {
  return user.age;
}

const user = { name: "Alice", age: 24 };
console.log(getUserAge(user));

// Task 19: String Manipulation
// Scenario: Capitalize Name
// Description: Create a function capitalizeName(name) that capitalizes the first letter of a name and keeps the rest lowercase.
// Hint: Use string methods like .toUpperCase() for the first letter and .slice(1) for the rest.
// Example: console.log(capitalizeName("chris"));

function capitalizeName(name) {
  return name[0].toUpperCase() + name.slice(1).toLowerCase();
}

console.log(capitalizeName("chris"));

// Task 20: Function Scope
// Scenario: Inner Function Access
// Description:Write outerFunction that defines let message = "Hello". Inside, define and call innerFunction which prints message.
// Hint: Show that innerFunction can access variables in the parent outerFunction scope.
// Example: function outerFunction() { ... }

function outerFunction() {
  let message = "Hello";

  function innerFunction() {
    console.log(message);
  }

  innerFunction();
}
outerFunction();


// Task 21: push Method
// Scenario: Shopping Cart
// Description: Start with an empty cart. Use push inside a function addItem(item) to add an item tod of the array.
// Hint: Add End: cart.push("Apples"). the en
// Example: const cart = [];


const cart = [];

function addItem(item){
  cart.push(item);
};

addItem(" Apple");
addItem("Bananas");

// console.log(cart);


// Task 22: pop Method
// Scenario: Last-in, First-out
// Description: Use an array of numbers. Use pop to remove and store the last number, then print the removed number.
// Hint: Remove End: let removed = numbers.pop();
// Example: const numbers = [10, 20, 30];

const numbers = [10, 20, 30];
let removed = numbers.pop();
console.log(removed); 
console.log(numbers); 

// Task 23: shift Method
// Scenario: Customer Queue
// Description: Use an array of names. Use the shift method to process (remove) and print the first customer in the queue.
// Hint: Remove Front: queue.shift()..
// Example: const queue = ["Anya", "Ben", "Chloe"];

const queue = ["Anya", "Ben", "Chloe"];
let served = queue.shift();
console.log(served); 
console.log(queue);  

// Task 24: unshift Method
// Scenario: VIP Insertion
// Description: Use the queue array from Task 23. Use unshift to add "VIP Customer" to the beginning of the queue.
// Hint: Add Front: queue.unshift("VIP Customer").
// Example: const queue = ["Ben", "Chloe"];


const queuee = ["Ben", "Chloe"];
queuee.unshift("VIP Customer");
console.log(queuee); 

// Task 25: for...of Loop
// Scenario: Movie Marathon
// Description: Use the array of movie titles. Use a for...of loop to print every title.
// Hint: Value Iteration: for (const movie of movies) { ... }
// Example: const movies = ["Dune", "Arrival", "Interstellar"];

const movies = ["Dune", "Arrival", "Interstellar"];

for (const movie of movies) {
  console.log(movie);
}


// Task 26: for...in Loop (Keys)
// Scenario: Inventory Check
// Description: Use the object. Use a for...in loop to print the name of each property (the inventory key/fruit name).
// Hint: Key Iteration: for (const fruit in inventory) { ... }
// Example: const inventory = { apples: 5, bananas: 10, oranges: 3 };


const inventoryy = { apples: 5, bananas: 10, oranges: 3 };

for (const fruit in inventoryy) {
  console.log(fruit);
}


// Task 27: for...in Loop (Values)
// Scenario: Price Listing
// Description: Use the inventory object. Use a for...in loop to print both the fruit name (key) and its quantity (value).
// Hint: Access Value: Use inventory[fruit] inside the loop.
// Example: const inventory = { apples: 5, bananas: 10 };

const inventory = { apples: 5, bananas: 10 };

for (const fruit in inventory) {
  console.log(fruit + ": " + inventory[fruit]);
}

// sk 28: slice (Copy)
// Scenario: Save Game State
// Description: Create an array of high scores. Use the slice() method with no arguments to create a new copy of the scores.
// Hint: Copying: const newScores = originalScores.slice();
// Example: const originalScores = [100, 90, 80];

const originalScores = [100, 90, 80];
const newScores = originalScores.slice();

console.log(newScores);

// Task 29: slice (Partial)
// Scenario: Top 3 Scores
// Description: Use the high scores array. Use slice(0, 3) to extract and print only the first three scores.
// Hint: Extract Range: allScores.slice(startIndex, endIndex). Remember the end index is exclusive.
// Example: const allScores = [100, 90, 80, 70, 60];

const allScores = [100, 90, 80, 70, 60];
const topThree = allScores.slice(0, 3);
console.log(topThree); 


// Task 30: Loop & Array Combo
// Scenario: Filter List
// Description: Use the array of numbers. Use a for...of loop and an if statement to push numbers greater than 10 into a new array.
// Hint: Combine: Start with const filtered = [];. Use filtered.push(...) inside the conditional loop.
// Example: const data = [5, 12, 3, 22, 8];

const data = [5, 12, 3, 22, 8];
const filtered = [];

for (const num of data) {
  if (num > 10) {
    filtered.push(num);
  }
}

console.log(filtered);
