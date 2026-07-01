// ============================================
// DEEP CLONE in JavaScript
// ============================================

/*
DEFINITION (Simple Language):
-----------------------------
Deep Clone matlab ek object ki poori copy banana — andar ke andar jo bhi 
nested objects hain unki bhi nayi copy bane. Original change karne se 
clone pe koi asar nahi padega.

REAL WORLD EXAMPLE:
-------------------
Socho tumhare paas ek recipe book hai (object). 
- SHALLOW COPY = Recipe book ka photocopy kiya, lekin andar ke pages 
  original book se hi chipke hain — agar original page change kiya toh 
  copy mein bhi change dikhega.
- DEEP COPY = Poori book haath se dobara likhi — ab dono independent hain.
*/

// ============================================
// Problem: Shallow Copy kyu kaam nahi karta
// ============================================

const original = {
  name: "Rahul",
  address: {
    city: "Delhi",
    pin: 110001,
  },
};

// Shallow copy — spread operator
const shallowCopy = { ...original };
shallowCopy.address.city = "Mumbai";

console.log(original.address.city); // "Mumbai" — PROBLEM! Original bhi change ho gaya

// ============================================
// METHOD 1: JSON.parse(JSON.stringify()) — Simple but limited
// ============================================

const obj1 = {
  name: "Vikas",
  hobbies: ["coding", "gaming"],
  address: { city: "Pune" },
};

const deepCopy1 = JSON.parse(JSON.stringify(obj1));
deepCopy1.address.city = "Bangalore";
deepCopy1.hobbies.push("reading");

console.log(obj1.address.city); // "Pune" — safe!
console.log(obj1.hobbies); // ["coding", "gaming"] — safe!

// LIMITATIONS:
// - Functions copy nahi hoti
// - undefined copy nahi hota
// - Date object string ban jaata hai
// - Circular reference pe error aata hai

// ============================================
// METHOD 2: structuredClone() — Modern & Best
// ============================================

const obj2 = {
  name: "Amit",
  date: new Date(),
  items: [1, 2, { nested: true }],
};

const deepCopy2 = structuredClone(obj2);
deepCopy2.items[2].nested = false;

console.log(obj2.items[2].nested); // true — safe!

// structuredClone handles:
// ✅ Nested objects, arrays
// ✅ Date, Map, Set, RegExp
// ✅ Circular references
// ❌ Functions (nahi copy hoti)
// ❌ DOM nodes

// ============================================
// METHOD 3: Recursive Deep Clone (Manual)
// ============================================

function deepClone(obj) {
  if (obj === null || typeof obj !== "object") return obj;

  if (obj instanceof Date) return new Date(obj);
  if (obj instanceof RegExp) return new RegExp(obj);

  if (Array.isArray(obj)) {
    return obj.map((item) => deepClone(item));
  }

  const cloned = {};
  for (let key in obj) {
    if (obj.hasOwnProperty(key)) {
      cloned[key] = deepClone(obj[key]);
    }
  }
  return cloned;
}

const obj3 = { a: 1, b: { c: 2, d: [3, 4] } };
const deepCopy3 = deepClone(obj3);
deepCopy3.b.c = 99;
console.log(obj3.b.c); // 2 — safe!

// ============================================
// COMPARISON TABLE:
// ============================================
/*
| Method               | Nested | Functions | Date   | Circular Ref |
|---------------------|--------|-----------|--------|--------------|
| Spread/Object.assign| ❌     | ✅        | ✅     | ❌           |
| JSON stringify/parse | ✅     | ❌        | ❌     | ❌           |
| structuredClone      | ✅     | ❌        | ✅     | ✅           |
| Manual recursive     | ✅     | ✅        | ✅     | Need handle  |
*/

// ============================================
// INTERVIEW TIP:
// - structuredClone() best hai modern JS mein
// - JSON method quick hai but limited
// - Lodash _.cloneDeep() bhi popular hai production mein
// ============================================
