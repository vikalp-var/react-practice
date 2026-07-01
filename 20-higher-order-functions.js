// ============================================
// HIGHER ORDER FUNCTIONS (map, filter, reduce)
// ============================================

/*
DEFINITION (Simple Language):
-----------------------------
Higher Order Function (HOF) = Wo function jo:
1. Dusre function ko argument mein le (callback)
2. Ya dusra function return kare

map, filter, reduce — teeno HOFs hain jo arrays pe kaam karte hain.

REAL WORLD EXAMPLE:
-------------------
map = Assembly line: Har item pe same operation karo
  (Sab t-shirts pe logo print karo)
  
filter = Security check: Condition pass kare wohi aage jaaye
  (Sirf 18+ log club mein jaayein)
  
reduce = Blender: Sab items ko ek cheez mein combine karo
  (Sab fruits ko milake ek juice banao)
*/

// ============================================
// MAP — Transform each element
// ============================================

// Har element pe function lagao, naya array return karo
const numbers = [1, 2, 3, 4, 5];

const doubled = numbers.map((num) => num * 2);
console.log(doubled); // [2, 4, 6, 8, 10]

// Real use: API data transform
const users = [
  { firstName: "Rahul", lastName: "Sharma", age: 25 },
  { firstName: "Priya", lastName: "Singh", age: 30 },
  { firstName: "Amit", lastName: "Kumar", age: 22 },
];

const fullNames = users.map((user) => `${user.firstName} ${user.lastName}`);
console.log(fullNames); // ["Rahul Sharma", "Priya Singh", "Amit Kumar"]

// ============================================
// FILTER — Keep elements that pass condition
// ============================================

const ages = [12, 18, 25, 14, 30, 16, 22];

const adults = ages.filter((age) => age >= 18);
console.log(adults); // [18, 25, 30, 22]

// Real use: Search/filter products
const products = [
  { name: "Phone", price: 15000, inStock: true },
  { name: "Laptop", price: 50000, inStock: false },
  { name: "Headphones", price: 2000, inStock: true },
  { name: "Watch", price: 8000, inStock: true },
];

const affordable = products.filter((p) => p.price < 10000 && p.inStock);
console.log(affordable);
// [{ name: "Headphones"... }, { name: "Watch"... }]

// ============================================
// REDUCE — Combine all elements into one value
// ============================================

const nums = [1, 2, 3, 4, 5];

const sum = nums.reduce((accumulator, current) => accumulator + current, 0);
console.log(sum); // 15

// How it works:
// Step 1: acc=0, curr=1 → 0+1=1
// Step 2: acc=1, curr=2 → 1+2=3
// Step 3: acc=3, curr=3 → 3+3=6
// Step 4: acc=6, curr=4 → 6+4=10
// Step 5: acc=10, curr=5 → 10+5=15

// Real use: Shopping cart total
const cart = [
  { item: "Phone", price: 15000, qty: 1 },
  { item: "Case", price: 500, qty: 2 },
  { item: "Charger", price: 1000, qty: 1 },
];

const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
console.log(`Total: ₹${total}`); // "Total: ₹17000"

// ============================================
// ADVANCED REDUCE Examples
// ============================================

// Count occurrences
const fruits = ["apple", "banana", "apple", "mango", "banana", "apple"];
const count = fruits.reduce((acc, fruit) => {
  acc[fruit] = (acc[fruit] || 0) + 1;
  return acc;
}, {});
console.log(count); // { apple: 3, banana: 2, mango: 1 }

// Group by category
const items = [
  { name: "Rice", category: "food" },
  { name: "Shirt", category: "clothing" },
  { name: "Dal", category: "food" },
  { name: "Jeans", category: "clothing" },
];

const grouped = items.reduce((acc, item) => {
  if (!acc[item.category]) acc[item.category] = [];
  acc[item.category].push(item.name);
  return acc;
}, {});
console.log(grouped);
// { food: ["Rice", "Dal"], clothing: ["Shirt", "Jeans"] }

// Flatten array
const nested = [
  [1, 2],
  [3, 4],
  [5, 6],
];
const flat = nested.reduce((acc, arr) => [...acc, ...arr], []);
console.log(flat); // [1, 2, 3, 4, 5, 6]

// ============================================
// CHAINING — map + filter + reduce together
// ============================================

const orders = [
  { product: "Phone", amount: 15000, status: "delivered" },
  { product: "Laptop", amount: 50000, status: "delivered" },
  { product: "Mouse", amount: 500, status: "cancelled" },
  { product: "Keyboard", amount: 2000, status: "delivered" },
  { product: "Monitor", amount: 20000, status: "cancelled" },
];

// Total revenue from delivered orders
const revenue = orders
  .filter((order) => order.status === "delivered") // Sirf delivered
  .map((order) => order.amount) // Amounts nikalo
  .reduce((sum, amount) => sum + amount, 0); // Sum karo

console.log(`Revenue: ₹${revenue}`); // "Revenue: ₹67000"

// ============================================
// IMPLEMENT YOUR OWN (Polyfills)
// ============================================

// Custom map
Array.prototype.myMap = function (callback) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    result.push(callback(this[i], i, this));
  }
  return result;
};

// Custom filter
Array.prototype.myFilter = function (callback) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    if (callback(this[i], i, this)) {
      result.push(this[i]);
    }
  }
  return result;
};

// Custom reduce
Array.prototype.myReduce = function (callback, initialValue) {
  let acc = initialValue;
  let startIndex = 0;

  if (acc === undefined) {
    acc = this[0];
    startIndex = 1;
  }

  for (let i = startIndex; i < this.length; i++) {
    acc = callback(acc, this[i], i, this);
  }
  return acc;
};

// Test
console.log([1, 2, 3].myMap((x) => x * 2)); // [2, 4, 6]
console.log([1, 2, 3, 4].myFilter((x) => x > 2)); // [3, 4]
console.log([1, 2, 3].myReduce((a, b) => a + b, 0)); // 6

// ============================================
// OTHER HOFs
// ============================================

// forEach — loop (returns nothing)
[1, 2, 3].forEach((n) => console.log(n));

// find — pehla match return karo
const found = users.find((u) => u.age > 24);
console.log(found); // { firstName: "Rahul", ... }

// some — koi ek bhi condition pass kare toh true
console.log(numbers.some((n) => n > 4)); // true

// every — SAB condition pass karein toh true
console.log(numbers.every((n) => n > 0)); // true

// findIndex — pehle match ka index
console.log(ages.findIndex((a) => a >= 18)); // 1

// ============================================
// INTERVIEW TIP:
// - map: transform (same length, new values)
// - filter: subset (less/equal length, same values)
// - reduce: single value (anything: sum, object, array)
// - Polyfill likhna aana chahiye (very common question)
// - Chaining se complex operations elegant bante hain
// - Original array MUTATE nahi hota (immutable approach)
// ============================================
