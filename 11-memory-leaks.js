// ============================================
// MEMORY LEAKS in JavaScript
// ============================================

/*
DEFINITION (Simple Language):
-----------------------------
Memory Leak matlab jab program memory use karta hai lekin wapas nahi karta.
Dhire dhire memory bharte jaati hai aur app slow ho jaati hai ya crash kar jaati hai.

REAL WORLD EXAMPLE:
-------------------
Socho tumhare ghar mein paani ka tanki hai (RAM).
- Normally: Tap kholo → paani use karo → tap band karo (memory free)
- Memory Leak: Tap khola lekin band karna bhool gaye — tanki khali hoti jaayegi
  aur ek din paani khatam (app crash)

Browser/Node mein Garbage Collector automatically memory free karta hai,
lekin agar tum galti se reference hold karke rakho toh GC hata nahi sakta.
*/

// ============================================
// CAUSE 1: Accidental Global Variables
// ============================================

// ❌ BAD: Global variable ban gayi — kabhi garbage collected nahi hogi
function createLeak() {
  leakedVar = "I am global now!"; // var/let/const nahi lagaya
  // window.leakedVar ban gaya — app band hone tak memory mein rahega
}

// ✅ FIX: "use strict" use karo ya proper declaration karo
function noLeak() {
  "use strict";
  const localVar = "I will be cleaned up"; // Function end pe free ho jayega
}

// ============================================
// CAUSE 2: Forgotten Timers/Intervals
// ============================================

// ❌ BAD: Interval clear nahi kiya — memory eat karta rahega
/*
const data = fetchHugeData();
setInterval(() => {
  // data ka reference hai — GC hata nahi sakta
  processData(data);
}, 1000);
*/

// ✅ FIX: Cleanup karo jab zaroorat na ho
class Component {
  constructor() {
    this.data = new Array(10000).fill("heavy data");
    this.intervalId = setInterval(() => {
      this.update();
    }, 1000);
  }

  update() {
    console.log("Updating...");
  }

  destroy() {
    clearInterval(this.intervalId); // ✅ Cleanup!
    this.data = null;
  }
}

// ============================================
// CAUSE 3: Closures Holding References
// ============================================

// ❌ BAD: Closure unnecessarily huge data hold kar rahi hai
function createClosure() {
  const hugeArray = new Array(1000000).fill("data");

  return function () {
    // hugeArray ka reference hai closure mein — GC nahi hata sakta
    console.log(hugeArray.length);
  };
}
const leak = createClosure(); // hugeArray memory mein rahi

// ✅ FIX: Sirf jo chahiye wohi store karo
function createFixedClosure() {
  const hugeArray = new Array(1000000).fill("data");
  const length = hugeArray.length; // Sirf needed value nikali

  return function () {
    console.log(length); // Ab hugeArray free ho sakta hai
  };
}

// ============================================
// CAUSE 4: Detached DOM Nodes
// ============================================

// ❌ BAD: DOM se hata diya but JS mein reference hai
/*
const elements = [];

function addElement() {
  const div = document.createElement('div');
  document.body.appendChild(div);
  elements.push(div); // Reference stored in array
}

function removeElement() {
  const div = elements.pop();
  document.body.removeChild(div); // DOM se hata diya
  // But "elements" array mein still reference hai → LEAK!
}
*/

// ✅ FIX: Reference bhi hata do
/*
function removeElementFixed() {
  const div = elements.pop();
  document.body.removeChild(div);
  // Array se bhi hata diya → ab GC free kar sakta hai
}
*/

// ============================================
// CAUSE 5: Event Listeners Not Removed
// ============================================

// ❌ BAD: Listener add kiya but remove nahi kiya
/*
function attachHandler() {
  const button = document.getElementById('btn');
  const heavyData = new Array(10000).fill("data");
  
  button.addEventListener('click', function handler() {
    console.log(heavyData.length); // heavyData trapped in closure
  });
  // Agar button DOM se remove ho gaya but listener hai toh = LEAK
}
*/

// ✅ FIX: Cleanup karo
/*
function attachHandlerFixed() {
  const button = document.getElementById('btn');
  
  function handler() {
    console.log("clicked");
  }
  
  button.addEventListener('click', handler);
  
  // Jab zaroorat na ho:
  // button.removeEventListener('click', handler);
}
*/

// ============================================
// CAUSE 6: Circular References (Rare in modern engines)
// ============================================

function circularLeak() {
  const objA = {};
  const objB = {};
  objA.ref = objB;
  objB.ref = objA; // Circular reference
  // Modern GC handle kar leta hai, but purane IE mein leak hota tha
}

// ============================================
// HOW TO DETECT MEMORY LEAKS:
// ============================================
/*
1. Chrome DevTools → Memory tab → Heap Snapshot
2. Performance tab → Memory checkbox enable karo
3. Timeline mein dekho memory badhti ja rahi hai ya nahi
4. Heap snapshots compare karo — kya objects accumulate ho rahe hain?

Tools:
- Chrome DevTools Memory Profiler
- Node.js: --inspect flag + Chrome DevTools
- Node.js: process.memoryUsage()
*/

console.log(process.memoryUsage());
// { rss, heapTotal, heapUsed, external, arrayBuffers }

// ============================================
// PREVENTION CHECKLIST:
// ============================================
/*
✅ "use strict" use karo
✅ setInterval/setTimeout clear karo
✅ Event listeners remove karo (componentWillUnmount / cleanup)
✅ DOM references null karo jab remove karein
✅ Closures mein sirf needed data rakho
✅ WeakMap/WeakSet use karo jab object tracking karni ho
✅ Large arrays/objects null karo jab kaam ho jaaye
*/

// ============================================
// INTERVIEW TIP:
// - 5 common causes yaad rakho
// - Detection tools mention karo (DevTools)
// - React mein useEffect cleanup mention karo
// - WeakMap/WeakSet as solution mention karo
// ============================================
