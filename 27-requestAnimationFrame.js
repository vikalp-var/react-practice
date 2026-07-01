// ============================================
// requestAnimationFrame vs setTimeout
// ============================================

/*
DEFINITION (Simple Language):
-----------------------------
requestAnimationFrame (rAF): Browser ke paint cycle ke saath sync karke 
animation run karta hai. Smooth 60fps animation milti hai.

setTimeout: Fixed delay ke baad code run karta hai — browser ke 
paint cycle se synchronized NAHI hai.

REAL WORLD EXAMPLE:
-------------------
requestAnimationFrame = Train schedule ke hisaab se chalte ho 
  (browser ke refresh rate ke saath sync — smooth)
  
setTimeout = Apni marzi se chale jao 
  (timing mismatch ho sakti hai — janky animation)

Browser normally 60 times per second screen update karta hai (60fps = 16.67ms per frame).
rAF isi cycle ke saath kaam karta hai — setTimeout nahi.
*/

// ============================================
// setTimeout based Animation (❌ BAD)
// ============================================

/*
let position = 0;
const box = document.getElementById('box');

function animateWithTimeout() {
  position += 2;
  box.style.transform = `translateX(${position}px)`;
  
  if (position < 500) {
    setTimeout(animateWithTimeout, 16); // ~60fps try kar rahe hain
    // Problem: Exact 16ms guarantee nahi hai
    // Browser tab inactive ho toh bhi chalta rahega (waste)
  }
}
animateWithTimeout();
*/

// ============================================
// requestAnimationFrame Animation (✅ GOOD)
// ============================================

/*
let position = 0;
const box = document.getElementById('box');

function animateWithRAF() {
  position += 2;
  box.style.transform = `translateX(${position}px)`;
  
  if (position < 500) {
    requestAnimationFrame(animateWithRAF);
    // ✅ Browser ke paint cycle ke saath sync
    // ✅ Tab inactive ho toh pause ho jaata hai
    // ✅ Battery save hoti hai
  }
}
requestAnimationFrame(animateWithRAF);
*/

// ============================================
// Smooth Animation with Timestamp
// ============================================

/*
function smoothAnimation(timestamp) {
  // timestamp = milliseconds since page load
  const duration = 2000; // 2 seconds mein complete
  const startTime = smoothAnimation.startTime || (smoothAnimation.startTime = timestamp);
  const elapsed = timestamp - startTime;
  const progress = Math.min(elapsed / duration, 1); // 0 to 1
  
  const box = document.getElementById('box');
  box.style.transform = `translateX(${progress * 500}px)`;
  box.style.opacity = 1 - progress;
  
  if (progress < 1) {
    requestAnimationFrame(smoothAnimation);
  }
}
requestAnimationFrame(smoothAnimation);
*/

// ============================================
// Cancel Animation
// ============================================

/*
let animationId;

function startAnimation() {
  function animate() {
    // ... animation logic
    animationId = requestAnimationFrame(animate);
  }
  animationId = requestAnimationFrame(animate);
}

function stopAnimation() {
  cancelAnimationFrame(animationId); // Roko!
}
*/

// ============================================
// COMPARISON TABLE
// ============================================
/*
| Feature              | requestAnimationFrame    | setTimeout           |
|---------------------|-------------------------|---------------------|
| Sync with display   | ✅ Yes (60fps)           | ❌ No               |
| Background tabs     | ✅ Auto-pauses           | ❌ Keeps running    |
| Battery usage       | ✅ Efficient             | ❌ Wasteful         |
| Smooth animation    | ✅ Guaranteed smooth     | ❌ Can be janky     |
| Timing accuracy     | ✅ Frame-perfect         | ❌ Minimum 4ms      |
| Use case            | Visual animations        | Delayed tasks       |
*/

// ============================================
// Performance Optimization with rAF
// ============================================

// Debounce scroll/resize with rAF
/*
let ticking = false;

window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(() => {
      // Heavy DOM work here — runs once per frame max
      updateScrollPosition();
      ticking = false;
    });
    ticking = true;
  }
});
*/

// ============================================
// Batch DOM Reads/Writes with rAF
// ============================================

/*
// ❌ BAD: Layout thrashing (read-write-read-write)
elements.forEach(el => {
  const height = el.offsetHeight; // Read (triggers layout)
  el.style.height = height + 10 + 'px'; // Write (invalidates layout)
});

// ✅ GOOD: Batch reads, then batch writes in rAF
const heights = elements.map(el => el.offsetHeight); // All reads first

requestAnimationFrame(() => {
  elements.forEach((el, i) => {
    el.style.height = heights[i] + 10 + 'px'; // All writes together
  });
});
*/

// ============================================
// FPS Counter using rAF
// ============================================

/*
let frameCount = 0;
let lastTime = performance.now();

function countFPS(currentTime) {
  frameCount++;
  
  if (currentTime - lastTime >= 1000) {
    console.log(`FPS: ${frameCount}`);
    frameCount = 0;
    lastTime = currentTime;
  }
  
  requestAnimationFrame(countFPS);
}
requestAnimationFrame(countFPS);
*/

// ============================================
// Node.js Equivalent (No rAF available)
// ============================================

// Node.js mein rAF nahi hai, alternatives:
// - setImmediate() — next iteration of event loop
// - process.nextTick() — before next I/O
// - setTimeout(fn, 0) — macrotask queue mein

// ============================================
// WHEN TO USE WHAT:
// ============================================
/*
requestAnimationFrame:
  ✅ DOM animations
  ✅ Canvas/WebGL rendering
  ✅ Scroll-linked effects
  ✅ Smooth transitions
  ✅ Game loops

setTimeout/setInterval:
  ✅ Delayed actions (show toast after 3s)
  ✅ Polling APIs
  ✅ Non-visual timers
  ✅ Debounce/throttle

CSS Animations/Transitions:
  ✅ Simple animations (prefer over JS when possible)
  ✅ Hardware accelerated
  ✅ Less code
*/

// ============================================
// INTERVIEW TIP:
// - rAF = 60fps, sync with browser paint cycle
// - setTimeout = not synced, can cause jank
// - rAF pauses in background tabs (battery friendly)
// - Use rAF for any visual/DOM animation
// - CSS animations > rAF > setTimeout (performance order)
// - cancelAnimationFrame se roko
// ============================================
