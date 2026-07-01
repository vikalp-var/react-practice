// ============================================
// == vs === (Equality Operators & Type Coercion)
// ============================================

/*
DEFINITION (Simple Language):
-----------------------------
== (Loose Equality): Pehle TYPE convert karta hai, phir compare karta hai.
=== (Strict Equality): Type convert NAHI karta. Type + Value dono same hone chahiye.

REAL WORLD EXAMPLE:
-------------------
== = "Kya 5 rupay ka coin aur 5 rupay ka note same hain?" 
    → Haan, value same hai (type ignore)
    
=== = "Kya 5 rupay ka coin aur 5 rupay ka note EXACTLY same hain?"
    → Nahi, ek coin hai ek note hai (type different)
*/

// ============================================
// Basic Difference
// ============================================

console.log(5 == "5"); // true  — string "5" → number 5 → equal
console.log(5 === "5"); // false — number !== string (type different)

console.log(0 == false); // true  — false → 0 → equal
console.log(0 === false); // false — number !== boolean

console.log(null == undefined); // true  — special rule
console.log(null === undefined); // false — type different

// ============================================
// Type Coercion Rules (== ke saath)
// ============================================

// Number vs String → String ko Number mein convert
console.log(1 == "1"); // true ("1" → 1)
console.log(0 == ""); // true ("" → 0)
console.log(0 == "0"); // true ("0" → 0)

// Boolean vs Anything → Boolean ko Number mein convert (true=1, false=0)
console.log(true == 1); // true (true → 1)
console.log(false == 0); // true (false → 0)
console.log(true == "1"); // true (true→1, "1"→1)
console.log(false == ""); // true (false→0, ""→0)

// null aur undefined — sirf ek dusre ke equal
console.log(null == undefined); // true
console.log(null == 0); // false (special case)
console.log(null == ""); // false
console.log(undefined == 0); // false

// Object vs Primitive → Object ko valueOf()/toString() se convert
console.log([1] == 1); // true ([1].toString() → "1" → 1)
console.log(["5"] == 5); // true (["5"]→"5"→5)
console.log([0] == false); // true ([0]→"0"→0, false→0)

// ============================================
// TRICKY Questions (Interview Favorites)
// ============================================

console.log("" == false); // true ("" → 0, false → 0)
console.log("" == 0); // true ("" → 0)
console.log("0" == false); // true ("0" → 0, false → 0)
console.log(" " == false); // true (" " → 0, false → 0)
console.log("  " == 0); // true (whitespace string → 0)

console.log([] == false); // true ([] → "" → 0, false → 0)
console.log([] == 0); // true ([] → "" → 0)
console.log([0] == false); // true ([0] → "0" → 0)

console.log(NaN == NaN); // false! (NaN kisi ke equal nahi, khud ke bhi nahi)
console.log(NaN === NaN); // false!

// ============================================
// When to use == (rare but valid cases)
// ============================================

// Checking null OR undefined together
function process(value) {
  if (value == null) {
    // This catches BOTH null and undefined
    console.log("No value provided");
    return;
  }
  console.log("Processing:", value);
}

process(null); // "No value provided"
process(undefined); // "No value provided"
process(0); // "Processing: 0" (0 is valid)
process(""); // "Processing: " (empty string is valid)

// ============================================
// Object.is() — Even Stricter than ===
// ============================================

console.log(NaN === NaN); // false
console.log(Object.is(NaN, NaN)); // true! ✅

console.log(0 === -0); // true
console.log(Object.is(0, -0)); // false! ✅ (technically different)

// ============================================
// TYPE COERCION CHEAT SHEET
// ============================================
/*
To Number:
  ""     → 0
  " "    → 0
  "5"    → 5
  "abc"  → NaN
  true   → 1
  false  → 0
  null   → 0
  undefined → NaN
  []     → 0 (via "" → 0)
  [5]    → 5 (via "5" → 5)
  {}     → NaN (via "[object Object]")

To String:
  0      → "0"
  true   → "true"
  null   → "null"
  undefined → "undefined"
  []     → ""
  [1,2]  → "1,2"
  {}     → "[object Object]"

To Boolean (falsy values — sab false):
  0, -0, 0n
  "" (empty string)
  null
  undefined
  NaN
  (Baaki sab truthy hai including [], {}, "0", "false")
*/

// ============================================
// Common Gotchas
// ============================================

console.log([] == ![]); // true! 🤯
// ![] → false ([] is truthy, negate = false)
// [] == false → "" == 0 → 0 == 0 → true

console.log({} == !{}); // false
// !{} → false
// {} == false → "[object Object]" == 0 → NaN == 0 → false

// ============================================
// INTERVIEW TIP:
// - ALWAYS use === (strict equality) by default
// - == sirf null/undefined check ke liye (value == null)
// - typeof returns string, so typeof x === "string" (not ==)
// - NaN check: Number.isNaN() use karo (not ==)
// - Falsy values yaad rakho: 0, "", null, undefined, NaN, false
// ============================================
