// Closure Definition
// Closure ek function hai jo apne outer (enclosing) function ke variables ko access kar sakta hai, EVEN AFTER outer function execute ho kar return ho chuki ho.



// function outer() {
//   let name = "Vikal";
  
//   function inner() {
//     console.log(name); // outer scope ka variable access kar raha hai
//   }
  
//   return inner;
// }

// const fn = outer(); // outer() khatam ho gayi
// fn(); // "Vikal" — still access hai! Yahi closure hai.








// ============================================
// CLOSURES + var + setTimeout — Interview Guide
// ============================================

// ❓ Classic Interview Question:
// "What will be the output?"

for (var i = 1; i <= 5; i++) {
  setTimeout(function () {
    console.log(i);
  }, i * 1000);
}

// OUTPUT: 6 6 6 6 6 (har 1 second baad "6" print hoga)

// ============================================
// 🔍 WHY? — Step by Step Explanation
// ============================================

/*
1. `var` ka scope FUNCTION-LEVEL hota hai, BLOCK-LEVEL nahi.
   Iska matlab loop ke andar `var i` declare karne se bhi
   `i` poore function/global scope mein ek hi variable hai.

2. `setTimeout` ek asynchronous function hai — ye callback ko
   Event Queue mein daal deta hai. Callback TURANT execute nahi hota.

3. Loop bahut fast chalta hai (microseconds mein 5 iterations complete).
   Jab tak pehla setTimeout fire hota hai, loop already khatam ho chuka hai
   aur `i` ki value 6 ho chuki hai (i=6 pe loop condition false hui).

4. CLOSURE: Har setTimeout callback `i` ka REFERENCE hold karta hai,
   VALUE nahi. Sab callbacks SAME `i` variable ko point karte hain.

5. Jab callbacks execute hote hain (1s, 2s, 3s, 4s, 5s baad),
   wo sab us waqt `i` ki CURRENT value padhte hain — jo 6 hai.

   Timeline:
   ┌─────────────────────────────────────────────┐
   │ t=0ms   : Loop runs i=1,2,3,4,5,6 (exits)  │
   │ t=1000ms: callback() → console.log(i) → 6  │
   │ t=2000ms: callback() → console.log(i) → 6  │
   │ t=3000ms: callback() → console.log(i) → 6  │
   │ t=4000ms: callback() → console.log(i) → 6  │
   │ t=5000ms: callback() → console.log(i) → 6  │
   └─────────────────────────────────────────────┘
*/

// ============================================
// ✅ FIX 1: `let` use karo (Block Scope)
// ============================================

for (let i = 1; i <= 5; i++) {
  setTimeout(function () {
    console.log(i);
  }, i * 1000);
}
// OUTPUT: 1 2 3 4 5
// `let` har iteration mein NAYI binding create karta hai.
// Har callback apna ALAG `i` capture karta hai.

// ============================================
// ✅ FIX 2: IIFE (Immediately Invoked Function Expression)
// ============================================

for (var i = 1; i <= 5; i++) {
  (function (j) {
    setTimeout(function () {
      console.log(j);
    }, j * 1000);
  })(i);
}
// OUTPUT: 1 2 3 4 5
// IIFE har iteration mein `i` ki CURRENT value ko `j` mein copy kar leta hai.
// Har callback apne IIFE ke `j` ko closure mein hold karta hai.

// ============================================
// ✅ FIX 3: setTimeout ka third argument
// ============================================

for (var i = 1; i <= 5; i++) {
  setTimeout(
    function (j) {
      console.log(j);
    },
    i * 1000,
    i, // ye value callback ke argument `j` mein pass hogi
  );
}
// OUTPUT: 1 2 3 4 5

// ============================================
// 🎯 INTERVIEW FOLLOW-UP QUESTIONS
// ============================================

// Q1: "var ko let mein change kiye bina 1,2,3,4,5 kaise print karoge?"
// A1: IIFE ya setTimeout ke third argument se (upar dikha diya)

// Q2: "Agar delay 0 ho toh?"
for (var i = 1; i <= 5; i++) {
  setTimeout(function () {
    console.log(i);
  }, 0);
}
// OUTPUT: Still 6 6 6 6 6
// Kyunki setTimeout(fn, 0) bhi async hai — callback Event Queue mein jaata hai
// aur tab tak loop complete ho chuka hota hai.

// Q3: "Closure kya hai? Ek line mein batao"
// A3: Closure ek function hai jo apne OUTER scope ke variables ko
//     ACCESS kar sakta hai EVEN AFTER outer function return ho chuki ho.

// Q4: "Is code ka output batao"
function outer() {
  var count = 0;
  return function inner() {
    count++;
    console.log(count);
  };
}
var fn = outer();
fn(); // 1
fn(); // 2
fn(); // 3
// `inner` function `count` variable ka closure hold karta hai.
// Har baar call karne pe same `count` increment hota hai.

// ============================================
// 📝 SUMMARY TABLE
// ============================================
/*
┌──────────────┬────────────────────────────────────────────┐
│ Concept      │ Explanation                                │
├──────────────┼────────────────────────────────────────────┤
│ var scope    │ Function/Global scope (no block scope)     │
│ let scope    │ Block scope (har {} mein nayi binding)     │
│ Closure      │ Function + its outer lexical environment   │
│ setTimeout   │ Async — callback runs AFTER current code   │
│ Problem      │ All callbacks share SAME `var i` reference │
│ Fix: let     │ Each iteration gets its own `i`           │
│ Fix: IIFE    │ Copy value into new function scope         │
│ Fix: 3rd arg │ Pass value directly to callback            │
└──────────────┴────────────────────────────────────────────┘
*/
