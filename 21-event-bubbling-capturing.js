// ============================================
// EVENT BUBBLING vs CAPTURING
// ============================================

/*
DEFINITION (Simple Language):
-----------------------------
Jab tum kisi element pe click karte ho, event teen phases se guzarta hai:
1. CAPTURING (Top to Bottom): document → html → body → parent → child
2. TARGET: Click hone wala element pe event fire hota hai
3. BUBBLING (Bottom to Top): child → parent → body → html → document

BUBBLING: Event neeche se upar jaata hai (default behavior)
CAPTURING: Event upar se neeche jaata hai

REAL WORLD EXAMPLE:
-------------------
BUBBLING = Paani mein stone dalna — waves andar se bahar jaati hain
CAPTURING = Hawai jahaz landing — upar se neeche aata hai

Socho nested boxes hain:
- Outermost box = Grandparent
- Middle box = Parent  
- Innermost box = Child

BUBBLING: Child click kiya → Child handler → Parent handler → Grandparent handler
CAPTURING: Child click kiya → Grandparent handler → Parent handler → Child handler
*/

// ============================================
// BUBBLING (Default Behavior)
// ============================================

/*
<div id="grandparent">
  <div id="parent">
    <button id="child">Click Me</button>
  </div>
</div>
*/

/*
document.getElementById('grandparent').addEventListener('click', () => {
  console.log('Grandparent clicked'); // 3rd
});

document.getElementById('parent').addEventListener('click', () => {
  console.log('Parent clicked'); // 2nd
});

document.getElementById('child').addEventListener('click', () => {
  console.log('Child clicked'); // 1st
});

// Click child button → Output:
// "Child clicked"
// "Parent clicked"  
// "Grandparent clicked"
// (Bottom to Top — BUBBLING)
*/

// ============================================
// CAPTURING (useCapture = true)
// ============================================

/*
document.getElementById('grandparent').addEventListener('click', () => {
  console.log('Grandparent clicked'); // 1st
}, true); // ← true = capturing phase

document.getElementById('parent').addEventListener('click', () => {
  console.log('Parent clicked'); // 2nd
}, true);

document.getElementById('child').addEventListener('click', () => {
  console.log('Child clicked'); // 3rd
}, true);

// Click child button → Output:
// "Grandparent clicked"
// "Parent clicked"
// "Child clicked"
// (Top to Bottom — CAPTURING)
*/

// ============================================
// stopPropagation — Bubbling/Capturing rokna
// ============================================

/*
document.getElementById('parent').addEventListener('click', (e) => {
  e.stopPropagation(); // Event yahan ruk jaayega
  console.log('Parent clicked — stopped here');
});

document.getElementById('grandparent').addEventListener('click', () => {
  console.log('This will NOT run'); // Kabhi nahi chalega
});
*/

// ============================================
// stopImmediatePropagation — Same element ke bhi baaki handlers roko
// ============================================

/*
document.getElementById('child').addEventListener('click', (e) => {
  e.stopImmediatePropagation();
  console.log('First handler'); // ✅ Chalega
});

document.getElementById('child').addEventListener('click', () => {
  console.log('Second handler'); // ❌ Nahi chalega
});
*/

// ============================================
// preventDefault — Default browser action rokna
// ============================================

/*
// Link click pe page navigate na ho
document.getElementById('myLink').addEventListener('click', (e) => {
  e.preventDefault(); // Navigation roka
  console.log('Link clicked but page not navigated');
});

// Form submit pe page reload na ho
document.getElementById('myForm').addEventListener('submit', (e) => {
  e.preventDefault(); // Form submission roka
  console.log('Form validated without page reload');
});
*/

// ============================================
// PRACTICAL EXAMPLE: Event Delegation uses Bubbling
// ============================================

/*
<ul id="menu">
  <li data-action="save">Save</li>
  <li data-action="delete">Delete</li>
  <li data-action="edit">Edit</li>
</ul>
*/

/*
// Ek listener — sab items handle (bubbling ki wajah se)
document.getElementById('menu').addEventListener('click', (e) => {
  const action = e.target.dataset.action;
  if (action) {
    console.log(`Action: ${action}`);
    // Dynamically added items bhi handle honge!
  }
});
*/

// ============================================
// e.target vs e.currentTarget
// ============================================

/*
document.getElementById('parent').addEventListener('click', (e) => {
  console.log('target:', e.target.id);        // Jo element pe CLICK hua
  console.log('currentTarget:', e.currentTarget.id); // Jis pe LISTENER hai
});

// Child click kiya toh:
// target: "child" (actual click)
// currentTarget: "parent" (listener yahan hai)
*/

// ============================================
// JS Demo (Non-DOM) — Understanding the concept
// ============================================

class EventSystem {
  constructor() {
    this.elements = {};
  }

  addElement(name, parent = null) {
    this.elements[name] = { name, parent, handlers: [] };
  }

  addEventListener(elementName, handler, phase = "bubble") {
    this.elements[elementName].handlers.push({ handler, phase });
  }

  dispatch(elementName) {
    // Build path from target to root
    const path = [];
    let current = elementName;
    while (current) {
      path.push(current);
      current = this.elements[current].parent;
    }

    // Capturing phase (root to target)
    console.log("--- CAPTURING PHASE ---");
    for (let i = path.length - 1; i >= 0; i--) {
      const el = this.elements[path[i]];
      el.handlers
        .filter((h) => h.phase === "capture")
        .forEach((h) => h.handler(path[i]));
    }

    // Bubbling phase (target to root)
    console.log("--- BUBBLING PHASE ---");
    for (let i = 0; i < path.length; i++) {
      const el = this.elements[path[i]];
      el.handlers
        .filter((h) => h.phase === "bubble")
        .forEach((h) => h.handler(path[i]));
    }
  }
}

const system = new EventSystem();
system.addElement("grandparent");
system.addElement("parent", "grandparent");
system.addElement("child", "parent");

system.addEventListener(
  "grandparent",
  (el) => console.log(`CAPTURE: ${el}`),
  "capture",
);
system.addEventListener(
  "parent",
  (el) => console.log(`CAPTURE: ${el}`),
  "capture",
);
system.addEventListener(
  "child",
  (el) => console.log(`BUBBLE: ${el}`),
  "bubble",
);
system.addEventListener(
  "parent",
  (el) => console.log(`BUBBLE: ${el}`),
  "bubble",
);
system.addEventListener(
  "grandparent",
  (el) => console.log(`BUBBLE: ${el}`),
  "bubble",
);

system.dispatch("child");
// --- CAPTURING PHASE ---
// CAPTURE: grandparent
// CAPTURE: parent
// --- BUBBLING PHASE ---
// BUBBLE: child
// BUBBLE: parent
// BUBBLE: grandparent

// ============================================
// INTERVIEW TIP:
// - Default = Bubbling (bottom to top)
// - addEventListener 3rd arg true = Capturing
// - stopPropagation = chain roko
// - stopImmediatePropagation = same element ke bhi roko
// - preventDefault = browser default action roko (not propagation)
// - Event Delegation bubbling pe depend karta hai
// ============================================
