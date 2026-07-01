// ============================================
// CURRYING in JavaScript
// ============================================

/*
DEFINITION (Simple Language):
-----------------------------
Currying matlab ek function jo multiple arguments leta hai usko aise 
todna ki har baar ek hi argument le aur ek naya function return kare.
f(a, b, c) → f(a)(b)(c)

REAL WORLD EXAMPLE:
-------------------
Socho Pizza order karna hai:
- Normally: orderPizza("large", "thin crust", "pepperoni")
- Curried: orderPizza("large")("thin crust")("pepperoni")

Iska fayda: Agar tumhara size hamesha "large" hai toh:
  const largePizza = orderPizza("large")
  largePizza("thin crust")("pepperoni")
  largePizza("thick crust")("mushroom")
  — Size baar baar nahi batana padega!
*/

// ============================================
// Basic Currying
// ============================================

// Normal function
function add(a, b, c) {
  return a + b + c;
}
console.log(add(1, 2, 3)); // 6

// Curried version
function curriedAdd(a) {
  return function (b) {
    return function (c) {
      return a + b + c;
    };
  };
}
console.log(curriedAdd(1)(2)(3)); // 6

// Arrow function version (shorter)
const curriedAddArrow = (a) => (b) => (c) => a + b + c;
console.log(curriedAddArrow(1)(2)(3)); // 6

// ============================================
// Partial Application — Reuse ka fayda
// ============================================

const multiply = (a) => (b) => a * b;

const double = multiply(2); // a=2 fix kar diya
const triple = multiply(3); // a=3 fix kar diya

console.log(double(5)); // 10
console.log(double(10)); // 20
console.log(triple(5)); // 15
console.log(triple(10)); // 30

// ============================================
// Real Use Case 1: Logger with Levels
// ============================================

const log = (level) => (module) => (message) => {
  console.log(`[${level}] [${module}] ${message}`);
};

const errorLog = log("ERROR");
const authError = errorLog("AUTH");
const dbError = errorLog("DATABASE");

authError("Login failed"); // [ERROR] [AUTH] Login failed
authError("Token expired"); // [ERROR] [AUTH] Token expired
dbError("Connection timeout"); // [ERROR] [DATABASE] Connection timeout

// ============================================
// Real Use Case 2: API URL Builder
// ============================================

const buildUrl = (baseUrl) => (endpoint) => (id) =>
  `${baseUrl}/${endpoint}/${id}`;

const api = buildUrl("https://api.example.com");
const usersApi = api("users");
const postsApi = api("posts");

console.log(usersApi(123)); // "https://api.example.com/users/123"
console.log(postsApi(456)); // "https://api.example.com/posts/456"

// ============================================
// Real Use Case 3: Discount Calculator
// ============================================

const applyDiscount = (discount) => (price) => price - (price * discount) / 100;

const diwaliSale = applyDiscount(20); // 20% off
const clearanceSale = applyDiscount(50); // 50% off

console.log(diwaliSale(1000)); // 800
console.log(diwaliSale(500)); // 400
console.log(clearanceSale(1000)); // 500

// ============================================
// Generic Curry Function (Interview mein puchte hain)
// ============================================

function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn(...args); // Sab arguments aa gaye — execute karo
    }
    return (...nextArgs) => curried(...args, ...nextArgs); // Wait for more
  };
}

// Usage
function sum(a, b, c) {
  return a + b + c;
}

const curriedSum = curry(sum);
console.log(curriedSum(1)(2)(3)); // 6
console.log(curriedSum(1, 2)(3)); // 6
console.log(curriedSum(1)(2, 3)); // 6
console.log(curriedSum(1, 2, 3)); // 6 — Sab formats kaam karte hain!

// ============================================
// Real Use Case 4: Event Handler Factory
// ============================================

const handleEvent = (eventType) => (element) => (callback) => {
  element.addEventListener(eventType, callback);
  return () => element.removeEventListener(eventType, callback); // cleanup
};

/*
const onClick = handleEvent("click");
const onButtonClick = onClick(document.getElementById("btn"));
const cleanup = onButtonClick(() => console.log("Clicked!"));
// cleanup() — remove listener
*/

// ============================================
// Infinite Currying (sum(1)(2)(3)...(n)())
// ============================================

function infiniteSum(a) {
  return function (b) {
    if (b === undefined) return a;
    return infiniteSum(a + b);
  };
}

console.log(infiniteSum(1)(2)(3)(4)()); // 10
console.log(infiniteSum(5)(10)(15)()); // 30

// ============================================
// INTERVIEW TIP:
// - Currying: f(a,b,c) → f(a)(b)(c)
// - Partial Application: Fix some args, return new function
// - Generic curry function implement karna aana chahiye
// - Real use: Config builders, middleware, functional composition
// ============================================
