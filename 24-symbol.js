// ============================================
// SYMBOL in JavaScript
// ============================================

/*
DEFINITION (Simple Language):
-----------------------------
Symbol ek primitive data type hai jo UNIQUE aur IMMUTABLE values banata hai.
Har Symbol alag hota hai — chahe same description do, dono different honge.
Main use: Object properties ke naam conflict na ho.

REAL WORLD EXAMPLE:
-------------------
Symbol = Aadhar card number
- Har insaan ka Aadhar UNIQUE hai
- Chahe 2 logon ka naam "Rahul" ho, unke Aadhar different hain
- Koi duplicate nahi bana sakta

Use case: Agar 2 libraries same object mein property add karein,
Symbol se guarantee hoti hai ki naam clash nahi hoga.
*/

// ============================================
// Creating Symbols
// ============================================

const sym1 = Symbol();
const sym2 = Symbol();
console.log(sym1 === sym2); // false — har Symbol unique hai!

const sym3 = Symbol("description"); // Description for debugging
const sym4 = Symbol("description");
console.log(sym3 === sym4); // false — same description but different Symbols!

console.log(sym3.toString()); // "Symbol(description)"
console.log(sym3.description); // "description"

// ============================================
// USE CASE 1: Unique Object Property Keys
// ============================================

const id = Symbol("id");
const name = Symbol("name");

const user = {
  [id]: 123,
  [name]: "Rahul",
  name: "Rahul Sharma", // String "name" aur Symbol "name" different hain!
};

console.log(user[id]); // 123
console.log(user[name]); // "Rahul"
console.log(user.name); // "Rahul Sharma"

// Symbol properties for...in loop mein nahi aate!
for (let key in user) {
  console.log(key); // Sirf "name" (string wala)
}

console.log(Object.keys(user)); // ["name"] — Symbols nahi
console.log(Object.getOwnPropertySymbols(user)); // [Symbol(id), Symbol(name)]

// ============================================
// USE CASE 2: Private-like Properties
// ============================================

const _password = Symbol("password");
const _validate = Symbol("validate");

class User {
  constructor(name, password) {
    this.name = name;
    this[_password] = password; // "Private" — easily accessible nahi
  }

  [_validate](input) {
    return input === this[_password];
  }

  login(input) {
    if (this[_validate](input)) {
      console.log(`${this.name} logged in!`);
    } else {
      console.log("Invalid password!");
    }
  }
}

const u = new User("Rahul", "secret123");
u.login("secret123"); // "Rahul logged in!"
console.log(u.name); // "Rahul"
// u[_password] — Symbol access ke bina mushkil hai

// ============================================
// USE CASE 3: Enum-like Constants
// ============================================

const STATUS = {
  PENDING: Symbol("pending"),
  ACTIVE: Symbol("active"),
  INACTIVE: Symbol("inactive"),
};

function handleStatus(status) {
  switch (status) {
    case STATUS.PENDING:
      console.log("Waiting...");
      break;
    case STATUS.ACTIVE:
      console.log("Active!");
      break;
    case STATUS.INACTIVE:
      console.log("Inactive");
      break;
  }
}

handleStatus(STATUS.ACTIVE); // "Active!"
// Koi accidentally "active" string pass nahi kar sakta — type safe!

// ============================================
// USE CASE 4: Prevent Property Name Collision (Libraries)
// ============================================

// Library A adds a method
const libraryA_method = Symbol("serialize");

// Library B also adds a method
const libraryB_method = Symbol("serialize");

const obj = {};
obj[libraryA_method] = () => "Library A serialization";
obj[libraryB_method] = () => "Library B serialization";

// No collision! Dono independent hain
console.log(obj[libraryA_method]()); // "Library A serialization"
console.log(obj[libraryB_method]()); // "Library B serialization"

// ============================================
// Symbol.for() — Global Symbol Registry
// ============================================

// Symbol.for() same key ke liye SAME symbol return karta hai (globally)
const globalSym1 = Symbol.for("app.id");
const globalSym2 = Symbol.for("app.id");
console.log(globalSym1 === globalSym2); // true! (same reference)

// Symbol.keyFor() — key wapas nikalo
console.log(Symbol.keyFor(globalSym1)); // "app.id"

// Regular Symbol ka key nahi milta
const localSym = Symbol("local");
console.log(Symbol.keyFor(localSym)); // undefined

// ============================================
// Well-Known Symbols (Built-in)
// ============================================

// Symbol.iterator — object ko iterable banao
const range = {
  from: 1,
  to: 5,
  [Symbol.iterator]() {
    let current = this.from;
    const last = this.to;
    return {
      next() {
        return current <= last
          ? { value: current++, done: false }
          : { done: true };
      },
    };
  },
};

console.log([...range]); // [1, 2, 3, 4, 5]
for (const num of range) {
  console.log(num); // 1, 2, 3, 4, 5
}

// Symbol.toPrimitive — type conversion customize
class Money {
  constructor(amount, currency) {
    this.amount = amount;
    this.currency = currency;
  }

  [Symbol.toPrimitive](hint) {
    if (hint === "number") return this.amount;
    if (hint === "string") return `${this.amount} ${this.currency}`;
    return this.amount; // default
  }
}

const price = new Money(100, "INR");
console.log(+price); // 100 (number)
console.log(`${price}`); // "100 INR" (string)
console.log(price + 50); // 150 (default → number)

// ============================================
// WELL-KNOWN SYMBOLS LIST:
// ============================================
/*
| Symbol                  | Purpose                          |
|------------------------|----------------------------------|
| Symbol.iterator        | for...of loop enable karo        |
| Symbol.toPrimitive     | Type conversion customize        |
| Symbol.hasInstance      | instanceof behavior change       |
| Symbol.species         | Derived class ka constructor     |
| Symbol.toStringTag     | Object.prototype.toString        |
| Symbol.asyncIterator   | for await...of enable karo       |
*/

// ============================================
// INTERVIEW TIP:
// - Symbol = unique, immutable primitive
// - Main use: property name collision avoid karna
// - for...in aur Object.keys() mein nahi aate
// - Symbol.for() = global registry (shared)
// - Well-known symbols = JS internals customize karna
// - Real use: libraries, frameworks, enums, iterators
// ============================================
