// ============================================
// CALL, APPLY, BIND in JavaScript
// ============================================

/*
DEFINITION (Simple Language):
-----------------------------
call, apply, bind — teeno ka kaam hai kisi function mein "this" ko 
manually set karna. Matlab tum decide karo ki function kis object ke 
context mein chale.

call: Function turant execute karo, arguments ek-ek karke do
apply: Function turant execute karo, arguments array mein do
bind: Function execute NAHI karta — naya function return karta hai jisme this fix hai

REAL WORLD EXAMPLE:
-------------------
Socho ek mechanic hai (function) jo kisi bhi gaadi (object) ko repair kar sakta hai:
- call = "Abhi iss gaadi ko repair karo" (immediate, args one by one)
- apply = "Abhi iss gaadi ko repair karo, yeh saman hai" (immediate, args as list)
- bind = "Iss mechanic ko permanently iss garage mein fix kar do" (permanent binding)
*/

// ============================================
// Basic Setup
// ============================================

const person = {
  name: "Rahul",
  city: "Delhi",
};

function greet(greeting, punctuation) {
  console.log(
    `${greeting}, main ${this.name} hoon ${this.city} se${punctuation}`,
  );
}

// ============================================
// CALL — Turant execute, arguments alag-alag
// ============================================

greet.call(person, "Hello", "!");
// "Hello, main Rahul hoon Delhi se!"

greet.call({ name: "Priya", city: "Mumbai" }, "Hi", ".");
// "Hi, main Priya hoon Mumbai se."

// ============================================
// APPLY — Turant execute, arguments array mein
// ============================================

greet.apply(person, ["Namaste", "!!"]);
// "Namaste, main Rahul hoon Delhi se!!"

// Useful jab arguments already array mein hon
const args = ["Hey", "..."];
greet.apply(person, args);
// "Hey, main Rahul hoon Delhi se..."

// ============================================
// BIND — Execute NAHI karta, naya function return karta hai
// ============================================

const greetRahul = greet.bind(person);
greetRahul("Hola", "!"); // "Hola, main Rahul hoon Delhi se!"

// Partial application with bind
const greetRahulHello = greet.bind(person, "Hello");
greetRahulHello("!"); // "Hello, main Rahul hoon Delhi se!"

// ============================================
// Real Use Case 1: Method Borrowing
// ============================================

const calculator = {
  numbers: [1, 2, 3, 4, 5],
  sum() {
    return this.numbers.reduce((acc, num) => acc + num, 0);
  },
};

const anotherList = { numbers: [10, 20, 30] };

// calculator ka sum method use karo anotherList ke liye
console.log(calculator.sum.call(anotherList)); // 60

// ============================================
// Real Use Case 2: Array-like to Array
// ============================================

function example() {
  // arguments array-like hai but array nahi
  const argsArray = Array.prototype.slice.call(arguments);
  console.log(argsArray); // Ab proper array hai
}
example(1, 2, 3);

// Modern alternative: [...arguments] ya Array.from(arguments)

// ============================================
// Real Use Case 3: Math.max with Array
// ============================================

const numbers = [5, 2, 8, 1, 9, 3];

// apply se array spread kar sakte hain (purana tarika)
console.log(Math.max.apply(null, numbers)); // 9

// Modern: spread operator
console.log(Math.max(...numbers)); // 9

// ============================================
// Real Use Case 4: Event Handler mein bind
// ============================================

class Button {
  constructor(label) {
    this.label = label;
  }

  handleClick() {
    console.log(`${this.label} clicked!`);
  }
}

const btn = new Button("Submit");

// ❌ Without bind — this lost ho jayega
// document.getElementById('btn').addEventListener('click', btn.handleClick);

// ✅ With bind — this fix ho gaya
// document.getElementById('btn').addEventListener('click', btn.handleClick.bind(btn));

// ============================================
// Real Use Case 5: Inherit Constructor
// ============================================

function Animal(name, sound) {
  this.name = name;
  this.sound = sound;
}

function Dog(name) {
  Animal.call(this, name, "Bark"); // Parent constructor call kiya
  this.type = "Dog";
}

const myDog = new Dog("Tommy");
console.log(myDog); // { name: "Tommy", sound: "Bark", type: "Dog" }

// ============================================
// POLYFILL — Implement your own bind
// ============================================

Function.prototype.myBind = function (context, ...boundArgs) {
  const fn = this;
  return function (...args) {
    return fn.apply(context, [...boundArgs, ...args]);
  };
};

const boundGreet = greet.myBind(person, "Custom");
boundGreet("!"); // Works same as native bind

// ============================================
// COMPARISON TABLE
// ============================================
/*
| Feature    | call           | apply          | bind                |
|-----------|----------------|----------------|---------------------|
| Executes  | ✅ Immediately | ✅ Immediately | ❌ Returns function |
| Args      | One by one     | Array          | One by one          |
| Returns   | Function result| Function result| New function        |
| Use case  | Method borrow  | Array args     | Event handlers      |
*/

// ============================================
// INTERVIEW TIP:
// - call = C for Comma separated args
// - apply = A for Array args
// - bind = B for Bind permanently (returns new fn)
// - Polyfill of bind is very common interview question
// - Arrow functions mein call/apply/bind ka koi asar nahi hota
// ============================================
