// ============================================
// Object.defineProperty — Getters & Setters
// ============================================

/*
DEFINITION (Simple Language):
-----------------------------
Object.defineProperty se tum kisi object ki property ke behavior ko 
control kar sakte ho — jaise read-only banana, hide karna, ya custom 
getter/setter lagana.

Getter = Jab property READ karo tab kya ho
Setter = Jab property WRITE karo tab kya ho

REAL WORLD EXAMPLE:
-------------------
Getter = Bank account balance check karna (you ask, it calculates and returns)
Setter = ATM mein pin change karna (validation hoti hai, direct set nahi hota)

Object.defineProperty = Property pe security guard lagana
- Configurable: Guard hata sakte ho ya nahi
- Enumerable: Property dikhegi listing mein ya nahi
- Writable: Change kar sakte ho ya nahi
*/

// ============================================
// Basic Object.defineProperty
// ============================================

const person = {};

Object.defineProperty(person, "name", {
  value: "Rahul",
  writable: true, // Change kar sakte hain
  enumerable: true, // for...in mein dikhega
  configurable: true, // Delete/redefine kar sakte hain
});

console.log(person.name); // "Rahul"

// ============================================
// Property Descriptors (Flags)
// ============================================

const config = {};

// Read-only property
Object.defineProperty(config, "API_KEY", {
  value: "abc123xyz",
  writable: false, // ❌ Change nahi hoga
  enumerable: true,
  configurable: false, // ❌ Delete/redefine nahi hoga
});

config.API_KEY = "hacked"; // Silently fails (strict mode mein TypeError)
console.log(config.API_KEY); // "abc123xyz" — unchanged!

// Hidden property (enumerable: false)
Object.defineProperty(config, "SECRET", {
  value: "hidden_value",
  enumerable: false, // Object.keys() mein nahi aayega
});

console.log(Object.keys(config)); // ["API_KEY"] — SECRET nahi dikha
console.log(config.SECRET); // "hidden_value" — direct access still works

// ============================================
// GETTERS & SETTERS
// ============================================

const user = {
  firstName: "Rahul",
  lastName: "Sharma",

  // Getter — property ki tarah access karo but function chalta hai
  get fullName() {
    return `${this.firstName} ${this.lastName}`;
  },

  // Setter — assignment karo but function chalta hai
  set fullName(value) {
    const parts = value.split(" ");
    this.firstName = parts[0];
    this.lastName = parts[1];
  },
};

console.log(user.fullName); // "Rahul Sharma" (getter called)
user.fullName = "Amit Kumar"; // setter called
console.log(user.firstName); // "Amit"
console.log(user.lastName); // "Kumar"

// ============================================
// defineProperty with Getter/Setter
// ============================================

const product = {
  _price: 100, // Convention: _ means "internal"
};

Object.defineProperty(product, "price", {
  get() {
    return `₹${this._price}`;
  },
  set(value) {
    if (value < 0) {
      throw new Error("Price cannot be negative!");
    }
    this._price = value;
  },
  enumerable: true,
});

console.log(product.price); // "₹100"
product.price = 200;
console.log(product.price); // "₹200"
// product.price = -50;      // ❌ Error: Price cannot be negative!

// ============================================
// USE CASE 1: Validation
// ============================================

function createUser(name, age) {
  const user = { name };

  let _age = age;

  Object.defineProperty(user, "age", {
    get() {
      return _age;
    },
    set(value) {
      if (typeof value !== "number") throw TypeError("Age must be number");
      if (value < 0 || value > 150) throw RangeError("Invalid age");
      _age = value;
    },
    enumerable: true,
  });

  return user;
}

const u = createUser("Rahul", 25);
console.log(u.age); // 25
u.age = 30; // ✅ OK
// u.age = -5;       // ❌ RangeError
// u.age = "old";    // ❌ TypeError

// ============================================
// USE CASE 2: Computed Properties
// ============================================

const circle = { radius: 5 };

Object.defineProperty(circle, "area", {
  get() {
    return Math.PI * this.radius * this.radius;
  },
  enumerable: true,
});

Object.defineProperty(circle, "circumference", {
  get() {
    return 2 * Math.PI * this.radius;
  },
  enumerable: true,
});

console.log(circle.area); // 78.54...
console.log(circle.circumference); // 31.42...
circle.radius = 10;
console.log(circle.area); // 314.16... (auto-updated!)

// ============================================
// USE CASE 3: Logging/Tracking Changes
// ============================================

function observable(obj) {
  const handlers = {};

  Object.keys(obj).forEach((key) => {
    let value = obj[key];
    handlers[key] = [];

    Object.defineProperty(obj, key, {
      get() {
        return value;
      },
      set(newValue) {
        const oldValue = value;
        value = newValue;
        handlers[key].forEach((fn) => fn(oldValue, newValue));
      },
    });
  });

  obj.onChange = function (prop, handler) {
    if (handlers[prop]) handlers[prop].push(handler);
  };

  return obj;
}

const state = observable({ count: 0, name: "App" });
state.onChange("count", (oldVal, newVal) => {
  console.log(`count changed: ${oldVal} → ${newVal}`);
});

state.count = 1; // "count changed: 0 → 1"
state.count = 5; // "count changed: 1 → 5"

// ============================================
// Object.defineProperties — Multiple at once
// ============================================

const car = {};

Object.defineProperties(car, {
  brand: { value: "Toyota", writable: false, enumerable: true },
  model: { value: "Camry", writable: false, enumerable: true },
  _speed: { value: 0, writable: true, enumerable: false },
  speed: {
    get() {
      return `${this._speed} km/h`;
    },
    set(val) {
      this._speed = Math.max(0, Math.min(val, 200));
    },
    enumerable: true,
  },
});

car.speed = 250; // Capped at 200
console.log(car.speed); // "200 km/h"
console.log(Object.keys(car)); // ["brand", "model", "speed"] — _speed hidden

// ============================================
// getOwnPropertyDescriptor — Check flags
// ============================================

const descriptor = Object.getOwnPropertyDescriptor(car, "brand");
console.log(descriptor);
// { value: "Toyota", writable: false, enumerable: true, configurable: false }

// ============================================
// INTERVIEW TIP:
// - defineProperty: fine-grained control over properties
// - Getter: computed property (no parentheses needed)
// - Setter: validation + side effects on assignment
// - Used internally by Vue 2 reactivity system
// - writable: false = read-only
// - enumerable: false = hidden from loops/keys
// - configurable: false = cannot delete or redefine
// ============================================
