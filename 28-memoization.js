// ============================================
// MEMOIZATION in JavaScript
// ============================================

/*
DEFINITION (Simple Language):
-----------------------------
Memoization = Function ke results CACHE (store) karna taaki same input 
ke liye dobara calculation na karni pade — directly stored result return karo.

REAL WORLD EXAMPLE:
-------------------
Socho Math teacher se pucha: "15 × 17 kitna hai?"
- Pehli baar: Teacher calculate karega → 255 (time laga)
- Doosri baar same sawal: "255" — yaad hai, turant bola (cached!)

Bina Memoization = Har baar calculator use karna
Memoization = Ek baar answer note kar lena, agle baar seedha padh lena
*/

// ============================================
// WITHOUT Memoization (Slow for repeated calls)
// ============================================

function slowSquare(n) {
  console.log(`Computing square of ${n}...`);
  // Simulate heavy computation
  let result = 0;
  for (let i = 0; i < 1000000; i++) {
    result = n * n;
  }
  return result;
}

console.log(slowSquare(5)); // Computing... 25
console.log(slowSquare(5)); // Computing... 25 (AGAIN calculated — waste!)
console.log(slowSquare(5)); // Computing... 25 (AGAIN — 3rd time waste!)

// ============================================
// WITH Memoization (Fast for repeated calls)
// ============================================

function memoizedSquare() {
  const cache = {};

  return function (n) {
    if (n in cache) {
      console.log(`Cache hit for ${n}`);
      return cache[n]; // Stored result return karo
    }

    console.log(`Computing square of ${n}...`);
    const result = n * n;
    cache[n] = result; // Store karo future ke liye
    return result;
  };
}

const square = memoizedSquare();
console.log(square(5)); // Computing... 25
console.log(square(5)); // Cache hit! 25 (instant!)
console.log(square(6)); // Computing... 36
console.log(square(6)); // Cache hit! 36

// ============================================
// Generic Memoize Function
// ============================================

function memoize(fn) {
  const cache = new Map();

  return function (...args) {
    const key = JSON.stringify(args);

    if (cache.has(key)) {
      return cache.get(key); // Return cached result
    }

    const result = fn.apply(this, args);
    cache.set(key, result); // Store result
    return result;
  };
}

// Usage
const expensiveAdd = (a, b) => {
  console.log("Calculating...");
  return a + b;
};

const memoizedAdd = memoize(expensiveAdd);
console.log(memoizedAdd(1, 2)); // "Calculating..." → 3
console.log(memoizedAdd(1, 2)); // 3 (from cache — no log!)
console.log(memoizedAdd(3, 4)); // "Calculating..." → 7

// ============================================
// USE CASE 1: Fibonacci (Classic Example)
// ============================================

// ❌ Without memoization — O(2^n) — EXTREMELY SLOW
function fibSlow(n) {
  if (n <= 1) return n;
  return fibSlow(n - 1) + fibSlow(n - 2);
}
// fibSlow(40) → takes several seconds!

// ✅ With memoization — O(n) — FAST
function fibMemo(n, memo = {}) {
  if (n in memo) return memo[n];
  if (n <= 1) return n;

  memo[n] = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);
  return memo[n];
}

console.log(fibMemo(40)); // 102334155 — instant!
console.log(fibMemo(100)); // 354224848179262000000 — still fast!

// ============================================
// USE CASE 2: API Call Caching
// ============================================

const memoizedFetch = memoize(async function (url) {
  console.log(`Fetching: ${url}`);
  const response = await fetch(url);
  return response.json();
});

// First call — actual API call
// await memoizedFetch("/api/users/1"); // Fetching...
// Second call — from cache (no API call)
// await memoizedFetch("/api/users/1"); // Instant!

// ============================================
// USE CASE 3: DOM Queries
// ============================================

const getElement = memoize(function (selector) {
  console.log(`Querying DOM for: ${selector}`);
  return document.querySelector(selector);
});

// getElement('#header'); // Queries DOM
// getElement('#header'); // Returns cached element

// ============================================
// Advanced Memoize with Cache Limit (LRU-like)
// ============================================

function memoizeWithLimit(fn, maxSize = 100) {
  const cache = new Map();

  return function (...args) {
    const key = JSON.stringify(args);

    if (cache.has(key)) {
      // Move to end (most recently used)
      const value = cache.get(key);
      cache.delete(key);
      cache.set(key, value);
      return value;
    }

    const result = fn.apply(this, args);
    cache.set(key, result);

    // Limit exceed ho toh oldest hata do
    if (cache.size > maxSize) {
      const firstKey = cache.keys().next().value;
      cache.delete(firstKey);
    }

    return result;
  };
}

// ============================================
// Memoize with Expiry (TTL)
// ============================================

function memoizeWithTTL(fn, ttl = 5000) {
  const cache = new Map();

  return function (...args) {
    const key = JSON.stringify(args);
    const cached = cache.get(key);

    if (cached && Date.now() - cached.timestamp < ttl) {
      return cached.value; // Still valid
    }

    const result = fn.apply(this, args);
    cache.set(key, { value: result, timestamp: Date.now() });
    return result;
  };
}

// Cache 5 seconds ke liye valid hai, phir fresh data fetch hoga

// ============================================
// WHEN TO USE Memoization:
// ============================================
/*
✅ USE WHEN:
- Pure functions (same input = same output)
- Expensive computations (recursive, math-heavy)
- Repeated calls with same arguments
- API calls jo frequently same data maangti hain

❌ DON'T USE WHEN:
- Function has side effects (writes to DB, logs)
- Arguments are very large objects (memory waste)
- Results change over time (non-deterministic)
- Function is already fast
*/

// ============================================
// INTERVIEW TIP:
// - Memoization = caching function results
// - Fibonacci memoization is #1 interview question
// - Generic memoize function likhna aana chahiye
// - Trade-off: Memory vs Speed
// - Use Map over {} for better key handling
// - Real world: React.memo, useMemo, reselect (Redux)
// ============================================
