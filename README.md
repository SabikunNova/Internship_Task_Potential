**Set 1
1. What is TypeScript and how is it different from JavaScript?
Ans: TypeScript is a superset of JavaScript that adds static typing and type checking.
Dufference:
TypeScript code must be compiled into JavaScript.
It helps catch errors at compile-time, not runtime.
Supports features like interfaces, enums, generics.

2. What are type annotations in TypeScript? Provide an example.
Ans: Type annotations tell the compiler what type a variable should have.
example:
let age: number = 22;
let name: string = "Nova";

3. What is the difference between let, const, and var in TypeScript?
Ans:
var: function-scoped, can be redeclared.
let: block-scoped, can be reassigned but not redeclared.
const: block-scoped, cannot be reassigned.
example:
var x = 10;
let y = 20;
const z = 30;
4. What are interfaces in TypeScript? How do they help in defining object shapes?
Interfaces define the structure or shape of an object.
Ans:
interface Person {
  name: string;
  age: number;
}
let student: Person = { name: "Nova", age: 22 };

5. What does the any type represent in TypeScript? How does it affect type safety?
Ans: The any type in TypeScript is a special type that allows a variable to hold values of any type.
It effectively disables TypeScript’s type checking for that variable. While any can be useful in certain scenarios (e.g., migrating JavaScript code to TypeScript), overusing it reduces the benefits of TypeScript and can lead to runtime errors.
Key Points:
   1.Variables of type any can hold numbers, strings, booleans, objects, arrays, etc.
   2.TypeScript will not throw any compile-time errors for operations on any.
   3.Overusing any defeats type safety, so it should be used sparingly.
Example :
let data: any = "Hello";
data = 10;

**Set 2
1 .Explain the difference between numeric enums and string enums in TypeScript. Provide examples for both.
Ans: 
Numeric enums: The default enum type in TypeScript.Values are automatically assigned starting from 0, or a custom number if specified. Example: enum Direction { Up,Down,Left,Right} 
enum Direction {
  Up,    // 0
  Down,  // 1
  Left,  // 2
  Right  // 3
}

console.log(Direction.Up);   // Output: 0
console.log(Direction[0]);   // Output: "Up" (reverse mapping)

2. What is reverse mapping in TypeScript enums?
Ans: Reverse mapping allows you to get the enum name from its numeric value.
enum Color { Red = 1, Green, Blue }
console.log(Color[1]);

3. How do computed members work in TypeScript enums? Give an example of how to use them.
Ans: Enum members can be assigned a calculated value using expressions.These are called computed members.
example:
enum FileAccess {
  None = 0,
  Read = 1 << 1,
  Write = 1 << 2,
  ReadWrite = Read | Write
}

4. Can you mix string and numeric values in an enum?
Ans: Yes, but not recommended. It causes confusion and disables reverse mapping.
enum Mixed { No = 0, Yes = "YES" }

5. How do you define optional properties in an interface in TypeScript? Provide an example.
Ans: In TypeScript, you can define optional properties in an interface using the ? symbol after the property name.
Optional properties allow objects to omit certain fields without causing type errors, making interfaces more flexible.
Key Points:
Optional properties are not required when creating objects of that interface type.
Useful for partial objects, configuration options, or optional fields.
example:
interface Student {
  name: string;
  age?: number; // optional
}

**Set 3
1. What is the benefit of using strict equality (===) in TypeScript over loose equality (==)?
2. Ans: == (loose equality) compares values after type coercion — it tries to convert the types to be the same before comparing. === (strict equality) compares both value and type, so no type conversion happens.
Avoids unexpected results due to type coercion.Provides more predictable and safer comparisons, especially in a typed language like TypeScript.
5 == "5"  // true
5 === "5" // false

2. What is type coercion in JavaScript? How does TypeScript handle it?
Ans: Type coercion automatically converts one type to another (like string → number).
TypeScript helps avoid coercion errors by enforcing strict type rules.

3. What are union types in TypeScript? How are they different from interfaces?
Ans:Union types allow a variable to hold multiple possible types.
let value: string | number;
value = "Hello";
value = 123;

4. What is the difference between void and never in TypeScript?
Ans: void: function returns no value.
never: function never returns (throws error or infinite loop).
example:
function log(): void { console.log("Hi"); }
function fail(): never { throw new Error("Error"); }

5. How can you use type aliases in TypeScript?
Ans: Type aliases give a custom name to a type.
type ID = string | number;
function getUser(id: ID) {
  console.log(id);
}

 


