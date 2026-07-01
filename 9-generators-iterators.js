// ============================================
// GENERATORS & ITERATORS in JavaScript
// ============================================

/*
DEFINITION (Simple Language):
-----------------------------
ITERATOR: Ek object jo ek sequence mein values ek-ek karke deta hai.
Jaise playlist mein next button — har baar next song milta hai.

GENERATOR: Ek special function jo pause aur resume ho sakta hai.
"yield" keyword se pause hota hai, .next() se resume hota hai.

REAL WORLD EXAMPLE:
-------------------
ITERATOR = Netflix ki "Next Episode" button
- Har baar click karo toh agla episode milta hai
- Jab episodes khatam ho jaayein toh "done: true"

GENERATOR = Vending Machine
- Coin daalo → pehla item aata hai (yield)
- Machine pause ho jaati hai
- Phir coin daalo → agla item (yield)
- Jab tak items hain tab tak chalta hai
*/

// ============================================
// ITERATOR — Manual Implementation
// ============================================

function createIterator(arr) {
  let index = 0;
  return {
    next() {
      if (index < arr.length) {
        return { value: arr[index++], done: false };
      }
      return { value: undefined, done: true };
    },
  };
}

const colors = createIterator(["red", "green", "blue"]);
console.log(colors.next()); // { value: "red", done: false }
console.log(colors.next()); // { value: "green", done: false }
console.log(colors.next()); // { value: "blue", done: false }
console.log(colors.next()); // { value: undefined, done: true }

// ============================================
// GENERATOR — Basic Syntax
// ============================================

function* numberGenerator() {
  console.log("Start");
  yield 1; // Pause here
  console.log("After first yield");
  yield 2; // Pause here
  console.log("After second yield");
  yield 3; // Pause here
  console.log("End");
}

const gen = numberGenerator();
console.log(gen.next()); // "Start" → { value: 1, done: false }
console.log(gen.next()); // "After first yield" → { value: 2, done: false }
console.log(gen.next()); // "After second yield" → { value: 3, done: false }
console.log(gen.next()); // "End" → { value: undefined, done: true }

// ============================================
// USE CASE 1: Infinite Sequence (ID Generator)
// ============================================

function* idGenerator(start = 1) {
  let id = start;
  while (true) {
    yield id++;
  }
}

const ids = idGenerator(100);
console.log(ids.next().value); // 100
console.log(ids.next().value); // 101
console.log(ids.next().value); // 102
// Infinite hai — memory mein sab store nahi karta, lazy evaluation!

// ============================================
// USE CASE 2: Fibonacci Sequence
// ============================================

function* fibonacci() {
  let a = 0,
    b = 1;
  while (true) {
    yield a;
    [a, b] = [b, a + b];
  }
}

const fib = fibonacci();
console.log(fib.next().value); // 0
console.log(fib.next().value); // 1
console.log(fib.next().value); // 1
console.log(fib.next().value); // 2
console.log(fib.next().value); // 3
console.log(fib.next().value); // 5

// ============================================
// USE CASE 3: Paginated API Data
// ============================================

function* fetchPages(totalPages) {
  for (let page = 1; page <= totalPages; page++) {
    // Simulate API call
    yield `Data from page ${page}`;
  }
}

const pages = fetchPages(3);
console.log(pages.next().value); // "Data from page 1"
console.log(pages.next().value); // "Data from page 2"
console.log(pages.next().value); // "Data from page 3"

// ============================================
// USE CASE 4: Range Function (like Python)
// ============================================

function* range(start, end, step = 1) {
  for (let i = start; i <= end; i += step) {
    yield i;
  }
}

console.log([...range(1, 10)]); // [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
console.log([...range(0, 20, 5)]); // [0, 5, 10, 15, 20]

// ============================================
// Passing Values INTO Generator
// ============================================

function* conversation() {
  const name = yield "What is your name?";
  const age = yield `Hello ${name}! How old are you?`;
  yield `${name} is ${age} years old.`;
}

const chat = conversation();
console.log(chat.next().value); // "What is your name?"
console.log(chat.next("Rahul").value); // "Hello Rahul! How old are you?"
console.log(chat.next(25).value); // "Rahul is 25 years old."

// ============================================
// for...of with Generators
// ============================================

function* fruits() {
  yield "Apple";
  yield "Banana";
  yield "Mango";
}

for (const fruit of fruits()) {
  console.log(fruit); // Apple, Banana, Mango
}

// ============================================
// INTERVIEW TIP:
// - Generator function* ke saath define hota hai
// - yield pause karta hai, .next() resume karta hai
// - Lazy evaluation — values tab banti hain jab maango
// - Infinite sequences bana sakte ho bina memory issue ke
// - for...of, spread(...), destructuring sab kaam karte hain
// ============================================
