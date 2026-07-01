// ============================================
// WEB WORKERS in JavaScript
// ============================================

/*
DEFINITION (Simple Language):
-----------------------------
Web Workers ek tarika hai heavy JavaScript code ko BACKGROUND THREAD mein 
run karne ka. Main thread (UI) block nahi hoti, toh page responsive rehta hai.

JavaScript normally SINGLE THREADED hai — ek waqt mein ek hi kaam.
Web Worker se tum alag thread bana sakte ho parallel processing ke liye.

REAL WORLD EXAMPLE:
-------------------
Main Thread = Restaurant ka waiter (UI serve karta hai)
Web Worker = Kitchen ka chef (heavy cooking karta hai background mein)

Agar waiter khud cooking kare toh customers wait karenge (UI freeze).
Chef ko kaam do (Worker), waiter free rahe customers ke liye (smooth UI).

USE CASES:
- Heavy calculations (sorting, filtering large data)
- Image/video processing
- Data parsing (large JSON/CSV)
- Encryption/decryption
- Real-time data processing
*/

// ============================================
// BASIC WEB WORKER
// ============================================

// ---- main.js (Main Thread) ----
/*
// Worker create karo
const worker = new Worker('worker.js');

// Worker ko message bhejo
worker.postMessage({ task: 'calculate', data: [1, 2, 3, 4, 5] });

// Worker se result lo
worker.onmessage = function(event) {
  console.log('Result from worker:', event.data);
};

// Error handling
worker.onerror = function(error) {
  console.error('Worker error:', error.message);
};

// Worker terminate karo (jab zaroorat na ho)
// worker.terminate();
*/

// ---- worker.js (Background Thread) ----
/*
self.onmessage = function(event) {
  const { task, data } = event.data;
  
  if (task === 'calculate') {
    // Heavy calculation — main thread block nahi hogi
    const result = data.reduce((sum, n) => sum + n, 0);
    
    // Result wapas bhejo
    self.postMessage(result);
  }
};
*/

// ============================================
// Example: Heavy Computation without Worker (BLOCKS UI)
// ============================================

// ❌ BAD — UI freeze ho jayegi
function heavyTaskBlocking() {
  console.log("Starting heavy task...");
  let result = 0;
  for (let i = 0; i < 1000000000; i++) {
    result += Math.sqrt(i);
  }
  console.log("Done:", result);
  // Is dauran button clicks, scrolling — sab freeze!
}

// ✅ GOOD — Worker mein karo
/*
// main.js
const worker = new Worker('heavy-worker.js');
worker.postMessage(1000000000);
worker.onmessage = (e) => console.log("Result:", e.data);
// UI responsive rahegi!

// heavy-worker.js
self.onmessage = (e) => {
  const limit = e.data;
  let result = 0;
  for (let i = 0; i < limit; i++) {
    result += Math.sqrt(i);
  }
  self.postMessage(result);
};
*/

// ============================================
// Inline Worker (without separate file)
// ============================================

function createInlineWorker(fn) {
  const blob = new Blob(
    [
      `self.onmessage = function(e) { self.postMessage((${fn.toString()})(e.data)); }`,
    ],
    { type: "application/javascript" },
  );
  return new Worker(URL.createObjectURL(blob));
}

// Usage
/*
const sortWorker = createInlineWorker(function(data) {
  return data.sort((a, b) => a - b); // Sort in background
});

sortWorker.postMessage([5, 3, 8, 1, 9, 2]);
sortWorker.onmessage = (e) => console.log("Sorted:", e.data);
*/

// ============================================
// SharedWorker (Multiple tabs share one worker)
// ============================================

/*
// shared-worker.js
const connections = [];

self.onconnect = function(e) {
  const port = e.ports[0];
  connections.push(port);
  
  port.onmessage = function(event) {
    // Broadcast to all connected tabs
    connections.forEach(p => p.postMessage(event.data));
  };
};

// main.js (any tab)
const shared = new SharedWorker('shared-worker.js');
shared.port.start();
shared.port.postMessage("Hello from Tab 1");
shared.port.onmessage = (e) => console.log(e.data);
*/

// ============================================
// LIMITATIONS of Web Workers:
// ============================================
/*
❌ DOM access nahi kar sakte (no document, no window)
❌ Parent page ka data directly access nahi kar sakte
❌ Same-origin policy lagti hai
✅ setTimeout, setInterval use kar sakte hain
✅ XMLHttpRequest / fetch use kar sakte hain
✅ Navigator, location (read-only) available
✅ IndexedDB use kar sakte hain
*/

// ============================================
// Service Worker (Network Proxy — Caching/Offline)
// ============================================

/*
// Register service worker
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js')
    .then(reg => console.log('SW registered'))
    .catch(err => console.log('SW failed'));
}

// sw.js — Cache assets for offline
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open('v1').then(cache => {
      return cache.addAll(['/index.html', '/styles.css', '/app.js']);
    })
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
});
*/

// ============================================
// TYPES OF WORKERS:
// ============================================
/*
| Type            | Purpose                    | Scope           |
|----------------|---------------------------|-----------------|
| Web Worker     | Heavy computation          | Single page     |
| Shared Worker  | Share between tabs         | Same origin     |
| Service Worker | Network proxy, caching     | All pages       |
*/

// ============================================
// Node.js Worker Threads (similar concept)
// ============================================

/*
const { Worker, isMainThread, parentPort } = require('worker_threads');

if (isMainThread) {
  const worker = new Worker(__filename);
  worker.postMessage('Hello Worker');
  worker.on('message', (msg) => console.log('From worker:', msg));
} else {
  parentPort.on('message', (msg) => {
    parentPort.postMessage(`Received: ${msg}`);
  });
}
*/

// ============================================
// INTERVIEW TIP:
// - Web Worker = background thread for heavy tasks
// - Communication via postMessage (copy, not reference)
// - No DOM access in workers
// - Service Worker = offline support, caching (PWA)
// - SharedWorker = multiple tabs share one worker
// - Use for: sorting, parsing, image processing
// - Alternative for small tasks: requestIdleCallback
// ============================================
