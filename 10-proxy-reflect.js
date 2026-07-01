// ============================================
// PROXY & REFLECT in JavaScript
// ============================================

/*
DEFINITION (Simple Language):
-----------------------------
PROXY: Ek wrapper jo kisi object ke basic operations (read, write, delete) 
ko intercept karta hai. Tum decide kar sakte ho ki kya hoga jab koi 
property read kare, set kare, ya delete kare.

REFLECT: Ek utility object jo object ke default operations ko safely 
perform karta hai. Proxy ke andar use hota hai.

REAL WORLD EXAMPLE:
-------------------
PROXY = Security Guard at office gate
- Koi bhi andar jaaye toh guard check karta hai (get trap)
- Koi kuch le jaaye toh guard record karta hai (set trap)
- Koi kuch delete kare toh guard permission check karta hai (delete trap)
- Guard decide karta hai allow karna hai ya nahi

REFLECT = Guard ka rulebook
- Rules follow karne ke liye guard isko use karta hai
*/

// ============================================
// PROXY — Basic Syntax
// ============================================

const target = { name: "Rahul", age: 25 };

const handler = {
  get(target, property) {
    console.log(`Reading property: ${property}`);
    return property in target
      ? target[property]
      : `Property "${property}" not found`;
  },
  set(target, property, value) {
    console.log(`Setting ${property} = ${value}`);
    target[property] = value;
    return true;
  },
};

const proxy = new Proxy(target, handler);

console.log(proxy.name); // "Reading property: name" → "Rahul"
console.log(proxy.unknown); // "Reading property: unknown" → 'Property "unknown" not found'
proxy.city = "Delhi"; // "Setting city = Delhi"

// ============================================
// USE CASE 1: Validation (Form Data)
// ============================================

const userValidator = {
  set(target, property, value) {
    if (property === "age") {
      if (typeof value !== "number") throw TypeError("Age must be a number");
      if (value < 0 || value > 150) throw RangeError("Age must be 0-150");
    }
    if (property === "email") {
      if (!value.includes("@")) throw Error("Invalid email");
    }
    target[property] = value;
    return true;
  },
};

const user = new Proxy({}, userValidator);
user.age = 25; // ✅ OK
user.email = "a@b.com"; // ✅ OK
// user.age = -5;      // ❌ RangeError
// user.age = "young"; // ❌ TypeError
// user.email = "abc"; // ❌ Error: Invalid email

// ============================================
// USE CASE 2: Auto-populate Default Values
// ============================================

const defaults = {
  get(target, property) {
    return property in target ? target[property] : `Default_${property}`;
  },
};

const config = new Proxy({}, defaults);
config.theme = "dark";

console.log(config.theme); // "dark"
console.log(config.language); // "Default_language" (auto default)

// ============================================
// USE CASE 3: Logging / Debugging
// ============================================

function createLogger(obj) {
  return new Proxy(obj, {
    get(target, prop) {
      console.log(`[LOG] GET ${prop} → ${target[prop]}`);
      return target[prop];
    },
    set(target, prop, value) {
      console.log(`[LOG] SET ${prop} = ${value} (was: ${target[prop]})`);
      target[prop] = value;
      return true;
    },
    deleteProperty(target, prop) {
      console.log(`[LOG] DELETE ${prop}`);
      delete target[prop];
      return true;
    },
  });
}

const loggedUser = createLogger({ name: "Amit", role: "admin" });
loggedUser.name; // [LOG] GET name → Amit
loggedUser.role = "user"; // [LOG] SET role = user (was: admin)
delete loggedUser.role; // [LOG] DELETE role

// ============================================
// USE CASE 4: Reactive System (like Vue.js)
// ============================================

function reactive(obj, onChange) {
  return new Proxy(obj, {
    set(target, prop, value) {
      const oldValue = target[prop];
      target[prop] = value;
      if (oldValue !== value) {
        onChange(prop, oldValue, value);
      }
      return true;
    },
  });
}

const state = reactive({ count: 0 }, (prop, oldVal, newVal) => {
  console.log(`UI Update: ${prop} changed from ${oldVal} to ${newVal}`);
});

state.count = 1; // "UI Update: count changed from 0 to 1"
state.count = 5; // "UI Update: count changed from 1 to 5"

// ============================================
// REFLECT — Usage with Proxy
// ============================================

const safeHandler = {
  get(target, prop, receiver) {
    console.log(`Accessing: ${prop}`);
    return Reflect.get(target, prop, receiver); // Safe default behavior
  },
  set(target, prop, value, receiver) {
    console.log(`Setting: ${prop}`);
    return Reflect.set(target, prop, value, receiver);
  },
  has(target, prop) {
    console.log(`Checking: ${prop}`);
    return Reflect.has(target, prop);
  },
};

const data = new Proxy({ x: 10, y: 20 }, safeHandler);
console.log("x" in data); // "Checking: x" → true

// ============================================
// ALL PROXY TRAPS:
// ============================================
/*
| Trap                | Intercepts               |
|--------------------|--------------------------|
| get                | Property read            |
| set                | Property write           |
| has                | "in" operator            |
| deleteProperty     | delete operator          |
| apply              | Function call            |
| construct          | new operator             |
| getPrototypeOf     | Object.getPrototypeOf    |
| ownKeys            | Object.keys              |
*/

// ============================================
// INTERVIEW TIP:
// - Proxy Vue 3 ka core mechanism hai (reactivity)
// - Validation, logging, caching, access control ke liye use hota hai
// - Reflect ensure karta hai ki default behavior sahi se ho
// - Performance: Proxy thoda slow hai — hot paths mein avoid karo
// ============================================
