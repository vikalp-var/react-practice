// Event Loop — Detail Explanation

// Event Loop Kya Hai?
// JavaScript single-threaded hai — ek time pe sirf ek kaam kar sakta hai. Event Loop wo mechanism hai jo decide karta hai ki kaun sa code pehle execute hoga jab multiple async operations pending ho.

// Execution Order (Priority):
// 1. Call Stack (Synchronous Code)        ← SABSE PEHLE
// 2. Microtask Queue (Promises, queueMicrotask)  ← SECOND
// 3. Macrotask Queue (setTimeout, setInterval)   ← LAST

// Interview Example:

// console.log("1"); // Synchronous

// setTimeout(() => {
//   console.log("2"); // Macrotask Queue
// }, 0);

// Promise.resolve().then(() => {
//   console.log("3"); // Microtask Queue
// });

// console.log("4"); // Synchronous

// 1;
// 4;
// 3;
// 2;

// Advanced Interview Question

// console.log("Start");

// setTimeout(() => console.log("Timeout 1"), 0);

// Promise.resolve()
//   .then(() => {
//     console.log("Promise 1");
//     setTimeout(() => console.log("Timeout 2"), 0);
//   })
//   .then(() => console.log("Promise 2"));

// setTimeout(() => console.log("Timeout 3"), 0);

// console.log("End");

// Output:
// Start
// End
// Promise 1
// Promise 2
// Timeout 1
// Timeout 3
// Timeout 2

// Explanation:
// Sync code pehle: "Start", "End"
// Microtask queue next: "Promise 1" → iske andar ka setTimeout Macrotask queue me add hota hai → phir .then() chain se "Promise 2"
// Macrotask queue last (order me): "Timeout 1", "Timeout 3", "Timeout 2" (ye baad me add hua tha)

// ============================================
// Async/Await with Event Loop
// ============================================

// KEY POINT: async/await is just SYNTACTIC SUGAR over Promises
// "await" ke baad ka code basically ".then()" ke andar jaata hai (Microtask Queue me)

// Example 1: Basic async/await

// async function foo() {
//   console.log("foo Start");      // Sync (jab function call hota hai)
//   await Promise.resolve();       // Yahan se neeche ka code Microtask Queue me jaata hai
//   console.log("foo End");        // Microtask Queue
// }

// console.log("Script Start");
// foo();
// console.log("Script End");

// Output:
// Script Start
// foo Start
// Script End
// foo End

// Explanation:
// 1. "Script Start" — sync, turant print
// 2. foo() call → "foo Start" — sync, turant print
// 3. await milta hai → "foo End" Microtask Queue me chala jaata hai, control return hota hai
// 4. "Script End" — sync, turant print
// 5. Call Stack empty → Microtask Queue se "foo End" execute hota hai

// Example 2: async/await vs setTimeout vs Promise

// async function asyncFunc() {
//   console.log("async Start");
//   await Promise.resolve();
//   console.log("async End");        // Microtask
// }

// console.log("1");

// setTimeout(() => {
//   console.log("setTimeout");       // Macrotask
// }, 0);

// asyncFunc();

// Promise.resolve().then(() => {
//   console.log("Promise");          // Microtask
// });

// console.log("2");

// Output:
// 1
// async Start
// 2
// async End
// Promise
// setTimeout

// Step-by-Step:
// 1. "1" — Sync
// 2. setTimeout callback → Macrotask Queue
// 3. asyncFunc() call → "async Start" sync print hota hai
//    → await ke baad ka code ("async End") Microtask Queue me jaata hai
// 4. Promise.resolve().then() → "Promise" Microtask Queue me jaata hai
// 5. "2" — Sync
// 6. Call Stack empty → Microtask Queue drain:
//    → "async End" (pehle add hua tha)
//    → "Promise" (baad me add hua)
// 7. Macrotask Queue → "setTimeout"

// Example 3: Multiple awaits (Interview Favorite)

// async function one() {
//   console.log("one Start");
//   await two();
//   console.log("one End");          // Microtask
// }

// async function two() {
//   console.log("two Start");
//   await Promise.resolve();
//   console.log("two End");          // Microtask
// }

// console.log("Script Start");
// one();
// console.log("Script End");

// Output:
// Script Start
// one Start
// two Start
// Script End
// two End
// one End

// Explanation:
// 1. "Script Start" — sync
// 2. one() call → "one Start" — sync
// 3. await two() → two() call → "two Start" — sync
// 4. two() me await milta hai → "two End" Microtask me jaata hai
//    → two() ka await resolve nahi hua, toh one() bhi suspend
// 5. "Script End" — sync
// 6. Microtask Queue: "two End" execute → two() complete
//    → ab one() ka await resolve hota hai → "one End" Microtask me add
// 7. Microtask Queue: "one End" execute

// ============================================
// INTERVIEW TIP — async/await Rules:
// ============================================
// 1. async function ke andar "await" se PEHLE ka code SYNCHRONOUS hai
// 2. "await" ke BAAD ka code Microtask Queue me jaata hai (.then() ki tarah)
// 3. Multiple awaits = multiple .then() chains (sequential microtasks)
// 4. await sirf async function ke andar kaam karta hai
