// OOPS -> object oriented programming system ek programminng paradigm hai jisme hm real world cheeziein ko objects ki tarha code likhte hain.
// har object ke apne properties aur methods hote hai

// 4 pillars of OOPS -> 1. Encapsulation 2. Abstraction 3. Inheritance 4. Polymorphism

// 1. Encapsulation -> isme hum data aur functions ko ek single unit me wrap kar dete hain, jise class kehte hain. Isse data hiding hoti hai aur security badhti hai.

// Real World Example: ATM Machine
// - Paisa andar band hai (dikhta nahi) = #balance private field
// - PIN daalna padta hai = verifyPin() method
// - Sirf buttons se kaam hota hai = Getters/Setters
// - Directly vault nahi khol sakte = Direct access blocked

// --------- Without Encapsulation (WRONG way) ---------
class UserBad {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
}
const user1 = new UserBad("Vikas", 22);
user1.age = -5; // koi bhi galat value set kar sakta hai, no validation!
console.log(user1.age); // -5 (galat value set ho gayi)

// --------- With Encapsulation (RIGHT way) ---------
class UserGood {
  #name; // # lagane se private ho jata hai
  #age;

  constructor(name, age) {
    this.#name = name;
    this.setAge(age);
  }

  // Getter - data read karne ke liye
  getName() {
    return this.#name;
  }

  getAge() {
    return this.#age;
  }

  // Setter - controlled access + validation
  setAge(age) {
    if (age > 0 && age < 150) {
      this.#age = age;
    } else {
      console.log("Invalid age! Age 1 se 149 ke beech honi chahiye");
    }
  }
}

const user2 = new UserGood("Vikas", 22);
console.log(user2.getName()); // "Vikas"
console.log(user2.getAge()); // 22
user2.setAge(-5); // Invalid age! (validation rokegi)
user2.setAge(25); // Age updated to 25
// user2.#name;               // Error! Private field bahar se access nahi hoga

// --------- Real World Example: Bank Account (ATM jaisa) ---------
class BankAccount {
  #balance;
  #pin;
  #accountHolder;

  constructor(name, pin, initialBalance) {
    this.#accountHolder = name;
    this.#pin = pin;
    this.#balance = initialBalance;
  }

  #verifyPin(pin) {
    return this.#pin === pin;
  }

  deposit(amount) {
    if (amount > 0) {
      this.#balance += amount;
      console.log(
        `Rs.${amount} jama ho gaye. New Balance: Rs.${this.#balance}`,
      );
    } else {
      console.log("Invalid amount!");
    }
  }

  withdraw(pin, amount) {
    if (!this.#verifyPin(pin)) {
      console.log("Galat PIN! Transaction failed.");
      return;
    }
    if (amount > this.#balance) {
      console.log("Insufficient balance!");
      return;
    }
    this.#balance -= amount;
    console.log(`Rs.${amount} nikal gaye. Remaining: Rs.${this.#balance}`);
  }

  checkBalance(pin) {
    if (!this.#verifyPin(pin)) {
      console.log("Galat PIN!");
      return;
    }
    console.log(`Balance: Rs.${this.#balance}`);
  }
}

const myAccount = new BankAccount("Vikas", 1234, 10000);
myAccount.deposit(5000); // Rs.5000 jama ho gaye. New Balance: Rs.15000
myAccount.withdraw(1234, 3000); // Rs.3000 nikal gaye. Remaining: Rs.12000
myAccount.withdraw(9999, 1000); // Galat PIN! Transaction failed.
myAccount.checkBalance(1234); // Balance: Rs.12000
// myAccount.#balance;            // Error! Direct access nahi milega
// myAccount.#pin;                // Error! PIN chhupa hua hai

// Encapsulation ke fayde:
// 1. Data Security - koi bahar se directly data change nahi kar sakta
// 2. Validation - setter me check laga sakte ho (age negative nahi ho sakti)
// 3. Flexibility - andar ka code badlo, bahar kuch nahi badlega
// 4. Code Organization - related data + methods ek jagah

// Interview Answer: "Encapsulation matlab data aur methods ko ek class me bind karna
// aur sensitive data ko private rakh kar sirf controlled methods (getters/setters)
// ke through access dena. Jaise ATM me balance directly access nahi hota,
// PIN daalke authorized buttons ke through hi operations hote hain."

// 2. Abstraction --> isme hum complex system ke details ko hide kar dete hain aur sirf essential features ko dikhate hain. Isse user ko sirf zaruri information milti hai aur complexity se bachata hai.

// Real World Example: Coffee Machine
// - Aap sirf ek button press karte ho "Make Coffee"
// - Andar kya ho raha hai? Pani garam, beans grind, brew, filter - sab chhupa hua hai
// - Aapko sirf RESULT chahiye (coffee), PROCESS nahi dikhna chahiye

// Real World Example 2: Car
// - Aap sirf steering, brake, accelerator use karte ho
// - Engine ke andar piston kaise chal raha, fuel kaise jal raha - yeh nahi pata hona chahiye
// - Simple interface dikhao, complexity chhupao

// --------- Without Abstraction (WRONG way) ---------
class CoffeeMachineBad {
  constructor() {
    this.waterTemp = 0;
    this.beansGround = false;
  }

  boilWater() {
    this.waterTemp = 96;
    console.log("Pani garam ho raha hai...");
  }

  grindBeans() {
    this.beansGround = true;
    console.log("Beans pis rahe hain...");
  }

  brew() {
    console.log("Brewing...");
  }

  pourInCup() {
    console.log("Cup me daal rahe hain...");
  }
}

// User ko sab kuch khud karna padega - bohot complex!
const badMachine = new CoffeeMachineBad();
badMachine.boilWater();
badMachine.grindBeans();
badMachine.brew();
badMachine.pourInCup();
// User ko har step pata hona chahiye - yeh GALAT hai

// --------- With Abstraction (RIGHT way) ---------
class CoffeeMachineGood {
  #waterTemp;
  #beansGround;

  constructor() {
    this.#waterTemp = 0;
    this.#beansGround = false;
  }

  // Private methods - user ko nahi dikhenge
  #boilWater() {
    this.#waterTemp = 96;
    console.log("Pani garam ho raha hai...");
  }

  #grindBeans() {
    this.#beansGround = true;
    console.log("Beans pis rahe hain...");
  }

  #brew() {
    console.log("Brewing...");
  }

  #pourInCup() {
    console.log("Cup me daal rahe hain...");
  }

  // Sirf YEH ek method user ko dikhega - Simple Interface!
  makeCoffee() {
    this.#boilWater();
    this.#grindBeans();
    this.#brew();
    this.#pourInCup();
    console.log("Coffee ready hai!");
  }
}

const goodMachine = new CoffeeMachineGood();
goodMachine.makeCoffee(); // Bas ek button - sab automatic!
// goodMachine.#boilWater(); // Error! User access nahi kar sakta

// --------- Example 2: Car Abstraction ---------
class Car {
  #engine;
  #fuelSystem;
  #electricalSystem;

  constructor(brand) {
    this.brand = brand;
    this.#engine = "off";
    this.#fuelSystem = "idle";
    this.#electricalSystem = "standby";
  }

  // Complex internal processes - user ko nahi pata
  #startEngine() {
    this.#electricalSystem = "active";
    this.#fuelSystem = "injecting";
    this.#engine = "running";
    console.log("Engine start ho gaya...");
  }

  #stopEngine() {
    this.#engine = "off";
    this.#fuelSystem = "idle";
    console.log("Engine band ho gaya...");
  }

  // Simple interface - user ko sirf yeh dikhega
  start() {
    console.log(`${this.brand} start ho rahi hai...`);
    this.#startEngine();
    console.log("Ready to drive!");
  }

  stop() {
    console.log(`${this.brand} band ho rahi hai...`);
    this.#stopEngine();
  }

  accelerate() {
    console.log("Speed badh rahi hai...");
  }

  brake() {
    console.log("Gaadi ruk rahi hai...");
  }
}

const myCar = new Car("Maruti");
myCar.start(); // Simple - bas start() bolo
myCar.accelerate(); // Simple - bas accelerate() bolo
myCar.brake(); // Simple
myCar.stop(); // Simple
// myCar.#startEngine(); // Error! Internal process access nahi hoga

// --------- Example 3: Abstract Class Pattern (JS me) ---------
// JS me direct abstract class nahi hai, but hum simulate kar sakte hain
class Shape {
  constructor(name) {
    if (new.target === Shape) {
      throw new Error(
        "Shape directly create nahi kar sakte! Yeh abstract hai.",
      );
    }
    this.name = name;
  }

  // Abstract method - har child ko apna implementation dena padega
  area() {
    throw new Error("area() method implement karo apni class me!");
  }

  // Common method - sabko milega
  display() {
    console.log(`${this.name} ka area: ${this.area()}`);
  }
}

class Circle extends Shape {
  constructor(radius) {
    super("Circle");
    this.radius = radius;
  }

  area() {
    return (Math.PI * this.radius * this.radius).toFixed(2);
  }
}

class Rectangle extends Shape {
  constructor(width, height) {
    super("Rectangle");
    this.width = width;
    this.height = height;
  }

  area() {
    return this.width * this.height;
  }
}

// const s = new Shape("test"); // Error! Abstract class directly nahi ban sakti
const circle = new Circle(5);
circle.display(); // Circle ka area: 78.54

const rect = new Rectangle(4, 6);
rect.display(); // Rectangle ka area: 24

// Abstraction ke fayde:
// 1. Simplicity - user ko sirf simple interface milta hai
// 2. Security - internal logic chhupa hua hai
// 3. Maintainability - andar ka code badlo, user ko fark nahi padega
// 4. Reusability - abstract class se multiple child classes bana sakte ho

// Encapsulation vs Abstraction (Interview Question):
// Encapsulation = DATA chhupana (private fields + getters/setters)
// Abstraction = COMPLEXITY chhupana (simple interface, complex logic andar)
// Encapsulation = HOW (kaise data protect kiya)
// Abstraction = WHAT (user ko kya dikhaya)

// Interview Answer: "Abstraction matlab complex implementation chhupa do aur user ko
// sirf simple interface do. Jaise car me aap sirf steering aur brake use karte ho,
// engine ke andar kya ho raha hai woh matter nahi karta. Code me hum private methods
// me complexity rakhte hain aur ek simple public method expose karte hain."

// 3. Inheritance -> isme ek class (child class) doosri class (parent class) ke properties aur methods ko inherit kar sakti hai. Isse code reusability badhti hai aur hierarchical relationships banti hai.

// Real World Example: Baap-Beta Relationship
// - Baap ke paas ghar, gaadi, zameen hai (properties)
// - Beta ko sab kuch milta hai (inherit) + apna kuch aur bhi bana sakta hai
// - Beta ke paas baap wali cheezein + apni nayi cheezein dono hoti hain

// Real World Example 2: Animal Kingdom
// - Har Animal khata hai, sota hai (common behavior)
// - Dog bhi khata hai + bhonkta hai (inherited + own)
// - Cat bhi khati hai + meow karti hai (inherited + own)

// --------- Without Inheritance (WRONG way - code repeat ho raha) ---------
class DogBad {
  constructor(name, breed) {
    this.name = name;
    this.breed = breed;
  }
  eat() {
    console.log(`${this.name} kha raha hai`);
  }
  sleep() {
    console.log(`${this.name} so raha hai`);
  }
  bark() {
    console.log(`${this.name} bhonk raha hai`);
  }
}

class CatBad {
  constructor(name, breed) {
    this.name = name;
    this.breed = breed;
  }
  eat() {
    console.log(`${this.name} kha rahi hai`);
  } // SAME code repeat!
  sleep() {
    console.log(`${this.name} so rahi hai`);
  } // SAME code repeat!
  meow() {
    console.log(`${this.name} meow kar rahi hai`);
  }
}
// Problem: eat() aur sleep() dono me repeat ho raha - DRY principle violate!

// --------- With Inheritance (RIGHT way) ---------
class Animal {
  constructor(name, type) {
    this.name = name;
    this.type = type;
  }

  eat() {
    console.log(`${this.name} khana kha raha hai`);
  }

  sleep() {
    console.log(`${this.name} so raha hai`);
  }

  info() {
    console.log(`Name: ${this.name}, Type: ${this.type}`);
  }
}

// Dog extends Animal - Dog ko Animal ki saari cheezein mil gayi
class Dog extends Animal {
  constructor(name, breed) {
    super(name, "Dog"); // super() = parent ka constructor call karo
    this.breed = breed;
  }

  // Apna special method
  bark() {
    console.log(`${this.name} bhonk raha hai! Woof!`);
  }

  // Apna special method
  fetch() {
    console.log(`${this.name} ball le ke aa raha hai`);
  }
}

// Cat extends Animal
class Cat extends Animal {
  constructor(name, color) {
    super(name, "Cat");
    this.color = color;
  }

  meow() {
    console.log(`${this.name} meow kar rahi hai!`);
  }

  scratch() {
    console.log(`${this.name} scratch kar rahi hai`);
  }
}

const tommy = new Dog("Tommy", "Labrador");
tommy.eat(); // Tommy khana kha raha hai (inherited from Animal)
tommy.sleep(); // Tommy so raha hai (inherited from Animal)
tommy.bark(); // Tommy bhonk raha hai! Woof! (own method)
tommy.info(); // Name: Tommy, Type: Dog (inherited)

const kitty = new Cat("Kitty", "White");
kitty.eat(); // Kitty khana kha raha hai (inherited)
kitty.meow(); // Kitty meow kar rahi hai! (own method)

// --------- Example 2: Employee System (Real Project jaisa) ---------
class Employee {
  constructor(name, id, salary) {
    this.name = name;
    this.id = id;
    this.salary = salary;
  }

  work() {
    console.log(`${this.name} kaam kar raha hai`);
  }

  getSalary() {
    return this.salary;
  }

  getDetails() {
    console.log(
      `ID: ${this.id}, Name: ${this.name}, Salary: Rs.${this.salary}`,
    );
  }
}

class Manager extends Employee {
  constructor(name, id, salary, teamSize) {
    super(name, id, salary); // Parent ka constructor
    this.teamSize = teamSize;
  }

  // Apna method
  conductMeeting() {
    console.log(
      `${this.name} meeting le raha hai with ${this.teamSize} logo ke saath`,
    );
  }

  // Parent method ko override (modify) bhi kar sakte hain
  work() {
    console.log(
      `${this.name} team manage kar raha hai + code review kar raha hai`,
    );
  }
}

class Developer extends Employee {
  constructor(name, id, salary, language) {
    super(name, id, salary);
    this.language = language;
  }

  code() {
    console.log(`${this.name} ${this.language} me code likh raha hai`);
  }

  work() {
    console.log(
      `${this.name} ${this.language} me features develop kar raha hai`,
    );
  }
}

const mgr = new Manager("Rahul", 101, 80000, 5);
mgr.getDetails(); // ID: 101, Name: Rahul, Salary: Rs.80000 (inherited)
mgr.work(); // Rahul team manage kar raha hai... (overridden)
mgr.conductMeeting(); // Rahul meeting le raha hai with 5 logo ke saath

const dev = new Developer("Vikas", 102, 60000, "JavaScript");
dev.getDetails(); // ID: 102, Name: Vikas, Salary: Rs.60000 (inherited)
dev.work(); // Vikas JavaScript me features develop kar raha hai (overridden)
dev.code(); // Vikas JavaScript me code likh raha hai (own)

// --------- Example 3: Multi-level Inheritance ---------
class LivingBeing {
  breathe() {
    console.log("Saans le raha hai...");
  }
}

class Human extends LivingBeing {
  speak() {
    console.log("Bol raha hai...");
  }
}

class Student extends Human {
  study() {
    console.log("Padh raha hai...");
  }
}

const student = new Student();
student.breathe(); // LivingBeing se mila (grandparent)
student.speak(); // Human se mila (parent)
student.study(); // Apna method (own)

// --------- super keyword samjho ---------
class Parent {
  constructor(name) {
    this.name = name;
    console.log("Parent constructor chala");
  }

  greet() {
    return `Namaste, main ${this.name} hoon`;
  }
}

class Child extends Parent {
  constructor(name, age) {
    super(name); // Parent ka constructor call karna ZAROORI hai (pehle)
    this.age = age;
    console.log("Child constructor chala");
  }

  greet() {
    // super.greet() se parent ka method bhi call kar sakte ho
    return `${super.greet()} aur meri umar ${this.age} saal hai`;
  }
}

const child = new Child("Vikas", 22);
// Output: "Parent constructor chala" phir "Child constructor chala"
console.log(child.greet());
// "Namaste, main Vikas hoon aur meri umar 22 saal hai"

// Inheritance ke fayde:
// 1. Code Reusability - ek baar likho, kahin bhi use karo
// 2. DRY Principle - Don't Repeat Yourself
// 3. Hierarchical Structure - real world jaisi relationship
// 4. Easy Maintenance - parent me change karo, sab children me reflect hoga

// Inheritance ke types:
// 1. Single Inheritance - ek parent, ek child (Dog extends Animal)
// 2. Multi-level Inheritance - chain (Student extends Human extends LivingBeing)
// 3. Hierarchical - ek parent, multiple children (Dog, Cat dono extend Animal)
// Note: JS me Multiple Inheritance nahi hota (ek class 2 parents extend nahi kar sakti)

// Interview Answer: "Inheritance matlab ek child class parent class ke properties aur
// methods ko inherit karti hai, jisse code reuse hota hai. Jaise har Employee ka naam,
// id, salary hota hai - yeh common cheezein parent me rakh di. Manager aur Developer
// apne special methods add kar lete hain. extends keyword se inherit karte hain aur
// super() se parent ka constructor call karte hain."

// 4. Polymorphism -> isme ek function ya method multiple forms le sakta hai. Isse hum same function name ke saath different implementations kar sakte hain, jise method overloading ya method overriding kehte hain.

// Poly = Many (bahut), Morph = Forms (roop)
// Polymorphism = Bahut roop - EK NAAM, ALAG ALAG KAAM

// Real World Example: "Draw" word bolo toh:
// - Painter -> painting banayega
// - Architect -> building ka design banayega
// - Kid -> cartoon draw karega
// - Same word "Draw" but har kisi ka matlab alag!

// Real World Example 2: "+" Operator
// - 2 + 3 = 5 (addition)
// - "Hello" + " World" = "Hello World" (concatenation)
// - Same operator, alag behavior based on input!

// ============ TYPE 1: Method Overriding (Runtime Polymorphism) ============
// Child class parent ka method override (badal) kar deti hai

class PaymentMethod {
  pay(amount) {
    console.log(`Rs.${amount} pay karna hai`);
  }
}

class UPI extends PaymentMethod {
  pay(amount) {
    console.log(`Rs.${amount} UPI se pay ho gaye (PhonePe/GPay)`);
  }
}

class CreditCard extends PaymentMethod {
  pay(amount) {
    console.log(`Rs.${amount} Credit Card se pay ho gaye`);
  }
}

class Cash extends PaymentMethod {
  pay(amount) {
    console.log(`Rs.${amount} Cash me de diye`);
  }
}

// SAME method name "pay()" - but har class me ALAG behavior!
const payments = [new UPI(), new CreditCard(), new Cash()];

payments.forEach((method) => {
  method.pay(500); // Same call, different output!
});
// Rs.500 UPI se pay ho gaye (PhonePe/GPay)
// Rs.500 Credit Card se pay ho gaye
// Rs.500 Cash me de diye

// ============ TYPE 2: Method Overloading (JS me simulate) ============
// Same function naam, but different parameters ke basis pe alag kaam
// Note: JS me true overloading nahi hai, but simulate kar sakte hain

class Calculator {
  // Ek hi method - different inputs handle karega
  add(...args) {
    if (args.length === 2) {
      return args[0] + args[1];
    } else if (args.length === 3) {
      return args[0] + args[1] + args[2];
    } else if (typeof args[0] === "string") {
      return args.join(" ");
    }
    return args.reduce((sum, num) => sum + num, 0);
  }
}

const calc = new Calculator();
console.log(calc.add(2, 3)); // 5 (2 numbers)
console.log(calc.add(1, 2, 3)); // 6 (3 numbers)
console.log(calc.add("Hello", "World")); // "Hello World" (strings)

// ============ Example 2: Shape Area (Classic Interview Example) ============
class ShapeBase {
  area() {
    throw new Error("area() implement karo!");
  }

  describe() {
    console.log(`Is shape ka area hai: ${this.area()}`);
  }
}

class CircleShape extends ShapeBase {
  constructor(radius) {
    super();
    this.radius = radius;
  }

  area() {
    return (Math.PI * this.radius * this.radius).toFixed(2);
  }
}

class RectangleShape extends ShapeBase {
  constructor(width, height) {
    super();
    this.width = width;
    this.height = height;
  }

  area() {
    return this.width * this.height;
  }
}

class TriangleShape extends ShapeBase {
  constructor(base, height) {
    super();
    this.base = base;
    this.height = height;
  }

  area() {
    return (0.5 * this.base * this.height).toFixed(2);
  }
}

// SAME method .area() - but har shape apne formula se calculate karega
const shapes = [
  new CircleShape(5),
  new RectangleShape(4, 6),
  new TriangleShape(3, 8),
];

shapes.forEach((shape) => {
  shape.describe();
});
// Is shape ka area hai: 78.54 (Circle: PI * r * r)
// Is shape ka area hai: 24 (Rectangle: w * h)
// Is shape ka area hai: 12.00 (Triangle: 0.5 * b * h)

// ============ Example 3: Notification System (Real Project) ============
class Notification {
  send(message) {
    console.log(`Notification: ${message}`);
  }
}

class EmailNotification extends Notification {
  send(message) {
    console.log(`Email bhej diya: "${message}"`);
  }
}

class SMSNotification extends Notification {
  send(message) {
    console.log(`SMS bhej diya: "${message}"`);
  }
}

class PushNotification extends Notification {
  send(message) {
    console.log(`Push notification bhej diya: "${message}"`);
  }
}

// Ek function jo kisi bhi notification type ke saath kaam karega
function notifyUser(notificationMethod, message) {
  notificationMethod.send(message); // Polymorphism in action!
}

notifyUser(new EmailNotification(), "Order confirmed!");
notifyUser(new SMSNotification(), "OTP: 1234");
notifyUser(new PushNotification(), "New message aaya hai!");
// Email bhej diya: "Order confirmed!"
// SMS bhej diya: "OTP: 1234"
// Push notification bhej diya: "New message aaya hai!"

// ============ Example 4: toString() Override (Built-in Polymorphism) ============
class Product {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }

  // JavaScript ka built-in toString() override kar rahe hain
  toString() {
    return `${this.name} - Rs.${this.price}`;
  }
}

const phone = new Product("iPhone", 80000);
console.log(`Product: ${phone}`); // Product: iPhone - Rs.80000
// Normally [object Object] aata, but humne toString() override kiya!

// ============ Example 5: Duck Typing (JS Special Polymorphism) ============
// "Agar koi cheez duck jaisi chalti hai aur duck jaisi bolti hai, toh woh duck hai"
// Matlab: JS me type matter nahi karta, method exist kare bas!

class Printer {
  print() {
    console.log("Printer se print ho raha hai");
  }
}

class Screen {
  print() {
    console.log("Screen pe display ho raha hai");
  }
}

class Logger {
  print() {
    console.log("Log file me likh raha hai");
  }
}

// Inhe koi common parent nahi chahiye - bas "print()" method hona chahiye
function printAll(items) {
  items.forEach((item) => item.print()); // Duck typing!
}

printAll([new Printer(), new Screen(), new Logger()]);
// Printer se print ho raha hai
// Screen pe display ho raha hai
// Log file me likh raha hai

// Polymorphism ke fayde:
// 1. Flexibility - same interface, different implementations
// 2. Code Reusability - ek function multiple types ke saath kaam karega
// 3. Extensibility - nayi class add karo, purana code change nahi karna
// 4. Clean Code - switch/if-else ki zaroorat nahi

// Polymorphism ke types JS me:
// 1. Method Overriding - child class parent ka method badal de (Runtime)
// 2. Method Overloading - same naam, different parameters (Simulated in JS)
// 3. Duck Typing - type nahi, method existence matter karta hai
// 4. Operator Overloading - + operator numbers aur strings dono ke saath kaam karta hai

// Interview Answer: "Polymorphism matlab ek hi method ya function alag-alag classes
// me alag behave kare. Jaise .pay() method call karo toh UPI apne tarike se pay karega,
// CreditCard apne tarike se. Same interface, different implementation. JS me yeh
// method overriding aur duck typing se achieve hota hai. Isse code flexible aur
// extensible banta hai - nayi class add karo, baaki code change nahi karna padta."

// OOPS ke concepts programming ko modular, reusable aur maintainable banate hain. Isse hum complex problems ko easily solve kar sakte hain aur code ko organize kar sakte hain.
