// ============================================
// MODULE SYSTEMS in JavaScript
// ============================================

/*
DEFINITION (Simple Language):
-----------------------------
Modules matlab code ko alag-alag files mein todna taaki:
- Code organized rahe
- Reuse ho sake
- Naam conflict na ho (namespace pollution)

Do main systems hain: CommonJS (Node.js) aur ES Modules (Modern JS)

REAL WORLD EXAMPLE:
-------------------
Module = Kitchen ke dabbe (containers)
- Har dabbe mein alag cheez hai (sugar, salt, tea)
- Jab chahiye tab sirf wohi dabba kholo (import)
- Sab kuch ek jagah mixed nahi hai

CommonJS = Purana style — dabba kholo tab saman milega (synchronous)
ES Modules = Modern style — pehle se order de do, deliver ho jayega (async capable)
*/

// ============================================
// CommonJS (Node.js — require/module.exports)
// ============================================

// ---- math.js ----
/*
function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }

module.exports = { add, subtract };
// ya: exports.add = add;
*/

// ---- app.js ----
/*
const { add, subtract } = require('./math');
console.log(add(2, 3)); // 5
*/

// CommonJS Features:
// - Synchronous loading (file read hone tak wait karta hai)
// - require() runtime pe execute hota hai
// - module.exports ek object hai
// - Node.js mein default hai
// - Tree-shaking nahi hota (dead code remove nahi hota)

// ============================================
// ES Modules (import/export — Modern Standard)
// ============================================

// ---- math.js ----
/*
export function add(a, b) { return a + b; }
export function subtract(a, b) { return a - b; }
export const PI = 3.14;

// Default export (ek file mein sirf ek)
export default class Calculator { ... }
*/

// ---- app.js ----
/*
import Calculator, { add, subtract, PI } from './math.js';
console.log(add(2, 3)); // 5
*/

// ES Modules Features:
// - Static structure (compile time pe pata hai kya import hai)
// - Asynchronous loading possible
// - Tree-shaking hota hai (unused code remove)
// - Browser + Node.js dono mein kaam karta hai
// - Live bindings (original value change ho toh imported bhi change)

// ============================================
// NAMED vs DEFAULT Export
// ============================================

// Named Export — multiple cheezein export kar sakte ho
/*
// utils.js
export const formatDate = (d) => d.toISOString();
export const formatName = (n) => n.toUpperCase();

// Import karte waqt exact naam use karna padta hai
import { formatDate, formatName } from './utils.js';
*/

// Default Export — ek main cheez export karo
/*
// Logger.js
export default class Logger { ... }

// Import karte waqt koi bhi naam de sakte ho
import MyLogger from './Logger.js';
*/

// ============================================
// DIFFERENCE TABLE
// ============================================
/*
| Feature        | CommonJS              | ES Modules             |
|---------------|----------------------|------------------------|
| Syntax        | require/exports       | import/export          |
| Loading       | Synchronous           | Async possible         |
| When parsed   | Runtime               | Compile time (static)  |
| Tree-shaking  | ❌ No                 | ✅ Yes                 |
| Live binding  | ❌ Value copy         | ✅ Live reference      |
| Browser       | ❌ Needs bundler      | ✅ Native support      |
| Node default  | ✅ Yes (.js)          | Needs .mjs or "type"   |
| Top-level await| ❌ No               | ✅ Yes                 |
*/

// ============================================
// Dynamic Import (Lazy Loading)
// ============================================

/*
// Static import — always loaded
import { heavyFunction } from './heavy-module.js';

// Dynamic import — load only when needed
async function loadModule() {
  const module = await import('./heavy-module.js');
  module.heavyFunction();
}

// Use case: Route-based code splitting in React
const LazyComponent = React.lazy(() => import('./HeavyComponent'));
*/

// ============================================
// Node.js mein ES Modules Enable karna
// ============================================
/*
Method 1: package.json mein "type": "module" add karo
{
  "type": "module"
}

Method 2: File extension .mjs use karo
// file.mjs → ES Module
// file.cjs → CommonJS
*/

// ============================================
// Common Patterns
// ============================================

// Re-export (Barrel file)
/*
// components/index.js
export { Button } from './Button.js';
export { Input } from './Input.js';
export { Modal } from './Modal.js';

// Usage — ek jagah se sab import
import { Button, Input, Modal } from './components';
*/

// Namespace import
/*
import * as MathUtils from './math.js';
MathUtils.add(1, 2);
MathUtils.subtract(5, 3);
*/

// ============================================
// INTERVIEW TIP:
// - ES Modules modern standard hai — prefer this
// - CommonJS Node.js legacy hai but widely used
// - Tree-shaking sirf ES Modules mein hota hai
// - Dynamic import() lazy loading ke liye
// - Live binding vs value copy important difference hai
// ============================================
