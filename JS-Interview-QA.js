// ============================================
// JAVASCRIPT INTERVIEW QUESTIONS & ANSWERS
// 30-Minute Interview Prep
// ============================================

// ============================================
// 1. var vs let vs const
// ============================================
/*
| Feature        | var       | let       | const     |
|----------------|-----------|-----------|-----------|
| Scope          | Function  | Block     | Block     |
| Hoisting       | Yes (undefined) | Yes (TDZ) | Yes (TDZ) |
| Re-declaration | Allowed   | Not allowed | Not allowed |
| Re-assignment  | Allowed   | Allowed   | Not allowed |
*/

var a = 1; // function-scoped, can be redeclared
let b = 2; // block-scoped, cannot be redeclared
const c = 3; // block-scoped, cannot be reassigned

// ============================================
// 2. Closures
// ============================================
/*
A closure is a function that remembers variables from its outer scope
even after the outer function has returned.
*/

function outer() {
  let count = 0;
  return function inner() {
    count++;
    return count;
  };
}
const counter = outer();
console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3

// Practical use: data privacy, function factories, callbacks

// ============================================
// 3. Event Loop
// ============================================
/*
- JS is single-threaded with a call stack.
- Async tasks (setTimeout, fetch) go to Web APIs → Task Queue / Microtask Queue.
- Microtasks (Promises, queueMicrotask) run BEFORE Macrotasks (setTimeout, setInterval).
- Event loop picks tasks from queue only when the call stack is empty.

Execution Order: Call Stack → Microtask Queue → Macrotask Queue
*/

console.log("1"); // Call stack
setTimeout(() => console.log("2"), 0); // Macrotask queue
Promise.resolve().then(() => console.log("3")); // Microtask queue
console.log("4"); // Call stack
// Output: 1, 4, 3, 2

// ============================================
// 4. 'this' keyword
// ============================================
/*
| Context            | this refers to           |
|--------------------|--------------------------|
| Global             | window (browser) / global (Node) |
| Object method      | The object               |
| Arrow function     | Lexically inherited from parent |
| new keyword        | The new instance         |
| call/apply/bind    | Explicitly set           |
| Event handler      | The element (DOM)        |
*/

const obj = {
  name: "Vikas",
  regular: function () {
    console.log(this.name);
  }, // "Vikas"
  arrow: () => {
    console.log(this.name);
  }, // undefined (inherits from global)
};

// ============================================
// 5. Prototypal Inheritance
// ============================================
/*
Every object has a __proto__ that links to another object's prototype.
Property lookup goes up the prototype chain until null.
*/

const animal = { eat: true };
const dog = Object.create(animal);
dog.bark = true;
console.log(dog.eat); // true (found on prototype chain)
console.log(dog.bark); // true (own property)

// Constructor function pattern
function Person(name) {
  this.name = name;
}
Person.prototype.greet = function () {
  return `Hi, I'm ${this.name}`;
};
const p = new Person("Vikas");
console.log(p.greet()); // "Hi, I'm Vikas"

// ============================================
// 6. Hoisting
// ============================================
/*
Declarations are moved to the top of their scope during compilation phase.
- var: hoisted and initialized as undefined
- let/const: hoisted but NOT initialized (Temporal Dead Zone)
- function declarations: fully hoisted (can call before declaration)
- function expressions: NOT fully hoisted
*/

console.log(x); // undefined
var x = 5;

// console.log(y); // ReferenceError: Cannot access 'y' before initialization
let y = 10;

greet(); // "Hello" — function declarations are fully hoisted
function greet() {
  console.log("Hello");
}

// sayHi(); // TypeError: sayHi is not a function
var sayHi = function () {
  console.log("Hi");
};

// ============================================
// 7. Debounce vs Throttle
// ============================================
/*
Debounce: Executes AFTER user STOPS triggering for X ms.
  Use case: search input, form validation, resize end

Throttle: Executes AT MOST once every X ms.
  Use case: scroll events, button clicks, API rate limiting
*/

function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

function throttle(fn, limit) {
  let inThrottle = false;
  return function (...args) {
    if (!inThrottle) {
      fn.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

// Usage
const handleSearch = debounce((query) => console.log("Searching:", query), 300);
const handleScroll = throttle(() => console.log("Scrolled!"), 1000);

// ============================================
// 8. Shallow Copy vs Deep Copy
// ============================================
/*
Shallow Copy: Only top-level properties are copied. Nested objects still share reference.
Deep Copy: Completely independent copy at all levels.
*/

const original = { name: "Vikas", address: { city: "Delhi" } };

// Shallow copy methods
const shallow1 = { ...original };
const shallow2 = Object.assign({}, original);
shallow1.address.city = "Mumbai";
console.log(original.address.city); // "Mumbai" — shared reference!

// Deep copy methods
const deep1 = structuredClone(original); // Best (modern browsers)
const deep2 = JSON.parse(JSON.stringify(original)); // Loses functions, dates, undefined

// ============================================
// 9. Promises & async/await
// ============================================
/*
Promise states: pending → fulfilled OR rejected
- .then() for success
- .catch() for error
- .finally() always runs

async/await is syntactic sugar over Promises.
*/

// Promise
function fetchData(url) {
  return fetch(url)
    .then((res) => res.json())
    .then((data) => data)
    .catch((err) => console.error(err));
}

// async/await
async function fetchDataAsync(url) {
  try {
    const res = await fetch(url);
    const data = await res.json();
    return data;
  } catch (err) {
    console.error(err);
  }
}

/*
Promise.all([p1, p2])        — parallel, fails fast on any rejection
Promise.allSettled([p1, p2]) — waits for all, gives status of each
Promise.race([p1, p2])       — first to settle (resolve/reject) wins
Promise.any([p1, p2])        — first to RESOLVE wins, ignores rejections
*/

// ============================================
// 10. == vs ===
// ============================================
/*
==  (loose equality)  — does type coercion before comparing
=== (strict equality) — no coercion, checks type AND value
*/

console.log("5" == 5); // true (coerces string to number)
console.log("5" === 5); // false (different types)
console.log(null == undefined); // true
console.log(null === undefined); // false
console.log(NaN === NaN); // false (NaN is not equal to itself)
console.log(0 == false); // true
console.log(0 === false); // false

// ============================================
// 11. Event Delegation
// ============================================
/*
Attach ONE listener to a parent instead of many listeners to each child.
Works because of event bubbling (events bubble up from target to parent).
Benefits: better memory usage, works for dynamically added elements.
*/

document.getElementById("list").addEventListener("click", (e) => {
  if (e.target.tagName === "LI") {
    console.log("Clicked:", e.target.textContent);
  }
});

// ============================================
// 12. Higher-Order Functions
// ============================================
/*
A function that:
  - Takes a function as an argument, OR
  - Returns a function

Examples: map, filter, reduce, forEach, sort
*/

const numbers = [1, 2, 3, 4, 5];

const doubled = numbers.map((n) => n * 2); // [2, 4, 6, 8, 10]
const evens = numbers.filter((n) => n % 2 === 0); // [2, 4]
const sum = numbers.reduce((acc, n) => acc + n, 0); // 15

// Custom HOF
function multiplier(factor) {
  return (number) => number * factor; // returns a function
}
const double = multiplier(2);
console.log(double(5)); // 10

// ============================================
// 13. Temporal Dead Zone (TDZ)
// ============================================
/*
The period between entering a block scope and the variable's declaration
where accessing let/const throws a ReferenceError.
*/

{
  // TDZ starts for 'x'
  // console.log(x); // ReferenceError: Cannot access 'x' before initialization
  let x = 10; // TDZ ends
  console.log(x); // 10
}

// typeof also throws in TDZ
// console.log(typeof undeclaredVar); // "undefined" (no error)
// console.log(typeof tdzVar);       // ReferenceError
// let tdzVar = 5;

// ============================================
// 14. call, apply, bind
// ============================================
/*
All three explicitly set the value of 'this'.

call  — invokes immediately, args passed individually
apply — invokes immediately, args passed as array
bind  — returns NEW function with 'this' bound (doesn't invoke)
*/

function introduce(city, country) {
  console.log(`${this.name} from ${city}, ${country}`);
}
const user = { name: "Vikas" };

introduce.call(user, "Delhi", "India"); // Vikas from Delhi, India
introduce.apply(user, ["Delhi", "India"]); // Vikas from Delhi, India
const boundFn = introduce.bind(user, "Delhi", "India");
boundFn(); // Vikas from Delhi, India

// Polyfill of bind
Function.prototype.myBind = function (context, ...args) {
  const fn = this;
  return function (...newArgs) {
    return fn.apply(context, [...args, ...newArgs]);
  };
};

// ============================================
// 15. Currying
// ============================================
/*
Transforming f(a, b, c) into f(a)(b)(c).
Each function takes one argument and returns another function.
*/

// Simple curry
const add = (a) => (b) => (c) => a + b + c;
console.log(add(1)(2)(3)); // 6

// Generic curry function
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn(...args);
    }
    return (...nextArgs) => curried(...args, ...nextArgs);
  };
}

const sum3 = (a, b, c) => a + b + c;
const curriedSum = curry(sum3);
console.log(curriedSum(1)(2)(3)); // 6
console.log(curriedSum(1, 2)(3)); // 6
console.log(curriedSum(1)(2, 3)); // 6

// ============================================
// 16. Output-Based Questions (VERY COMMON)
// ============================================

// Q1: var in loop
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 1000);
}
// Output: 3, 3, 3 (var is function-scoped, shared reference)

// Fix with let (block-scoped):
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 1000);
}
// Output: 0, 1, 2

// Fix with IIFE:
for (var i = 0; i < 3; i++) {
  (function (j) {
    setTimeout(() => console.log(j), 1000);
  })(i);
}
// Output: 0, 1, 2

// Q2: typeof
console.log(typeof null); // "object" (historical JS bug)
console.log(typeof undefined); // "undefined"
console.log(typeof NaN); // "number"
console.log(typeof function () {}); // "function"
console.log(typeof []); // "object"

// Q3: Object comparison
console.log({} === {}); // false (different references)
console.log([] === []); // false (different references)
console.log("" == false); // true (both coerce to 0)

// ============================================
// 17. WeakMap vs Map
// ============================================
/*
| Feature          | Map            | WeakMap           |
|------------------|----------------|-------------------|
| Key types        | Any            | Objects only      |
| Garbage collected| No             | Yes (weakly held) |
| Iterable         | Yes            | No                |
| has size property| Yes            | No                |
| Use case         | General cache  | Private data, DOM metadata |
*/

const map = new Map();
map.set("key", "value");
map.set(123, "number key");

const weakMap = new WeakMap();
let objKey = { id: 1 };
weakMap.set(objKey, "private data");
// objKey = null; → entry will be garbage collected

// ============================================
// 18. Generator Functions
// ============================================
/*
- Defined with function* syntax
- yield pauses execution, next() resumes
- Returns an iterator with { value, done }
- Useful for lazy evaluation, infinite sequences
*/

function* idGenerator() {
  let id = 1;
  while (true) {
    yield id++;
  }
}
const gen = idGenerator();
console.log(gen.next().value); // 1
console.log(gen.next().value); // 2
console.log(gen.next().value); // 3

// Practical: paginated data fetching
function* paginate(items, pageSize) {
  for (let i = 0; i < items.length; i += pageSize) {
    yield items.slice(i, i + pageSize);
  }
}

// ============================================
// 19. Memoization
// ============================================
/*
Caching results of expensive function calls.
If same input comes again, return cached result instead of recalculating.
*/

function memoize(fn) {
  const cache = new Map();
  return function (...args) {
    const key = JSON.stringify(args);
    if (cache.has(key)) return cache.get(key);
    const result = fn(...args);
    cache.set(key, result);
    return result;
  };
}

const factorial = memoize(function (n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
});
console.log(factorial(5)); // 120 (calculated)
console.log(factorial(5)); // 120 (from cache)

// ============================================
// 20. ES6+ Features
// ============================================

// Destructuring
const { name, age } = { name: "Vikas", age: 25 };
const [first, ...rest] = [1, 2, 3, 4]; // first=1, rest=[2,3,4]

// Template Literals
const greeting = `Hello ${name}, you are ${age} years old`;

// Optional Chaining
const user2 = { profile: { address: { city: "Delhi" } } };
console.log(user2?.profile?.address?.city); // "Delhi"
console.log(user2?.settings?.theme); // undefined (no error)

// Nullish Coalescing
const val = null ?? "default"; // "default"
const val2 = 0 ?? "default"; // 0 (only null/undefined triggers ??)
const val3 = 0 || "default"; // "default" (falsy triggers ||)

// Spread & Rest
const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5]; // [1, 2, 3, 4, 5]
function sum2(...nums) {
  return nums.reduce((a, b) => a + b, 0);
}

// ============================================
// 21. Polyfills (COMMONLY ASKED)
// ============================================

// Polyfill: Array.map
Array.prototype.myMap = function (cb) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    result.push(cb(this[i], i, this));
  }
  return result;
};

// Polyfill: Array.filter
Array.prototype.myFilter = function (cb) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    if (cb(this[i], i, this)) result.push(this[i]);
  }
  return result;
};

// Polyfill: Array.reduce
Array.prototype.myReduce = function (cb, initialValue) {
  let acc = initialValue !== undefined ? initialValue : this[0];
  let startIndex = initialValue !== undefined ? 0 : 1;
  for (let i = startIndex; i < this.length; i++) {
    acc = cb(acc, this[i], i, this);
  }
  return acc;
};

// Polyfill: Function.bind
Function.prototype.myBind2 = function (context, ...args) {
  const fn = this;
  return function (...newArgs) {
    return fn.apply(context, [...args, ...newArgs]);
  };
};

// Polyfill: Promise.all
function promiseAll(promises) {
  return new Promise((resolve, reject) => {
    const results = [];
    let completed = 0;
    promises.forEach((p, index) => {
      Promise.resolve(p)
        .then((value) => {
          results[index] = value;
          completed++;
          if (completed === promises.length) resolve(results);
        })
        .catch(reject);
    });
  });
}

// Polyfill: Flat array (any depth)
function flattenArray(arr, depth = Infinity) {
  const result = [];
  for (const item of arr) {
    if (Array.isArray(item) && depth > 0) {
      result.push(...flattenArray(item, depth - 1));
    } else {
      result.push(item);
    }
  }
  return result;
}
console.log(flattenArray([1, [2, [3, [4]]]])); // [1, 2, 3, 4]

// ============================================
// 22. Design Patterns
// ============================================

// Singleton
const Singleton = (() => {
  let instance;
  function createInstance() {
    return { id: Math.random() };
  }
  return {
    getInstance: () => {
      if (!instance) instance = createInstance();
      return instance;
    },
  };
})();

// Observer Pattern
class EventEmitter {
  constructor() {
    this.events = {};
  }
  on(event, cb) {
    (this.events[event] ||= []).push(cb);
  }
  emit(event, ...args) {
    (this.events[event] || []).forEach((cb) => cb(...args));
  }
  off(event, cb) {
    this.events[event] = (this.events[event] || []).filter((fn) => fn !== cb);
  }
}

// Module Pattern (data privacy)
const Calculator = (() => {
  let result = 0; // private
  return {
    add: (n) => {
      result += n;
      return Calculator;
    },
    getResult: () => result,
  };
})();

// ============================================
// 23. Miscellaneous Quick Answers
// ============================================
/*
Q: Difference between null and undefined?
A: undefined = variable declared but not assigned
   null = intentional absence of value (assigned by developer)

Q: What is IIFE?
A: Immediately Invoked Function Expression - runs as soon as defined
   (function() { console.log("runs immediately"); })();

Q: What is event bubbling vs capturing?
A: Bubbling: event goes from target UP to root (default)
   Capturing: event goes from root DOWN to target
   addEventListener(event, handler, true) → capturing phase

Q: What is Symbol?
A: Unique, immutable primitive. Used for object property keys to avoid collisions.
   const id = Symbol('id');
   obj[id] = "hidden value";

Q: What is Proxy?
A: Object that wraps another object and intercepts operations (get, set, delete, etc.)
   const proxy = new Proxy(target, { get(obj, prop) { ... } });

Q: Object.freeze vs Object.seal?
A: freeze: no add, delete, or modify properties (shallow)
   seal: no add or delete, but CAN modify existing properties
*/
