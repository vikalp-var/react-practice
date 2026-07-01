// ============================================
// HOISTING in JavaScript
// ============================================

/*
DEFINITION (Simple Language):
-----------------------------
Hoisting matlab JavaScript engine code run karne se PEHLE declarations 
ko upar le jaata hai (conceptually). Matlab tum variable ya function 
ko declare karne se PEHLE use kar sakte ho (kuch cases mein).

REAL WORLD EXAMPLE:
-------------------
Socho ek office mein naye employees join karte hain:
- var = Employee ka desk reserve ho gaya (hoisted) but employee 
  abhi aaya nahi (undefined until assignment)
- let/const = Employee ka naam list mein hai but jab tak wo actually 
  join na kare, uska desk use nahi kar sakte (TDZ)
- function declaration = Employee pehle din se kaam kar raha hai 
  (fully hoisted)
*/

// ============================================
// var Hoisting — Declaration hoisted, value nahi
// ============================================

console.log(myVar); // undefined (hoisted but no value yet)
var myVar = "Hello";
console.log(myVar); // "Hello"

// Engine isko aise dekhta hai:
// var myVar;           ← declaration upar gayi
// console.log(myVar);  ← undefined
// myVar = "Hello";     ← assignment apni jagah rahi
// console.log(myVar);  ← "Hello"

// ============================================
// let/const Hoisting — TDZ (Temporal Dead Zone)
// ============================================

// console.log(myLet); // ❌ ReferenceError: Cannot access before initialization
let myLet = "World";

// console.log(myConst); // ❌ ReferenceError
const myConst = "JS";

// let/const bhi hoist hote hain, BUT:
// Declaration se pehle access karna = Temporal Dead Zone (TDZ)
// TDZ = Zone jahan variable exist karta hai but accessible nahi hai

// ============================================
// Function Declaration — Fully Hoisted
// ============================================

// ✅ Function ko declare karne se pehle call kar sakte hain
sayHello(); // "Hello!" — works!

function sayHello() {
  console.log("Hello!");
}

// Poora function (declaration + body) hoist hota hai

// ============================================
// Function Expression — NOT Hoisted (like variable)
// ============================================

// ❌ greet(); // TypeError: greet is not a function
var greet = function () {
  console.log("Hi!");
};
greet(); // ✅ Ab kaam karega

// var greet hoisted hua → undefined
// undefined() call kiya → TypeError

// ============================================
// Arrow Function — Same as Expression
// ============================================

// ❌ arrow(); // TypeError: arrow is not a function
var arrow = () => console.log("Arrow!");

// ============================================
// let/const with Function Expression
// ============================================

// ❌ myFn(); // ReferenceError (TDZ)
const myFn = function () {
  console.log("Fn");
};

// ============================================
// Class Hoisting — NOT Hoisted (like let)
// ============================================

// ❌ const obj = new MyClass(); // ReferenceError
class MyClass {
  constructor() {
    this.name = "test";
  }
}
const obj = new MyClass(); // ✅ Ab kaam karega

// ============================================
// Practical Examples — Interview Questions
// ============================================

// Question 1: Output kya hoga?
var x = 1;
function foo() {
  console.log(x); // undefined — local x hoisted
  var x = 2;
  console.log(x); // 2
}
foo();

// Question 2: Output kya hoga?
function bar() {
  // console.log(a); // ❌ ReferenceError (TDZ)
  let a = 10;
  console.log(a); // 10
}
bar();

// Question 3: Output kya hoga?
console.log(typeof undeclaredVar); // "undefined" — no error!
// console.log(typeof letVar); // ❌ ReferenceError (TDZ)
// let letVar = 5;

// Question 4: Function hoisting priority
var double = 22;
function double(num) {
  return num * 2;
}
console.log(typeof double); // "number" — var assignment overrides function

// ============================================
// HOISTING ORDER (Priority):
// ============================================
/*
1. Function declarations (pehle hoist hoti hain)
2. Variable declarations (baad mein, but function ko override nahi karti)
3. let/const — TDZ mein rehte hain
*/

// ============================================
// COMPARISON TABLE
// ============================================
/*
| Type                  | Hoisted? | Initial Value | TDZ?  |
|----------------------|----------|---------------|-------|
| var                  | ✅       | undefined     | ❌    |
| let                  | ✅       | <uninitialized>| ✅   |
| const                | ✅       | <uninitialized>| ✅   |
| function declaration | ✅       | Full function | ❌    |
| function expression  | ✅*      | undefined/TDZ | Depends|
| class                | ✅       | <uninitialized>| ✅   |
| import               | ✅       | Live binding  | ❌    |
*/

// ============================================
// INTERVIEW TIP:
// - var: hoisted + undefined
// - let/const: hoisted but TDZ mein (ReferenceError)
// - function declaration: fully hoisted (body bhi)
// - function expression: sirf variable hoisted (undefined/TDZ)
// - Best practice: Sab declarations file/function ke top pe rakho
// ============================================
