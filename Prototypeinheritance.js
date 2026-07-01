// ============================================================
// PROTOTYPAL INHERITANCE IN JAVASCRIPT
// ============================================================

/*
=== DEFINITION ===

Prototypal Inheritance: JavaScript mein objects directly dusre objects se inherit karte hain.
Koi class blueprint nahi hota — ek object dusre object ka prototype ban jaata hai.

Classical Inheritance: Languages jaise Java, C++ mein "class" ek blueprint hoti hai,
aur objects us class ke instances hote hain. Inheritance class-to-class hoti hai.

=== KEY DIFFERENCE ===

| Feature              | Classical (Java/C++)              | Prototypal (JavaScript)            |
|----------------------|-----------------------------------|------------------------------------|
| Mechanism            | Class se class inherit karti hai  | Object se object inherit karta hai |
| Blueprint            | Class ek abstract blueprint hai   | Koi blueprint nahi, sirf objects   |
| Keyword              | class, extends                    | Object.create, __proto__, prototype|
| Instance creation    | new ClassName()                   | Object.create(prototypeObj)        |
| Flexibility          | Rigid hierarchy                   | Dynamic, runtime pe change ho sakti|
| Memory               | Har instance ka apna copy         | Shared via prototype chain         |

=== HOW PROTOTYPE CHAIN WORKS ===

Jab tum kisi object ki property access karte ho:
1. Pehle object mein khud dhundta hai
2. Nahi mila → uske [[Prototype]] (i.e. __proto__) mein dhundta hai
3. Wahan bhi nahi mila → uske prototype ke prototype mein dhundta hai
4. Jab tak null nahi mil jaata (chain ka end)

*/

// ============================================================
// EXAMPLE 1: Object.create() — Pure Prototypal Inheritance
// ============================================================

const animal = {
  isAlive: true,
  eat() {
    console.log(`${this.name} is eating.`);
  },
  sleep() {
    console.log(`${this.name} is sleeping.`);
  }
};

// dog inherits from animal — NO class involved!
const dog = Object.create(animal);
dog.name = "Bruno";
dog.bark = function () {
  console.log(`${this.name} says: Woof!`);
};

dog.eat();   // Bruno is eating.  (inherited from animal)
dog.bark();  // Bruno says: Woof! (own method)
dog.sleep(); // Bruno is sleeping. (inherited from animal)

console.log(dog.isAlive); // true (inherited)
console.log(dog.hasOwnProperty("name")); // true (own property)
console.log(dog.hasOwnProperty("eat"));  // false (inherited)

// Prototype chain verification
console.log(Object.getPrototypeOf(dog) === animal); // true


// ============================================================
// EXAMPLE 2: Constructor Function + prototype (Old School Way)
// ============================================================

function Person(name, age) {
  this.name = name;
  this.age = age;
}

// Methods prototype pe daalo — sab instances share karenge
Person.prototype.greet = function () {
  console.log(`Hi, I'm ${this.name}, age ${this.age}`);
};

Person.prototype.isHuman = true;

function Developer(name, age, language) {
  Person.call(this, name, age); // Parent constructor call (super jaisa)
  this.language = language;
}

// Inheritance setup: Developer.prototype → Person.prototype
Developer.prototype = Object.create(Person.prototype);
Developer.prototype.constructor = Developer; // Fix constructor reference

Developer.prototype.code = function () {
  console.log(`${this.name} codes in ${this.language}`);
};

const dev1 = new Developer("Vikas", 25, "JavaScript");
dev1.greet(); // Hi, I'm Vikas, age 25 (inherited from Person)
dev1.code();  // Vikas codes in JavaScript (own method)
console.log(dev1.isHuman); // true (inherited from Person.prototype)

// Prototype chain: dev1 → Developer.prototype → Person.prototype → Object.prototype → null


// ============================================================
// EXAMPLE 3: ES6 class (Syntactic Sugar — internally prototypal hi hai)
// ============================================================

class Vehicle {
  constructor(brand, speed) {
    this.brand = brand;
    this.speed = speed;
  }

  drive() {
    console.log(`${this.brand} is driving at ${this.speed} km/h`);
  }
}

class Car extends Vehicle {
  constructor(brand, speed, type) {
    super(brand, speed); // Parent constructor
    this.type = type;
  }

  showType() {
    console.log(`${this.brand} is a ${this.type}`);
  }
}

const myCar = new Car("Toyota", 120, "SUV");
myCar.drive();    // Toyota is driving at 120 km/h (inherited)
myCar.showType(); // Toyota is a SUV (own)

// PROOF: ES6 class is still prototypal under the hood
console.log(typeof Vehicle); // "function" — class is just a function!
console.log(myCar.__proto__ === Car.prototype); // true
console.log(Car.prototype.__proto__ === Vehicle.prototype); // true


// ============================================================
// EXAMPLE 4: INTERVIEW QUESTION — Prototype Chain Lookup
// ============================================================

/*
Q: What will be the output?
*/

function Shape() {}
Shape.prototype.area = 0;
Shape.prototype.getArea = function () {
  return this.area;
};

function Circle(radius) {
  this.radius = radius;
  this.area = Math.PI * radius * radius; // Own property — shadows prototype's area
}

Circle.prototype = Object.create(Shape.prototype);
Circle.prototype.constructor = Circle;

const c = new Circle(5);
console.log(c.getArea());       // 78.53... (apna area use hoga, prototype ka nahi)
console.log(c.hasOwnProperty("area"));    // true (own)
console.log(c.hasOwnProperty("getArea")); // false (inherited from Shape.prototype)


// ============================================================
// EXAMPLE 5: INTERVIEW QUESTION — Property Shadowing
// ============================================================

const parent = {
  name: "Parent",
  greet() {
    return `Hello from ${this.name}`;
  }
};

const child = Object.create(parent);
child.name = "Child"; // Shadows parent.name

console.log(child.greet()); // "Hello from Child" — this refers to child
console.log(parent.greet()); // "Hello from Parent"

// Delete child's own property
delete child.name;
console.log(child.greet()); // "Hello from Parent" — ab prototype se milega


// ============================================================
// EXAMPLE 6: INTERVIEW QUESTION — hasOwnProperty vs in operator
// ============================================================

const base = { x: 10 };
const derived = Object.create(base);
derived.y = 20;

console.log("x" in derived);                  // true (prototype chain mein hai)
console.log("y" in derived);                  // true (own property)
console.log(derived.hasOwnProperty("x"));     // false (inherited)
console.log(derived.hasOwnProperty("y"));     // true (own)


// ============================================================
// EXAMPLE 7: INTERVIEW QUESTION — instanceof & prototype chain
// ============================================================

function Animal(name) {
  this.name = name;
}

function Dog(name, breed) {
  Animal.call(this, name);
  this.breed = breed;
}

Dog.prototype = Object.create(Animal.prototype);
Dog.prototype.constructor = Dog;

const myDog = new Dog("Max", "Labrador");

console.log(myDog instanceof Dog);    // true
console.log(myDog instanceof Animal); // true
console.log(myDog instanceof Object); // true

// instanceof checks prototype chain:
// myDog.__proto__ → Dog.prototype → Animal.prototype → Object.prototype


// ============================================================
// EXAMPLE 8: INTERVIEW QUESTION — Modifying prototype at runtime
// ============================================================

function User(name) {
  this.name = name;
}

const user1 = new User("Alice");

// Add method AFTER creating instance — still works!
User.prototype.sayHi = function () {
  console.log(`Hi, I'm ${this.name}`);
};

user1.sayHi(); // "Hi, I'm Alice" — prototype is LIVE reference, not a copy!

/*
  Yeh Classical Inheritance mein possible nahi hota.
  Java mein agar class compile ho gayi, toh runtime pe method add nahi kar sakte.
  JavaScript mein prototype dynamic hai — runtime pe modify ho sakta hai.
*/


// ============================================================
// EXAMPLE 9: INTERVIEW QUESTION — Object.create(null)
// ============================================================

const pureObj = Object.create(null);
pureObj.key = "value";

console.log(pureObj.toString);           // undefined — no prototype chain!
console.log(pureObj.hasOwnProperty);     // undefined
// console.log(pureObj.hasOwnProperty("key")); // ERROR!

// Use case: Clean dictionary/map without any inherited methods
// Useful for preventing prototype pollution attacks


// ============================================================
// SUMMARY — Interview ke liye yaad rakhne wali baatein
// ============================================================

/*
1. JavaScript mein KOI true class nahi hai — ES6 `class` sirf syntactic sugar hai.
   Internally sab kuch prototype-based hai.

2. Har object ka ek hidden [[Prototype]] hota hai (accessible via __proto__ or Object.getPrototypeOf).

3. Prototype Chain: obj → obj.__proto__ → obj.__proto__.__proto__ → ... → null

4. Methods prototype pe rakho (shared memory), properties constructor mein (unique per instance).

5. Object.create(proto) — naya object banata hai jiska prototype `proto` hoga.

6. Classical vs Prototypal:
   - Classical: Class → Instance (rigid, compile-time)
   - Prototypal: Object → Object (flexible, runtime)

7. Property Shadowing: Agar object pe property hai, toh prototype ki same-name property 
   "shadow" ho jaati hai (access nahi hoti unless delete karo).

8. hasOwnProperty() sirf OWN properties check karta hai, `in` operator puri chain check karta hai.

9. Prototype is a LIVE link — changes reflect immediately in all instances.

10. Object.create(null) se bina prototype ka object banta hai — prototype pollution se safe.
*/
