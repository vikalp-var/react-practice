// ============================================
// SHALLOW COPY vs DEEP COPY
// ============================================

/*
DEFINITION (Simple Language):
-----------------------------
SHALLOW COPY: Sirf top-level properties copy hoti hain. Nested objects 
ka reference same rehta hai (dono same jagah point karte hain).

DEEP COPY: Poora object — saari levels — nayi copy banti hai. 
Original aur copy completely independent hain.

REAL WORLD EXAMPLE:
-------------------
SHALLOW COPY = Photocopy of a file folder
- Cover page nayi copy hai
- Lekin andar ke documents original se linked hain
- Agar andar ka document change karo toh dono mein dikhega

DEEP COPY = Haath se poori file dobara likhna
- Sab kuch naya hai — cover bhi, documents bhi
- Ek mein change karo toh doosre pe asar nahi
*/

// ============================================
// SHALLOW COPY — Methods
// ============================================

const original = {
  name: "Rahul",
  age: 25,
  address: {
    city: "Delhi",
    pin: 110001,
  },
  hobbies: ["coding", "gaming"],
};

// Method 1: Spread operator
const copy1 = { ...original };

// Method 2: Object.assign
const copy2 = Object.assign({}, original);

// Method 3: Array.from (arrays ke liye)
const arrCopy = [...original.hobbies];

// ============================================
// PROBLEM with Shallow Copy
// ============================================

copy1.name = "Amit"; // ✅ Independent — original safe
copy1.address.city = "Mumbai"; // ❌ PROBLEM — original bhi change!

console.log(original.name); // "Rahul" — safe (primitive)
console.log(original.address.city); // "Mumbai" — CHANGED! (reference shared)

// WHY? Because address object ka reference copy hua, object nahi.
// copy1.address === original.address → true (same object!)

// ============================================
// DEEP COPY — Methods
// ============================================

// Method 1: JSON (simple but limited)
const deepCopy1 = JSON.parse(JSON.stringify(original));
deepCopy1.address.city = "Bangalore";
console.log(original.address.city); // "Mumbai" (ya jo bhi thi) — SAFE!

// Method 2: structuredClone (modern — BEST)
const deepCopy2 = structuredClone(original);
deepCopy2.address.pin = 560001;
console.log(original.address.pin); // 110001 — SAFE!

// Method 3: Manual Recursive
function deepClone(obj) {
  if (obj === null || typeof obj !== "object") return obj;
  if (Array.isArray(obj)) return obj.map((item) => deepClone(item));

  const cloned = {};
  for (const key of Object.keys(obj)) {
    cloned[key] = deepClone(obj[key]);
  }
  return cloned;
}

// ============================================
// Visual Demonstration
// ============================================

console.log("=== SHALLOW COPY TEST ===");
const shallowOriginal = { a: 1, nested: { b: 2 } };
const shallowCopy = { ...shallowOriginal };

shallowCopy.a = 99; // Independent
shallowCopy.nested.b = 99; // Shared!

console.log(shallowOriginal.a); // 1 — safe (primitive)
console.log(shallowOriginal.nested.b); // 99 — CHANGED (reference)

console.log("\n=== DEEP COPY TEST ===");
const deepOriginal = { a: 1, nested: { b: 2 } };
const deepCopy = structuredClone(deepOriginal);

deepCopy.a = 99; // Independent
deepCopy.nested.b = 99; // Also independent!

console.log(deepOriginal.a); // 1 — safe
console.log(deepOriginal.nested.b); // 2 — SAFE!

// ============================================
// Array Examples
// ============================================

// Shallow copy of array
const arr = [1, 2, [3, 4]];
const shallowArr = [...arr];

shallowArr[0] = 99; // ✅ Independent
shallowArr[2][0] = 99; // ❌ Original bhi change!

console.log(arr[0]); // 1 — safe
console.log(arr[2][0]); // 99 — CHANGED!

// Deep copy of array
const deepArr = structuredClone(arr);
deepArr[2][1] = 999;
console.log(arr[2][1]); // 4 — SAFE!

// ============================================
// COMPARISON TABLE
// ============================================
/*
| Feature              | Shallow Copy          | Deep Copy               |
|---------------------|----------------------|-------------------------|
| Primitive values    | ✅ Independent        | ✅ Independent           |
| Nested objects      | ❌ Shared reference   | ✅ Independent           |
| Performance         | Fast                  | Slower (recursive)       |
| Methods             | spread, Object.assign | structuredClone, JSON    |
| When to use         | Flat objects          | Nested/complex objects   |
*/

// ============================================
// JSON Method Limitations:
// ============================================
/*
❌ Functions — lost
❌ undefined — lost  
❌ Symbol — lost
❌ Date — becomes string
❌ Infinity, NaN — becomes null
❌ Circular references — throws error
❌ Map, Set, RegExp — lost
*/

const problematic = {
  fn: () => "hello", // ❌ Lost
  undef: undefined, // ❌ Lost
  date: new Date(), // ❌ Becomes string
  regex: /test/g, // ❌ Becomes {}
};

const jsonCopy = JSON.parse(JSON.stringify(problematic));
console.log(jsonCopy);
// { date: "2024-01-01T...", regex: {} } — fn aur undef gayab!

// structuredClone handles Date, Map, Set, circular refs ✅

// ============================================
// INTERVIEW TIP:
// - Spread/Object.assign = SHALLOW (sirf top level)
// - structuredClone = DEEP (modern, best choice)
// - JSON method = DEEP but limited (no functions/Date/circular)
// - Nested objects mein shallow copy = bug source
// - React mein state update ke liye deep copy zaroori hai
// ============================================
