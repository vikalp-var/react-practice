// ============================================
// DESIGN PATTERNS in JavaScript
// ============================================

/*
DEFINITION (Simple Language):
-----------------------------
Design Patterns = Code likhne ke proven (tested) tarike jo common 
problems solve karte hain. Ye templates hain — directly copy nahi 
karte, concept use karte hain.

REAL WORLD EXAMPLE:
-------------------
Design Pattern = Recipe book
- Problem aaye toh recipe (pattern) dekho
- Har baar naya experiment karne ki zaroorat nahi
- Tested hai, kaam karta hai

3 Categories:
1. CREATIONAL — Objects kaise banaye (Factory, Singleton)
2. STRUCTURAL — Objects kaise organize kare (Module, Decorator)
3. BEHAVIORAL — Objects kaise communicate kare (Observer, Mediator)
*/

// ============================================
// 1. SINGLETON Pattern
// ============================================
/*
Definition: Ek class ka sirf EK hi instance bane — poori app mein same object use ho.
Real World: Database connection — ek hi connection pool chahiye, 100 nahi.
*/

class Database {
  constructor() {
    if (Database.instance) {
      return Database.instance; // Already hai toh wohi return karo
    }
    this.connection = "MongoDB Connected";
    this.queries = 0;
    Database.instance = this;
  }

  query(sql) {
    this.queries++;
    console.log(`Query #${this.queries}: ${sql}`);
  }
}

const db1 = new Database();
const db2 = new Database();
console.log(db1 === db2); // true — same instance!
db1.query("SELECT * FROM users");
db2.query("INSERT INTO orders"); // Same object, queries = 2

// Modern Singleton (Module pattern)
const AppConfig = (() => {
  let instance;

  function createInstance() {
    return {
      apiUrl: "https://api.example.com",
      version: "2.0",
      getUrl() {
        return this.apiUrl;
      },
    };
  }

  return {
    getInstance() {
      if (!instance) instance = createInstance();
      return instance;
    },
  };
})();

const config1 = AppConfig.getInstance();
const config2 = AppConfig.getInstance();
console.log(config1 === config2); // true

// ============================================
// 2. FACTORY Pattern
// ============================================
/*
Definition: Object creation ka logic ek jagah centralize karo.
Caller ko nahi pata ki andar kaunsi class use ho rahi hai.
Real World: Zomato — "Food order karo" bolo, backend decide kare 
ki Pizza class use kare ya Burger class.
*/

class Car {
  constructor(brand) {
    this.brand = brand;
    this.type = "Car";
  }
}

class Truck {
  constructor(brand) {
    this.brand = brand;
    this.type = "Truck";
  }
}

class Bike {
  constructor(brand) {
    this.brand = brand;
    this.type = "Bike";
  }
}

class VehicleFactory {
  static create(type, brand) {
    switch (type) {
      case "car":
        return new Car(brand);
      case "truck":
        return new Truck(brand);
      case "bike":
        return new Bike(brand);
      default:
        throw new Error(`Unknown vehicle: ${type}`);
    }
  }
}

const myCar = VehicleFactory.create("car", "Toyota");
const myBike = VehicleFactory.create("bike", "Honda");
console.log(myCar); // { brand: "Toyota", type: "Car" }
console.log(myBike); // { brand: "Honda", type: "Bike" }

// ============================================
// 3. OBSERVER Pattern (Pub/Sub)
// ============================================
/*
Definition: Ek object (Subject) state change kare toh sab 
subscribers ko automatically notify ho.
Real World: YouTube channel — subscribe karo, naya video aaye toh notification mile.
*/

class EventEmitter {
  constructor() {
    this.events = {};
  }

  on(event, listener) {
    if (!this.events[event]) this.events[event] = [];
    this.events[event].push(listener);
    return this; // Chaining ke liye
  }

  off(event, listener) {
    if (this.events[event]) {
      this.events[event] = this.events[event].filter((l) => l !== listener);
    }
    return this;
  }

  emit(event, ...args) {
    if (this.events[event]) {
      this.events[event].forEach((listener) => listener(...args));
    }
    return this;
  }

  once(event, listener) {
    const wrapper = (...args) => {
      listener(...args);
      this.off(event, wrapper);
    };
    this.on(event, wrapper);
    return this;
  }
}

// Usage — YouTube Channel
const channel = new EventEmitter();

function subscriber1(video) {
  console.log(`Rahul watching: ${video}`);
}
function subscriber2(video) {
  console.log(`Priya watching: ${video}`);
}

channel.on("newVideo", subscriber1);
channel.on("newVideo", subscriber2);

channel.emit("newVideo", "JS Design Patterns");
// "Rahul watching: JS Design Patterns"
// "Priya watching: JS Design Patterns"

channel.off("newVideo", subscriber1); // Unsubscribe
channel.emit("newVideo", "React Hooks");
// "Priya watching: React Hooks" (sirf Priya ko mila)

// ============================================
// 4. MODULE Pattern
// ============================================
/*
Definition: Private aur public members separate karo using closures.
Real World: TV remote — buttons (public API) dikhte hain, 
circuit board (private) andar chhupi hai.
*/

const BankAccount = (() => {
  // Private variables — bahar se access nahi
  let balance = 0;
  const transactionHistory = [];

  function logTransaction(type, amount) {
    transactionHistory.push({ type, amount, date: new Date() });
  }

  // Public API
  return {
    deposit(amount) {
      if (amount <= 0) throw new Error("Invalid amount");
      balance += amount;
      logTransaction("deposit", amount);
      console.log(`Deposited ₹${amount}. Balance: ₹${balance}`);
    },

    withdraw(amount) {
      if (amount > balance) throw new Error("Insufficient funds");
      balance -= amount;
      logTransaction("withdrawal", amount);
      console.log(`Withdrew ₹${amount}. Balance: ₹${balance}`);
    },

    getBalance() {
      return balance;
    },

    getHistory() {
      return [...transactionHistory]; // Copy return karo, original nahi
    },
  };
})();

BankAccount.deposit(1000); // "Deposited ₹1000. Balance: ₹1000"
BankAccount.withdraw(300); // "Withdrew ₹300. Balance: ₹700"
// BankAccount.balance;      // undefined — private!
console.log(BankAccount.getBalance()); // 700

// ============================================
// 5. DECORATOR Pattern
// ============================================
/*
Definition: Existing object mein dynamically naye features add karo 
bina original code change kiye.
Real World: Coffee order — plain coffee mein milk, sugar, cream add karo.
Har addition ek decorator hai.
*/

class Coffee {
  cost() {
    return 50;
  }
  description() {
    return "Plain Coffee";
  }
}

class MilkDecorator {
  constructor(coffee) {
    this.coffee = coffee;
  }
  cost() {
    return this.coffee.cost() + 20;
  }
  description() {
    return this.coffee.description() + " + Milk";
  }
}

class SugarDecorator {
  constructor(coffee) {
    this.coffee = coffee;
  }
  cost() {
    return this.coffee.cost() + 10;
  }
  description() {
    return this.coffee.description() + " + Sugar";
  }
}

let myCoffee = new Coffee();
myCoffee = new MilkDecorator(myCoffee);
myCoffee = new SugarDecorator(myCoffee);

console.log(myCoffee.description()); // "Plain Coffee + Milk + Sugar"
console.log(myCoffee.cost()); // 80

// Function Decorator (simpler)
function withLogging(fn) {
  return function (...args) {
    console.log(`Calling ${fn.name} with:`, args);
    const result = fn(...args);
    console.log(`Result:`, result);
    return result;
  };
}

const add = (a, b) => a + b;
const loggedAdd = withLogging(add);
loggedAdd(3, 4); // "Calling add with: [3, 4]" → "Result: 7"

// ============================================
// 6. STRATEGY Pattern
// ============================================
/*
Definition: Algorithm family mein se runtime pe decide karo kaunsa use karna hai.
Real World: Payment gateway — user choose kare UPI/Card/NetBanking, 
har ek alag strategy hai.
*/

const paymentStrategies = {
  upi(amount) {
    console.log(`Paid ₹${amount} via UPI`);
    return { success: true, method: "UPI" };
  },

  card(amount) {
    console.log(`Paid ₹${amount} via Credit Card (2% fee)`);
    return { success: true, method: "Card", fee: amount * 0.02 };
  },

  netbanking(amount) {
    console.log(`Paid ₹${amount} via Net Banking`);
    return { success: true, method: "NetBanking" };
  },
};

function processPayment(strategy, amount) {
  if (!paymentStrategies[strategy]) {
    throw new Error(`Unknown payment method: ${strategy}`);
  }
  return paymentStrategies[strategy](amount);
}

processPayment("upi", 500); // "Paid ₹500 via UPI"
processPayment("card", 1000); // "Paid ₹1000 via Credit Card (2% fee)"

// ============================================
// 7. REVEALING MODULE Pattern
// ============================================

const Calculator = (() => {
  let result = 0;

  function add(n) {
    result += n;
    return this;
  }
  function subtract(n) {
    result -= n;
    return this;
  }
  function multiply(n) {
    result *= n;
    return this;
  }
  function getResult() {
    return result;
  }
  function reset() {
    result = 0;
    return this;
  }

  return { add, subtract, multiply, getResult, reset };
})();

Calculator.reset();
Calculator.add(10);
Calculator.multiply(2);
Calculator.subtract(5);
console.log(Calculator.getResult()); // 15

// ============================================
// PATTERNS SUMMARY:
// ============================================
/*
| Pattern    | Purpose                          | Use Case                |
|-----------|----------------------------------|------------------------|
| Singleton | One instance only                | DB connection, Config   |
| Factory   | Create objects without new       | UI components, APIs     |
| Observer  | Event-based communication        | Event systems, Redux    |
| Module    | Encapsulation (private/public)   | Libraries, utilities    |
| Decorator | Add features dynamically         | Middleware, logging     |
| Strategy  | Swap algorithms at runtime       | Payment, sorting        |
*/

// ============================================
// INTERVIEW TIP:
// - Singleton: DB connection pool, app config
// - Observer: React state, Node EventEmitter, Redux
// - Factory: React.createElement, document.createElement
// - Module: IIFE for encapsulation (pre-ES6)
// - Decorator: Express middleware, HOC in React
// - Har pattern ka real-world example yaad rakho
// ============================================
