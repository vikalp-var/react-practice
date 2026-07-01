// ============================================
// Object.freeze vs Object.seal
// ============================================

/*
DEFINITION (Simple Language):
-----------------------------
Object.freeze: Object ko poora lock kar do — kuch bhi add, delete ya 
modify nahi kar sakte. "Read-only" ban jaata hai.

Object.seal: Object ko seal kar do — existing properties modify kar sakte 
ho, lekin naye add ya purane delete nahi kar sakte. "Fixed structure" ban jaata hai.

REAL WORLD EXAMPLE:
-------------------
Object.freeze = Museum mein painting
- Dekh sakte ho lekin touch nahi kar sakte
- Kuch change nahi kar sakte — fully locked

Object.seal = Sealed envelope with a form inside
- Form ke fields fill kar sakte ho (modify existing)
- Naye fields add nahi kar sakte
- Purane fields hata nahi sakte
*/

// ============================================
// Object.freeze — Complete Lock
// ============================================

const frozenConfig = Object.freeze({
  apiUrl: "https://api.example.com",
  timeout: 5000,
  retries: 3,
});

frozenConfig.apiUrl = "https://hacked.com"; // ❌ Silently fails
frozenConfig.newProp = "test"; // ❌ Can't add
delete frozenConfig.timeout; // ❌ Can't delete

console.log(frozenConfig.apiUrl); // "https://api.example.com" — unchanged!

// Strict mode mein TypeError milega:
// "use strict";
// frozenConfig.apiUrl = "x"; // TypeError: Cannot assign to read only property

// ============================================
// Object.seal — Structure Lock, Values Changeable
// ============================================

const sealedUser = Object.seal({
  name: "Rahul",
  age: 25,
  city: "Delhi",
});

sealedUser.name = "Amit"; // ✅ Modify allowed
sealedUser.age = 30; // ✅ Modify allowed
sealedUser.email = "a@b.com"; // ❌ Can't add new property
delete sealedUser.city; // ❌ Can't delete

console.log(sealedUser); // { name: "Amit", age: 30, city: "Delhi" }

// ============================================
// SHALLOW Nature — Important!
// ============================================

// freeze aur seal dono SHALLOW hain — nested objects free rehte hain!
const config = Object.freeze({
  app: "MyApp",
  database: {
    host: "localhost",
    port: 3000,
  },
});

config.app = "Hacked"; // ❌ Nahi badlega
config.database.port = 5000; // ✅ BADAL GAYA! Nested object free hai
console.log(config.database.port); // 5000

// ============================================
// Deep Freeze Implementation
// ============================================

function deepFreeze(obj) {
  Object.freeze(obj);
  Object.keys(obj).forEach((key) => {
    if (
      typeof obj[key] === "object" &&
      obj[key] !== null &&
      !Object.isFrozen(obj[key])
    ) {
      deepFreeze(obj[key]);
    }
  });
  return obj;
}

const deepFrozenConfig = deepFreeze({
  app: "MyApp",
  database: {
    host: "localhost",
    port: 3000,
  },
});

deepFrozenConfig.database.port = 9999; // ❌ Ab nested bhi nahi badlega
console.log(deepFrozenConfig.database.port); // 3000

// ============================================
// Object.preventExtensions — Sirf Add Band
// ============================================

const obj = Object.preventExtensions({
  name: "Vikas",
  age: 25,
});

obj.name = "Amit"; // ✅ Modify allowed
delete obj.age; // ✅ Delete allowed
obj.email = "a@b.com"; // ❌ Add NOT allowed

// ============================================
// COMPARISON TABLE
// ============================================
/*
| Operation           | freeze | seal  | preventExtensions | Normal |
|--------------------|--------|-------|-------------------|--------|
| Read properties    | ✅     | ✅    | ✅                | ✅     |
| Modify existing    | ❌     | ✅    | ✅                | ✅     |
| Add new property   | ❌     | ❌    | ❌                | ✅     |
| Delete property    | ❌     | ❌    | ✅                | ✅     |
| Reconfigure prop   | ❌     | ❌    | ✅                | ✅     |
*/

// ============================================
// Check Methods
// ============================================

const testObj = Object.freeze({ x: 1 });

console.log(Object.isFrozen(testObj)); // true
console.log(Object.isSealed(testObj)); // true (frozen is also sealed)
console.log(Object.isExtensible(testObj)); // false

// ============================================
// USE CASES
// ============================================

// 1. Configuration objects — change nahi hona chahiye
const APP_CONFIG = Object.freeze({
  VERSION: "2.0.0",
  API_KEY: "abc123",
  MAX_RETRIES: 3,
});

// 2. Enum-like objects
const ROLES = Object.freeze({
  ADMIN: "admin",
  USER: "user",
  MODERATOR: "moderator",
});

// 3. State management — immutability ensure karna
const initialState = Object.freeze({
  count: 0,
  items: [],
});

// ============================================
// INTERVIEW TIP:
// - freeze = no add, no delete, no modify (strictest)
// - seal = no add, no delete, CAN modify (middle ground)
// - preventExtensions = no add, CAN delete + modify (least strict)
// - Sab SHALLOW hain — deep version manually banana padta hai
// - Use cases: config, enums, constants, initial state
// ============================================
