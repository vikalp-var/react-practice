// ============================================
// WeakMap & WeakSet in JavaScript
// ============================================

/*
DEFINITION (Simple Language):
-----------------------------
WeakMap aur WeakSet normal Map/Set jaisi hain, lekin inka special feature 
hai ki yeh objects ko WEAKLY hold karti hain — matlab agar object kahin 
aur use nahi ho raha toh garbage collector use hata sakta hai.

REAL WORLD EXAMPLE:
-------------------
WeakMap = Hotel ka temporary locker system
- Jab tak guest hotel mein hai (object exist karta hai), 
  uska locker (data) bhi exist karega
- Guest checkout kare (object delete ho) toh locker automatically 
  khali ho jaata hai — manually clean nahi karna padta

WeakSet = Ek event mein entry pass system
- Jab tak person (object) event mein hai, uska record hai
- Person chala gaya toh record automatic hat gaya
*/

// ============================================
// WeakMap Basics
// ============================================

// Normal Map vs WeakMap
const normalMap = new Map();
const weakMap = new WeakMap();

let user = { name: "Rahul" };

normalMap.set(user, "some data");
weakMap.set(user, "some data");

user = null; // Object ko delete kiya

// normalMap mein abhi bhi data hai — memory leak!
// weakMap mein data automatically garbage collected ho jayega

// ============================================
// WeakMap USE CASE 1: Private Data Store
// ============================================

const privateData = new WeakMap();

class Person {
  constructor(name, age) {
    // Private data store karo — bahar se access nahi ho sakta
    privateData.set(this, { name, age });
  }

  getName() {
    return privateData.get(this).name;
  }

  getAge() {
    return privateData.get(this).age;
  }
}

const p1 = new Person("Amit", 25);
console.log(p1.getName()); // "Amit"
console.log(p1.getAge()); // 25
// privateData directly access nahi kar sakte bahar se!

// ============================================
// WeakMap USE CASE 2: DOM Element Cache
// ============================================

const elementCache = new WeakMap();

function getElementData(element) {
  if (elementCache.has(element)) {
    return elementCache.get(element); // Cache se return karo
  }

  const data = { /* heavy computation */ clicks: 0 };
  elementCache.set(element, data);
  return data;
}

// Jab DOM element remove hoga, cache bhi automatically clean ho jayega

// ============================================
// WeakMap USE CASE 3: Visited Tracking
// ============================================

const visited = new WeakMap();

function processNode(node) {
  if (visited.has(node)) return; // Already processed

  visited.set(node, true);
  // Process the node...
  console.log("Processing:", node.id);
}

// ============================================
// WeakSet Basics
// ============================================

const weakSet = new WeakSet();

let obj1 = { id: 1 };
let obj2 = { id: 2 };

weakSet.add(obj1);
weakSet.add(obj2);

console.log(weakSet.has(obj1)); // true

obj1 = null; // Object remove kiya
// weakSet se bhi automatically hat jayega

// ============================================
// WeakSet USE CASE: Track which objects are processed
// ============================================

const processedOrders = new WeakSet();

class Order {
  constructor(id, amount) {
    this.id = id;
    this.amount = amount;
  }
}

function processOrder(order) {
  if (processedOrders.has(order)) {
    console.log(`Order ${order.id} already processed!`);
    return;
  }

  // Process order...
  console.log(`Processing order ${order.id}`);
  processedOrders.add(order);
}

const order1 = new Order(101, 500);
processOrder(order1); // "Processing order 101"
processOrder(order1); // "Order 101 already processed!"

// ============================================
// Map vs WeakMap Difference:
// ============================================
/*
| Feature         | Map              | WeakMap          |
|----------------|------------------|------------------|
| Keys           | Kuch bhi         | Sirf objects     |
| Garbage collect| ❌ Nahi hota     | ✅ Hota hai      |
| Iterable       | ✅ for...of      | ❌ Nahi          |
| .size          | ✅ Available     | ❌ Nahi          |
| Use case       | General storage  | Private/cache    |
*/

// ============================================
// INTERVIEW TIP:
// - WeakMap/WeakSet memory leaks prevent karte hain
// - Keys sirf objects ho sakti hain (primitives nahi)
// - Iterate nahi kar sakte (no forEach, no size)
// - Best for: caching, private data, tracking objects
// ============================================
