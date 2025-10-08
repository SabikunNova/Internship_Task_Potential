SET-1
1. Explain how the ternary operator works in JavaScript with an example.
The ternary operator in JavaScript, also known as the conditional operator, provides a concise way to write conditional expressions. It is the only JavaScript operator that takes three operands. 
Example :
let age = 20;
let message = (age >= 18) ? “expressionIfTrue” : “expressionIfFalse”;
console.log(message); 

2. What are the logical operators in JavaScript? Give examples of how to use them.
JavaScript includes three primary logical operators: Logical AND (&&), Logical OR (||), and Logical NOT (!). These operators are used to combine or negate boolean expressions and can also work with "truthy" and "falsy" values in JavaScript.
Example:
AND:
let age = 22;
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
OR:
let isWeekend = false;
let isHoliday = true;
if (isWeekend || isHoliday) {
  console.log("It's a day off!"); // This will be executed
} else {
  console.log("Time to work.");
}
let name = ""; let defaultName = "Guest";
let userName = name || defaultName; // userName will be "Guest"
console.log(userName);
NOT:
let isLoggedIn = false;
if (!isLoggedIn) {
  console.log("Please log in."); 
} else {
  console.log("Welcome back!");
}
let isActive = true;
console.log(!isActive); 
3. What is the purpose of the else if statement in an if-else block?
The purpose of an else if statement is to check an additional condition after the initial if condition has been evaluated as false, allowing for multiple possible outcomes in a decision-making process. It provides a structured way to create a sequence of conditions, and only the code block associated with the first true condition in the chain will be executed, making programs more efficient and readable than using multiple independent if statements.  
Example :
let score = 75;
if (score >= 90) console.log("A");
else if (score >= 80) console.log("B");
else if (score >= 70) console.log("C");
else console.log("Fail");
4. How do the if, else if, and else statements differ in JavaScript? Provide an example of each.
•	if: checks a condition.
•	else if: checks another condition if the first fails.
•	else: runs if all previous conditions are false.
Example:
let num = 0;
if (num > 0) console.log("Positive");
else if (num < 0) console.log("Negative");
else console.log("Zero");

SET-2:
1.	What is the difference between a for loop and a for...of loop in JavaScript? Give an example.
Ans:
For loop:
•	Used for general-purpose looping where you need full control over initialization, condition, and increment.
•	The traditional for loop is a general-purpose looping construct that requires explicit control over the iteration process. It is commonly used when you need to iterate a specific number of times, or when you need fine-grained control over the index or iteration condition.
•	Access to the index (or counter variable) and allows manipulation of the iteration steps.
Example:
const numbers = [10, 20, 30, 40];
for (let i = 0; i < numbers.length; i++) {
  console.log(`Element at index ${i}: ${numbers[i]}`);
}
For…of loop:
•	The for...of loop is specifically designed to iterate over iterable objects, such as Arrays, Strings, Maps, Sets, and other objects that implement the iterable protocol. It focuses on iterating over the values of the iterable. 
•	It directly assigns the value of each element in the iterable to a variable in each iteration.
•	Direct access to the values of the iterable, simplifying iteration over collections. It does not provide direct access to the index.
Example:
const fruits = ["apple", "banana", "cherry"];
for (const fruit of fruits) {
  console.log(`Fruit: ${fruit}`);
}

2.	How does a for...in loop behave? Provide an example.
For Loop is one of the most widely used loops in Programming and is used to execute a set of statements repetitively.
          •  Initialization: Set the loop variable (e.g., i = 0).
          •  Condition: Check if the loop should keep running.
          •  Execution: Run the code inside the loop.
          •  Update: Change the loop variable (e.g., i++).
          •  Repeat: The condition is checked again — if true, the loop runs again; if false, it stops.
Example:
let person = { name: "Nova", age: 22 };
for (let key in person) {
  console.log(key + ": " + person[key]);
}
3. What is the purpose of the break statement in loops? Give an example where it is useful.
The purpose of the break statement in loops is to immediately terminate the loop's execution and transfer control to the statement following the loop. It provides a way to exit a loop prematurely based on a specific condition, even if the loop's natural termination condition has not yet been met.
Example:
for (let i = 1; i <= 5; i++) {
  if (i === 5) break;
  console.log(i); 
}
4. Describe the difference between while and do...while loops in JavaScript. Give an example.
The primary difference between while and do...while loops in JavaScript lies in when the loop's condition is evaluated relative to the execution of the loop's body.
while loop:
•	The while loop checks its condition before executing the loop's body.
•	If the condition evaluates to false initially, the loop's body will never be executed.
do..while:
•	The do...while loop executes its body at least once before checking its condition.
•	After the initial execution, it then checks the condition. If the condition is true, the loop's body will execute again; otherwise, the loop terminates. 
Example:
let i = 0;
while (i < 3) {
  console.log(i);
  i++;
}
let j = 0;
do {
  console.log(j);
  j++;
} while (j < 3);
5. How does the for...of loop? Give an example.
The for...of loop in JavaScript iterates over the values of an iterable object. It provides a simpler and more readable way to loop through data structures like Arrays, Strings, Maps, Sets, and other iterable objects, compared to traditional for loops or forEach methods.
Example:
let colors = ["red", "green", "blue"];
for (let color of colors) {
  console.log(color);
}

SET-3:
1. What is the difference between a function declaration and a function expression in JavaScript?
Function Declaration	Function Expression
A function declaration must have a function name.	A function expression is similar to a function declaration without the function name.
Function declaration does not require a variable assignment. 	Function expressions can be stored in a variable assignment.
These are executed before any other code.	Function expressions load and execute only when the program interpreter reaches the line of code.
The function in function declaration can be accessed before and after the function definition.	The function in function expression can be accessed only after the function definition.
2. What is a recursive function? Provide an example of a recursive function for calculating factorial.
A recursive function is a function that calls itself to solve a problem, breaking it down into smaller, self-similar subproblems until a simple base case is reached, at which point the solution is returned and built up to solve the original problem. 
Example:
function factorial(n) {
  if (n === 0 || n === 1) {
    return 1;
  }
  return n * factorial(n - 1);
}
console.log(factorial(5));

3. Explain what default parameters are in a function. How do you use them in JavaScript?
Default parameters in a function allow you to assign a default value to a function parameter. This default value is used if the corresponding argument is either omitted when the function is called or if its value is explicitly passed as undefined.
Example:
function greet(name = "Guest") {
  console.log("Hello " + name);
}
greet();       // Hello Guest
greet("Nova"); // Hello Nova

4. What is the purpose of the return statement in a function? Provide an example.
It sends a value back to the caller.
Example:
function add(a, b) {
  return a + b;
}
let sum = add(3, 4);
console.log(sum); 

SET-4

5. When would you use a switch-case statement instead of an if-else block?
While if-else is great when we're checking multiple possible conditions, you can use switch-case to handle multiple conditions based on a single value . Unlike if-block , the switch-block accepts a value and then checks for a matching case for that value.
Example:
let day = 2;
switch (day) {
  case 1: console.log("Sunday"); break;
  case 2: console.log("Monday"); break;
  default: console.log("Other day");
}

6. What happens when a continue statement is used in a loop? How does it differ from break?
continue: skips current iteration, continues next one.
break: stops the loop completely.
Example:
for (let i = 1; i <= 5; i++) {
  if (i === 3) continue;
  console.log(i); 
}

7. How can you handle multiple conditions in a single if statement? Provide an example using logical operators.

Use logical operators (&&, ||) to combine conditions.

Example:

let age = 20;
let hasID = true;

if (age >= 18 && hasID) {
  console.log("Allowed");
} else {
  console.log("Not allowed");
}

SET-5
1. Write a function that takes a number as input and return whether the number is positive,negative or zero using conditional operators.
function checkNumber(num) {
  return num > 0 ? 'Positive' : num < 0 ? 'Negative' : 'Zero';
}

console.log(checkNumber(5));   // Positive
console.log(checkNumber(-2));  // Negative
console.log(checkNumber(0));   // Zero

2. Write a function that takes the name of a day as input and returns whether it's a weekday or weekend. Use if-else for one case and switch-case for the other.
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
 
3. Write a program that takes an array of numers and returns the sum of all the even numbers using for...of loop.
function sumEvenNumbers(numbers) {
  let sum = 0;
  for (const num of numbers) {
    if (num % 2 === 0) sum += num;
  }
  return sum;
}

console.log(sumEvenNumbers([1, 2, 3, 4, 5, 6])); // 12

4. Write a while loop that prints all the numbers from 1 to 10. After printing each number, check if it is divisible by 2 or 3 and print "Divisible by 2 or 3" next to it.
let i = 1;
while (i <= 10) {
  let message = `${i}`;
  if (i % 2 === 0 || i % 3 === 0) {
    message += ' - Divisible by 2 or 3';
  }
  console.log(message);
  i++;
}

5.  Write a function that calculate the Fibonacci sequence for a given number n.
function fib(n) {
  if (n <= 1) return n;
  return fib(n - 1) + fib(n - 2);
}

console.log(fib(5)); // 5
console.log(fib(8)); // 21


