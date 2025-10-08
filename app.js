// SET -1
// 1. Explain how the ternary operator works in JavaScript with an example.
/**
 let age = 20;
let message = (age >= 18) ? "expressionIfTrue" : "expressionIfFalse";
console.log(message); 
**/

// 2. What are the logical operators in JavaScript? Give examples of how to use them.
//AND
/**let age = 22;
let hasLicense = true;

if (age >= 18 && hasLicense) {
  console.log("Eligible to drive."); 
} else {
  console.log("Not eligible to drive.");
}

let num1 = 10;
let num2 = 0; 

let resultAnd = num1 && num2;
console.log(resultAnd);
**/
//OR
let isWeekend = false;
let isHoliday = true;
if (isWeekend || isHoliday) {
  console.log("It's a day off!"); 
} else {
  console.log("Time to work.");
}
let name = ""; 
let defaultName = "Guest";
let userName = name || defaultName; 

//NOT

let isLoggedIn = false;
if (!isLoggedIn) {
  console.log("Please log in."); 
} else {
  console.log("Welcome back!");
}
let isActive = true;
console.log(!isActive); 


//3. What is the purpose of the else if statement in an if-else block?
let score = 75;
if (score >= 90) console.log("A");
else if (score >= 80) console.log("B");
else if (score >= 70) console.log("C");
else console.log("Fail");


//4

let num = 0;
if (num > 0) console.log("Positive");
else if (num < 0) console.log("Negative");
else console.log("Zero");



//SET-2:

//1.	What is the difference between a for loop and a for...of loop in JavaScript? Give an example.
const numbers = [10, 20, 30, 40];
for (let i = 0; i < numbers.length; i++) {
  console.log(`Element at index ${i}: ${numbers[i]}`);
}

const fruits = ["apple", "banana", "cherry"];
for (const fruit of fruits) {
  console.log(`Fruit: ${fruit}`);
}

//2. How does a for...in loop behave? Provide an example.
let person = { name: "Nova", age: 22 };
for (let key in person) {
  console.log(key + ": " + person[key]);
}



//3. What is the purpose of the break statement in loops? Give an example where it is useful.

for (let i = 1; i <= 5; i++) {
  if (i === 5) break;
  console.log(i); // prints 1, 2
}


//4. Describe the difference between while and do...while loops in JavaScript. Give an example.
/*let i = 0;
while (i < 3) {
  console.log(i);
  i++;
}

let j = 0;
do {
  console.log(j);
  j++;
} while (j < 3);
 */
//5. How does the for...of loop? Give an example.
let colors = ["red", "green", "blue"];
for (let color of colors) {
  console.log(color);
}

//SET-3
//2 . What is a recursive function? Provide an example of a recursive function for calculating factorial
function factorial(n) {
  if (n === 0 || n === 1) {
    return 1;
  }
  return n * factorial(n - 1);
}
console.log(factorial(5)); 
//3
function greet(name = "Guest") {
  console.log("Hello " + name);
}
greet();       // Hello Guest
greet("Nova");

//4 What is the purpose of the return statement in a function? Provide an example.
function add(a, b) {
  return a + b;
}
let sum = add(3, 4);
console.log(sum);

//SET-4
//5. When would you use a switch-case statement instead of an if-else block?
let day = 2;
switch (day) {
  case 1: console.log("Sunday"); break;
  case 2: console.log("Monday"); break;
  default: console.log("Other day");
}
//6. What happens when a continue statement is used in a loop? How does it differ from break?
for (let i = 1; i <= 5; i++) {
  if (i === 3) continue;
  console.log(i);
}

//7. How can you handle multiple conditions in a single if statement? Provide an example using logical operators.
let age = 20;
let hasID = true;

if (age >= 18 && hasID) {
  console.log("Allowed");
} else {
  console.log("Not allowed");
}
//1. Write a function that takes a number as input and return whether the number is positive,negative or zero using conditional operators.
function checkNumber(num) {
  return num > 0 ? 'Positive' : num < 0 ? 'Negative' : 'Zero';
}
console.log(checkNumber(5));  
console.log(checkNumber(-2));  
console.log(checkNumber(0));   

//2.Write a function that takes the name of a day as input and returns whether it's a weekday or weekend. Use if-else for one case and switch-case for the other.
//using if-else
function checkDayIfElse(day) {
  const lowercaseDay = day.toLowerCase();
  if (lowercaseDay === 'saturday' || lowercaseDay === 'sunday') {
    return 'Weekend';
  } else {
    return 'Weekday';
  }
}

console.log(checkDayIfElse('Monday'));  
console.log(checkDayIfElse('Sunday')); 

//using switch case

function checkDaySwitch(day) {
  switch (day.toLowerCase()) {
    case 'saturday':
    case 'sunday':
      return 'Weekend';
    default:
      return 'Weekday';
  }
}

console.log(checkDaySwitch('Friday'));   
console.log(checkDaySwitch('Sunday'));   


//3 Write a program that takes an array of numers and returns the sum of all the even numbers using for...of loop.
function sumEvenNumbers(numbers) {
  let sum = 0;
  for (const num of numbers) {
    if (num % 2 === 0) sum += num;
  }
  return sum;
}

console.log(sumEvenNumbers([1, 2, 3, 4, 5, 6])); // 12

//4.Write a while loop that prints all the numbers from 1 to 10. After printing each number, check if it is divisible by 2 or 3 and print "Divisible by 2 or 3" next to it.
let i = 1;
while (i <= 10) {
  let message = `${i}`;
  if (i % 2 === 0 || i % 3 === 0) {
    message += ' - Divisible by 2 or 3';
  }
  console.log(message);
  i++;
}
 //5. Write a function that calculate the Fibonacci sequence for a given number n.
 function fib(n) {
  if (n <= 1) return n;
  return fib(n - 1) + fib(n - 2);
}

console.log(fib(5)); 
console.log(fib(8)); 
