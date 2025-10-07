// Task 1: Basic Function
// Scenario: Greeting App
// Description: Create a function named greetUser that takes one argument, a name, and prints a personalized greeting to the console.
// Hint: Use function greetUser(name) { ... } and console.log().
// Example: // Call the function with your name to test it

function greetUser(name = " guest"){

    console.log("Hello",name);
}
greetUser("Sheikh Ridoy");


// Task 2: Function Return
// Scenario: Simple Math
// Description: Write a function addTwoNumbers that accepts two numbers and returns their sum..
// Hint: Use the return keyword. The function should not use console.log().
// Example: let result = addTwoNumbers(15, 20);

function addTwoNumbers(a,b){

    return a + b
}
let result = addTwoNumbers(10,20);

console.log(result);


// Task 3: Arrow Function
// Scenario: Quick Double
// Description: Write an arrow function named doubleNumber that takes a number and returns that number multiplied by 2.
// Hint: Use the return keyword. The function should not use console.log().
// Example: let result = addTwoNumbers(15, 20);

let doubleNumber  = (number) => {
return number*3
};

let results = doubleNumber(20)
console.log(results);


// Task 4: Default Parameter
// Scenario: Dinner Cost
// Description: Create calculateTotal that takes a price and an optional taxRate. Default taxRate to 0.05 (5%).
// Hint: Set the default in the signature: (price, taxRate = 0.05). Return the full total.
// Example: let total = calculateTotal(100);


function calculateTotal( price, texRate = 0.05){
  
    return price + price*0.05
}
let tottal = calculateTotal(100);
console.log(tottal);


// Scenario: Movie Ticket Price
// Description:Create a function named calculateTicketPrice that takes two parameters:
// price → the base ticket price
// discount → optional, default to 0.1 (10%)
// The function should return the final ticket price after applying the discount.
// Hint:Set the default in the signature: (price, discount = 0.1)


function calculateTicketPrice ( price, discount = 0.1   ){

return price - price*0.1;
};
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
    return price - (price * percentage / 100);
}

function finalPrice(price, percentage) {
    let discountedPrice = applyDiscount(price, percentage);
    console.log( "discount Price Was:",  discountedPrice);
    return discountedPrice;
}

finalPrice(1000, 15); 


// Task 7: Conditional Return
// Scenario: Is Adult?
// Description: Create a function isAdult that takes an age and returns true if the age is 18 or greater, otherwise false.
// Hint: Use a comparison operator (>=) and the return keyword.
// Example: console.log(isAdult(20)); // Should be true


function isAdult(age){
  
    if (age >= 18) {
        return true
        console.log("u");
        
    }else{
        return false
    }
}
console.log("",isAdult(20));
console.log(isAdult(15));

// Task 8: No Parameters
// Scenario: Random Number
// Description: CWrite a function generateRandomNum that takes no arguments and returns a random integer between 1 and 10 (inclusive).
// Hint: Use Math.random() multiplied by 10, then use Math.floor() and add 1.
// Example: let luckyNum = generateRandomNum();


function generateRandomNum() {

   
    return Math.floor(Math.random() * 10) + 1;
};

let luckyNum = generateRandomNum();
console.log("Your Lucky Num Is", luckyNum);


// Task 9: Multiple Parameters
// Scenario: Volume of a Box
// Description: Write a function boxVolume that takes length, width, and height and returns the volume.
// Hint: The formula is l×w×h.
// Example: let volume = boxVolume(5, 2, 3);

function boxVolume(length,width,height) {

    return length*width*height
    
}

let volume = boxVolume(5,8,10);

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

console.log(power(5));   // 25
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

function execute(callback){
    callback()
};

execute(()=>  { console.log("Task Done");
  })


  
// Task 17: Array Access
// Scenario: First Element
// Description: Create a function getFirstElement that takes an array and returns the item at index 0.
// Hint: Use bracket notation: array[0].
// Example: const colors = ["Red", "Blue", "Green"];
