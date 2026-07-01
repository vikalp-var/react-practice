// ============================================
// THIS KEYWORD in JavaScript
// ============================================

/*
DEFINITION (Simple Language):
-----------------------------
"this" ek special keyword hai jo batata hai ki currently kaun sa object 
function ko call kar raha hai. Jaise real life mein "main" word ka matlab
depend karta hai ki kaun bol raha hai — waise hi "this" ka value depend 
karta hai ki function ko KAISE call kiya gaya.

REAL WORLD EXAMPLE:
-------------------
Socho ek ID card hai jisme likha hai "Main yahan kaam karta hoon" —
- Agar Rahul ID card padhta hai toh "Main" = Rahul
- Agar Priya ID card padhti hai toh "Main" = Priya
- Card same hai, lekin "Main" (this) badal gaya context ke hisaab se
*/

// ============================================
// RULE 1: Default Binding (Global Context)
// ============================================
// Jab function ko simply call karte hain bina kisi object ke

function showThis() {
  console.log(this); // Browser mein: window, Node mein: global
}
showThis();

// Strict mode mein:
("use strict");
function showThisStrict() {
  console.log(this); // undefined
}

// ============================================
// RULE 2: Implicit Binding (Object ke saath)
// ============================================
// Jab function kisi object ka method hai

const person = {
  name: "Rahul",
  greet() {
    console.log(`Hello, main ${this.name} hoon`); // this = person
  },
};
person.greet(); // "Hello, main Rahul hoon"

// ============================================
// RULE 3: Explicit Binding (call, apply, bind)
// ============================================
// Jab hum manually batate hain ki this kya hoga

function introduce(city, age) {
  console.log(`Main ${this.name} hoon, ${city} se, ${age} saal ka`);
}

const user = { name: "Vikas" };

introduce.call(user, "Delhi", 25); // call — arguments alag alag
introduce.apply(user, ["Delhi", 25]); // apply — arguments array mein
const boundFn = introduce.bind(user, "Delhi", 25); // bind — new function return karta hai
boundFn();

// ============================================
// RULE 4: new Binding (Constructor Function)
// ============================================
// Jab function ko "new" ke saath call karte hain

function Car(brand) {
  this.brand = brand; // this = newly created object
}
const myCar = new Car("Toyota");
console.log(myCar.brand); // "Toyota"

// ============================================
// RULE 5: Arrow Function (Lexical this)
// ============================================
// Arrow function ka apna this NAHI hota — parent se inherit karta hai

const team = {
  name: "CSK",
  players: ["Dhoni", "Jadeja"],
  showPlayers() {
    // Arrow function — this = team (parent se mila)
    this.players.forEach((player) => {
      console.log(`${player} plays for ${this.name}`);
    });
  },
};
team.showPlayers();
// "Dhoni plays for CSK"
// "Jadeja plays for CSK"

// ============================================
// COMMON TRAP: this lost ho jana
// ============================================

const obj = {
  name: "Test",
  getName() {
    return this.name;
  },
};

const fn = obj.getName; // method ko variable mein rakha
console.log(fn()); // undefined — this lost ho gaya!

// Fix: bind use karo
const fixedFn = obj.getName.bind(obj);
console.log(fixedFn()); // "Test"

// ============================================
// INTERVIEW TIP:
// Priority: new > explicit (call/apply/bind) > implicit (obj.method) > default (global)
// Arrow functions IGNORE all these rules — always lexical
// ============================================
