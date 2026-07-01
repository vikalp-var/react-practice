// ============================================
// EVENT DELEGATION in JavaScript
// ============================================

/*
DEFINITION (Simple Language):
-----------------------------
Event Delegation matlab parent element pe ek hi event listener lagao 
aur child elements ke events ko handle karo. Har child pe alag alag 
listener lagane ki zaroorat nahi.

REAL WORLD EXAMPLE:
-------------------
Socho ek office hai jisme 100 employees hain. 
- BINA DELEGATION: Har employee ko ek separate phone dena (100 phones = expensive)
- EVENT DELEGATION: Ek receptionist rakhna jo sabke calls handle kare 
  aur sahi person ko transfer kare (1 phone = efficient)

Yeh kaam karta hai kyunki events BUBBLE UP hote hain — child se parent tak jaate hain.
*/

// ============================================
// PROBLEM: Bina Event Delegation
// ============================================

/*
// ❌ BAD: Har button pe alag listener — 1000 buttons = 1000 listeners
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', function() {
    console.log('Button clicked:', this.textContent);
  });
});
// Problem: Memory zyada use, dynamically added buttons pe kaam nahi karega
*/

// ============================================
// SOLUTION: Event Delegation
// ============================================

/*
// ✅ GOOD: Sirf parent pe ek listener
document.getElementById('button-container').addEventListener('click', function(e) {
  if (e.target.matches('.btn')) {
    console.log('Button clicked:', e.target.textContent);
  }
});
// Benefit: 1 listener, dynamically added buttons bhi handle honge
*/

// ============================================
// Example 1: Todo List
// ============================================

/*
<ul id="todo-list">
  <li>Task 1 <button class="delete">❌</button></li>
  <li>Task 2 <button class="delete">❌</button></li>
  <li>Task 3 <button class="delete">❌</button></li>
</ul>
*/

// ❌ Without delegation — naye items pe kaam nahi karega
/*
document.querySelectorAll('.delete').forEach(btn => {
  btn.addEventListener('click', function() {
    this.parentElement.remove();
  });
});
*/

// ✅ With delegation — sab items pe kaam karega
/*
document.getElementById('todo-list').addEventListener('click', function(e) {
  if (e.target.matches('.delete')) {
    e.target.closest('li').remove();
  }
});
*/

// ============================================
// Example 2: Navigation Menu
// ============================================

/*
<nav id="main-nav">
  <a href="#home" data-page="home">Home</a>
  <a href="#about" data-page="about">About</a>
  <a href="#contact" data-page="contact">Contact</a>
</nav>
*/

/*
document.getElementById('main-nav').addEventListener('click', function(e) {
  if (e.target.matches('a[data-page]')) {
    e.preventDefault();
    const page = e.target.dataset.page;
    console.log(`Navigate to: ${page}`);
    // loadPage(page);
  }
});
*/

// ============================================
// Example 3: Table Row Actions (Pure JS Demo)
// ============================================

const employees = [
  { id: 1, name: "Rahul", dept: "Engineering" },
  { id: 2, name: "Priya", dept: "Design" },
  { id: 3, name: "Amit", dept: "Marketing" },
];

// Delegation pattern in JS (non-DOM example for understanding)
class EventDelegator {
  constructor() {
    this.handlers = {};
  }

  on(eventType, selector, callback) {
    if (!this.handlers[eventType]) {
      this.handlers[eventType] = [];
    }
    this.handlers[eventType].push({ selector, callback });
  }

  trigger(eventType, target) {
    const handlers = this.handlers[eventType] || [];
    handlers.forEach(({ selector, callback }) => {
      if (target.type === selector) {
        callback(target);
      }
    });
  }
}

const delegator = new EventDelegator();
delegator.on("click", "button", (target) => console.log("Button:", target.id));
delegator.on("click", "link", (target) => console.log("Link:", target.id));

delegator.trigger("click", { type: "button", id: "submit-btn" });
// "Button: submit-btn"

// ============================================
// KEY CONCEPTS:
// ============================================
/*
1. Event Bubbling: Event child se parent tak jaata hai
   button → li → ul → body → html → document

2. e.target: Jo element pe actually click hua (child)
3. e.currentTarget: Jis pe listener lagaya hai (parent)
4. e.stopPropagation(): Bubbling rokna ho toh

5. Useful methods:
   - e.target.matches('.class') — check if target matches selector
   - e.target.closest('.parent') — nearest parent find karo
*/

// ============================================
// BENEFITS:
// - Memory efficient (1 listener vs 1000)
// - Dynamically added elements bhi handle hote hain
// - Less code, easy maintenance
//
// INTERVIEW TIP:
// - Always mention bubbling mechanism
// - matches() aur closest() methods mention karo
// - Real use case: lists, tables, forms with dynamic content
// ============================================
