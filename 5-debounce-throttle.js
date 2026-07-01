// ============================================
// DEBOUNCE vs THROTTLE
// ============================================

/*
DEFINITION (Simple Language):
-----------------------------
DEBOUNCE: Jab tak user action kar raha hai tab tak kuch mat karo, 
jab user ruk jaaye tab karo. 
Jaise — lift ka darwaza tab tak band nahi hota jab tak log aa rahe hain.

THROTTLE: Ek fixed interval mein sirf ek baar karo, chahe kitni baar bhi trigger ho.
Jaise — ATM machine ek baar paisa dene ke baad 30 second wait karta hai.

REAL WORLD EXAMPLES:
--------------------
DEBOUNCE: Search bar — user type kar raha hai "iphone" 
  - Har key press pe API call nahi karni, user jab ruk jaaye tab karni hai
  
THROTTLE: Scroll event — page scroll karte waqt
  - Har pixel pe function run nahi karna, har 200ms mein ek baar hi karna hai
*/

// ============================================
// DEBOUNCE Implementation
// ============================================

function debounce(Fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer); // Pichla timer cancel karo
    timer = setTimeout(() => {
      Fn(...args);
    }, delay);
  };
}

// Usage: Search bar
const searchAPI = (query) => {
  console.log(`API call for: ${query}`);
};

const debouncedSearch = debounce(searchAPI, 500);

// Simulate typing: sirf last call execute hogi (500ms baad)
debouncedSearch("i");
debouncedSearch("ip");
debouncedSearch("iph");
debouncedSearch("ipho");
debouncedSearch("iphon");
debouncedSearch("iphone"); // Sirf yeh chalega — 500ms baad

// ============================================
// THROTTLE Implementation
// ============================================

function throttle(fn, limit) {
  let inThrottle = false;
  return function (...args) {
    if (!inThrottle) {
      fn(...args);
      inThrottle = true;
      setTimeout(() => {
        inThrottle = false;
      }, limit);
    }
  };
}
function throttle(fn, limit) {
  let inThrottle = false;
  return function (...args) {
    if (!inThrottle) {
      fn(...args);
      inThrottle = true;
      setTimeout(() => {
        inThrottle = false;
      }, limit);
    }
  };
}

// Usage: Scroll handler
const handleScroll = () => {
  console.log("Scroll position:", Date.now());
};

const throttledScroll = throttle(handleScroll, 1000);

// Simulate multiple scroll events — sirf 1 second mein ek baar chalega
// window.addEventListener('scroll', throttledScroll);

// ============================================
// DIFFERENCE TABLE:
// ============================================
/*
| Feature     | Debounce                    | Throttle                    |
|-------------|-----------------------------|-----------------------------|
| Kab chale   | Jab user ruk jaaye          | Fixed interval pe           |
| Use case    | Search, resize              | Scroll, mousemove           |
| Calls       | Sirf last call              | Pehli call (ya last)        |
| Real world  | Lift ka door                | ATM machine                 |
*/

// ============================================
// LEADING vs TRAILING Debounce
// ============================================

// Leading: Pehli baar turant chale, baad mein wait kare
function debounceLeading(fn, delay) {
  let timer;
  return function (...args) {
    if (!timer) {
      fn.apply(this, args); // Pehli baar turant execute
    }
    clearTimeout(timer);
    timer = setTimeout(() => {
      timer = null;
    }, delay);
  };
}

// ============================================
// INTERVIEW TIP:
// - Debounce = delay execution until pause
// - Throttle = limit execution to once per interval
// - Dono ka use performance optimization ke liye hota hai
// ============================================

function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      fn(...args);
    }, delay);
  };
}

function throttle(fn, limit) {
  let throttle = false;
  return (...args) => {
    if (!throttle) {
      fn(...args);
      throttle = true;
      setTimeout(() => {
        throttle = false;
      }, limit);
    }
  };
}
