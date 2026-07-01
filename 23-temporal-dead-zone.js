// ============================================
// TEMPORAL DEAD ZONE (TDZ)
// ============================================

/*
DEFINITION (Simple Language):
-----------------------------
Temporal Dead Zone (TDZ) = Wo time period jab variable EXIST karta hai 
(hoisted hai) lekin ACCESS nahi kar sakte. Declaration line se PEHLE 
ka zone hai ye.

let aur const dono hoist hote hain, lekin initialize nahi hote — 
jab tak declaration line tak nahi pohochte, variable "dead zone" mein hai.

REAL WORLD EXAMPLE:
-------------------
Socho tumne Amazon pe order kiya (variable declared — hoisted):
- Order placed but not shipped = TDZ (exist karta hai but use nahi kar sakte)
- Order delivered = Ab use kar sakte ho (declaration line reach hui)

var = Same day delivery with empty box first (undefined)
let/const = Deliver tabhi hoga jab item ready ho (TDZ until then)
*/

// ============================================
// TDZ in Action
// ============================================

// console.log(myVar);  // undefined — var hoisted + initialized to undefined
var myVar = "hello";

// console.log(myLet);  // ❌ ReferenceError: Cannot access 'myLet' before initialization
let myLet = "world"; // TDZ ends here

// console.log(myConst); // ❌ ReferenceError
const myConst = "JS"; // TDZ ends here

// ============================================
// Visual Representation
// ============================================

/*
{
  // ──── TDZ for 'x' STARTS here ──── (block ke beginning se)
  // x exist karta hai but accessible nahi
  
  console.log(x); // ❌ ReferenceError (TDZ mein hai)
  
  // ──── TDZ for 'x' ENDS here ────
  let x = 10; // Ab accessible hai
  
  console.log(x); // ✅ 10
}
*/

// ============================================
// TDZ Examples
// ============================================

// Example 1: Block scope TDZ
function example1() {
  console.log(a); // undefined (var — no TDZ)
  // console.log(b); // ❌ ReferenceError (let — TDZ)

  var a = 1;
  let b = 2;
}

// Example 2: TDZ with typeof
// typeof normally safe hai undeclared variables ke liye
console.log(typeof undeclaredVariable); // "undefined" — no error!

// But TDZ mein typeof bhi fail hota hai!
// console.log(typeof myTDZVar); // ❌ ReferenceError!
// let myTDZVar = "test";

// Example 3: TDZ in loops
for (let i = 0; i < 3; i++) {
  // Har iteration mein naya 'i' banta hai
  console.log(i); // 0, 1, 2
}
// console.log(i); // ❌ ReferenceError (block scope)

// Example 4: Function parameters and TDZ
// function foo(a = b, b = 1) { } // ❌ 'b' TDZ mein hai jab 'a' evaluate ho raha
// foo();

function bar(a = 1, b = a) {} // ✅ 'a' pehle se available hai
bar();

// Example 5: Class mein TDZ
// const obj = new MyClass(); // ❌ ReferenceError (TDZ)
class MyClass {
  constructor() {
    this.name = "test";
  }
}
const obj = new MyClass(); // ✅ Works

// ============================================
// WHY TDZ exists?
// ============================================

/*
1. BUGS PAKADNE KE LIYE:
   - var ke saath undefined milta hai — bugs hide hote hain
   - let/const ke saath ReferenceError — bug turant pata chal jata hai

2. CONST KE LIYE ZAROORI:
   - const ka value change nahi ho sakta
   - Agar undefined se start ho toh "change" maana jayega
   - Isliye const ko TDZ chahiye

3. BETTER CODE QUALITY:
   - Force karta hai ki variables declare karo use karne se pehle
   - Code readable aur predictable banta hai
*/

// ============================================
// var vs let/const — Hoisting Comparison
// ============================================

// var: Hoisted + Initialized to undefined
function varExample() {
  console.log(x); // undefined
  var x = 5;
  console.log(x); // 5
}

// let: Hoisted + NOT initialized (TDZ)
function letExample() {
  // console.log(y); // ❌ ReferenceError
  let y = 5;
  console.log(y); // 5
}

// ============================================
// TRICKY Interview Question
// ============================================

let x = 10;

function tricky() {
  // console.log(x); // ❌ ReferenceError — NOT 10!
  // WHY? Local 'x' hoisted hai, TDZ mein hai
  // Global 'x' shadow ho gayi
  let x = 20;
  console.log(x); // 20
}
// tricky();

// ============================================
// TDZ with Closures
// ============================================

// let closureVar; // Declare first to avoid TDZ in closure

function setup() {
  // This closure will access closureVar when called later
  return function () {
    // If closureVar's TDZ hasn't ended when this runs = error
    console.log(closureVar);
  };
}

let closureVar = "Available now";
const fn = setup();
fn(); // ✅ "Available now" — TDZ already ended by the time fn() runs

// ============================================
// INTERVIEW TIP:
// - TDZ = Period between hoisting and declaration
// - let/const hoist hote hain but TDZ mein rehte hain
// - var hoist hota hai aur undefined se initialize hota hai
// - typeof bhi TDZ mein ReferenceError deta hai
// - TDZ block ke start se declaration line tak hai
// - Best practice: Variables top pe declare karo
// ============================================
