/**
 * =============================================================
 * NODE.JS INTERVIEW QUESTIONS & ANSWERS (Beginner to Advanced)
 * Hindi + English (Hinglish) with Real-Life Examples
 * =============================================================
 */

// ==========================================
// 🟢 BEGINNER LEVEL QUESTIONS
// ==========================================

// ============================================================
// Q1: Node.js kya hai? Ye browser JavaScript se kaise different hai?
// ============================================================
/**
 * Answer:
 * Node.js ek JavaScript runtime environment hai jo V8 engine 
 * (Chrome ka JS engine) pe bana hai. Ye JavaScript ko server-side
 * run karne deta hai.
 *
 * Browser JS vs Node.js:
 * | Feature        | Browser JS          | Node.js              |
 * |----------------|---------------------|----------------------|
 * | Environment    | Browser             | Server               |
 * | DOM Access     | Yes (document, window) | No                |
 * | File System    | No                  | Yes (fs module)      |
 * | Modules        | ES Modules          | CommonJS + ES Modules|
 * | Global Object  | window              | global / globalThis  |
 * | Use Case       | UI, DOM manipulation| APIs, servers, tools |
 *
 * Key Features of Node.js:
 * 1. Single-threaded (event loop se handle)
 * 2. Non-blocking I/O (asynchronous)
 * 3. Event-driven architecture
 * 4. NPM (world's largest package registry)
 * 5. Cross-platform
 *
 * Real-Life Example:
 * - Netflix, LinkedIn, Uber, PayPal sab Node.js use karte hain
 * - Real-time apps (chat, gaming) ke liye best hai
 */

// Node.js specific - ye browser mein nahi chalega
const os = require("os");
console.log(`Platform: ${os.platform()}`);
console.log(`CPU Cores: ${os.cpus().length}`);
console.log(`Free Memory: ${(os.freemem() / 1024 / 1024).toFixed(2)} MB`);

// Global object
console.log(globalThis === global); // true (Node.js mein)

// ============================================================
// Q2: Node.js ka Event Loop kya hai? Kaise kaam karta hai?
// ============================================================
/**
 * Answer:
 * Event Loop Node.js ka core hai. Ye single thread pe asynchronous
 * operations handle karta hai.
 *
 * Event Loop Phases (order mein):
 * 1. Timers: setTimeout, setInterval callbacks
 * 2. Pending Callbacks: I/O callbacks (delayed)
 * 3. Idle/Prepare: Internal use
 * 4. Poll: New I/O events, I/O callbacks execute
 * 5. Check: setImmediate callbacks
 * 6. Close Callbacks: close events (socket.on('close'))
 *
 * Microtask Queue (har phase ke baad check hota hai):
 * - process.nextTick() (highest priority)
 * - Promise callbacks (.then, .catch)
 *
 * Real-Life Example:
 * - Restaurant analogy: Ek waiter (single thread) multiple tables
 *   handle karta hai. Order deke kitchen (OS) ko bhejta hai,
 *   tab tak doosri table serve karta hai.
 */

// Event Loop demonstration
console.log("1. Synchronous - Start");

setTimeout(() => {
  console.log("2. setTimeout (Timer phase)");
}, 0);

setImmediate(() => {
  console.log("3. setImmediate (Check phase)");
});

process.nextTick(() => {
  console.log("4. process.nextTick (Microtask - highest priority)");
});

Promise.resolve().then(() => {
  console.log("5. Promise.then (Microtask)");
});

console.log("6. Synchronous - End");

/**
 * Output Order:
 * 1. Synchronous - Start
 * 6. Synchronous - End
 * 4. process.nextTick (Microtask - highest priority)
 * 5. Promise.then (Microtask)
 * 2. setTimeout (Timer phase)
 * 3. setImmediate (Check phase)
 *
 * Explanation:
 * - Pehle synchronous code chalta hai (1, 6)
 * - Phir microtasks (nextTick > Promise)
 * - Phir timer phase (setTimeout)
 * - Phir check phase (setImmediate)
 */

// ============================================================
// Q3: Callback kya hai? Callback Hell kya hai?
// ============================================================
/**
 * Answer:
 * Callback ek function hai jo doosre function ko argument ke taur pe
 * diya jaata hai, aur baad mein execute hota hai (jab operation complete ho).
 *
 * Callback Hell = Nested callbacks ka pyramid structure
 * (readability aur maintainability kharab ho jaati hai)
 *
 * Solution: Promises ya async/await use karo
 *
 * Real-Life Example:
 * - File read karke database mein save karke email bhejo
 * - Multiple dependent API calls
 */

const fs = require("fs");

// Simple Callback
function greet(name, callback) {
  const message = `Hello, ${name}!`;
  callback(message);
}

greet("Vikas", (msg) => {
  console.log(msg); // Hello, Vikas!
});

// Error-first callback (Node.js convention)
fs.readFile("example.txt", "utf8", (err, data) => {
  if (err) {
    console.error("Error reading file:", err.message);
    return;
  }
  console.log("File content:", data);
});

// ❌ CALLBACK HELL (Pyramid of Doom)
/*
fs.readFile('file1.txt', 'utf8', (err, data1) => {
    if (err) return console.error(err);
    fs.readFile('file2.txt', 'utf8', (err, data2) => {
        if (err) return console.error(err);
        fs.writeFile('output.txt', data1 + data2, (err) => {
            if (err) return console.error(err);
            fs.readFile('output.txt', 'utf8', (err, result) => {
                if (err) return console.error(err);
                console.log('Final result:', result);
            });
        });
    });
});
*/

// ✅ SOLUTION: Promises
const fsPromises = require("fs").promises;

async function processFiles() {
  try {
    const data1 = await fsPromises.readFile("file1.txt", "utf8");
    const data2 = await fsPromises.readFile("file2.txt", "utf8");
    await fsPromises.writeFile("output.txt", data1 + data2);
    const result = await fsPromises.readFile("output.txt", "utf8");
    console.log("Final result:", result);
  } catch (err) {
    console.error("Error:", err.message);
  }
}

// ============================================================
// Q4: Modules kya hain Node.js mein? CommonJS vs ES Modules?
// ============================================================
/**
 * Answer:
 * Module ek reusable code ka piece hai. Node.js mein code ko
 * modules mein organize karte hain.
 *
 * CommonJS (CJS) - Node.js ka original module system:
 * - require() se import
 * - module.exports se export
 * - Synchronous loading
 * - .js extension (default)
 *
 * ES Modules (ESM) - Modern JavaScript standard:
 * - import/export keywords
 * - Asynchronous loading
 * - .mjs extension ya "type": "module" in package.json
 * - Top-level await support
 *
 * Module Types in Node.js:
 * 1. Core modules (fs, path, http, os) - built-in
 * 2. Local modules (apne files)
 * 3. Third-party modules (npm packages)
 */

// ===== CommonJS =====
// math.js (export)
// module.exports = {
//     add: (a, b) => a + b,
//     subtract: (a, b) => a - b,
// };

// main.js (import)
// const math = require('./math');
// console.log(math.add(2, 3)); // 5

// ===== ES Modules =====
// math.mjs (export)
// export const add = (a, b) => a + b;
// export const subtract = (a, b) => a - b;
// export default class Calculator { ... }

// main.mjs (import)
// import Calculator, { add, subtract } from './math.mjs';

// Core modules example
const path = require("path");
const http = require("http");

console.log(path.join("/users", "vikas", "documents"));
// /users/vikas/documents

console.log(path.extname("report.pdf")); // .pdf
console.log(path.basename("/home/user/file.txt")); // file.txt

// Module caching - require() result cache hota hai
// Pehli baar load, baad mein cache se milta hai
console.log(require.cache); // Cached modules dikhaata hai

// ============================================================
// Q5: npm kya hai? package.json mein kya kya hota hai?
// ============================================================
/**
 * Answer:
 * npm = Node Package Manager
 * - Packages install/manage karna
 * - Scripts run karna
 * - Dependencies manage karna
 *
 * package.json important fields:
 * {
 *   "name": "my-app",
 *   "version": "1.0.0",
 *   "description": "My awesome app",
 *   "main": "index.js",         // Entry point
 *   "scripts": {                 // Custom commands
 *     "start": "node index.js",
 *     "dev": "nodemon index.js",
 *     "test": "jest"
 *   },
 *   "dependencies": {},          // Production dependencies
 *   "devDependencies": {},       // Development only
 *   "engines": { "node": ">=18" }
 * }
 *
 * Important Commands:
 * npm init -y              → package.json create
 * npm install express      → dependency install
 * npm install -D nodemon   → devDependency install
 * npm run dev              → script run
 * npm update               → packages update
 * npm audit                → security check
 *
 * package-lock.json:
 * - Exact versions lock karta hai
 * - Team mein sab same versions use karein
 * - NEVER delete karo, git mein commit karo
 *
 * Semantic Versioning (semver): MAJOR.MINOR.PATCH
 * - ^1.2.3 → 1.x.x allowed (minor + patch updates)
 * - ~1.2.3 → 1.2.x allowed (only patch updates)
 * - 1.2.3  → Exact version only
 */

// ============================================================
// Q6: HTTP Module se basic server kaise banate hain?
// ============================================================
/**
 * Answer:
 * Node.js ka built-in http module se bina kisi framework ke
 * web server bana sakte hain.
 *
 * Real-Life Example:
 * - Simple API server
 * - Static file server
 * - Webhook receiver
 */

const httpModule = require("http");

// Basic HTTP Server
const server = httpModule.createServer((req, res) => {
  // req = incoming request info
  // res = response object

  const { method, url } = req;

  // Simple routing
  if (method === "GET" && url === "/") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end("<h1>Hello from Node.js Server!</h1>");
  } else if (method === "GET" && url === "/api/users") {
    const users = [
      { id: 1, name: "Vikas" },
      { id: 2, name: "Rahul" },
    ];
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(users));
  } else if (method === "POST" && url === "/api/users") {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
    });
    req.on("end", () => {
      const user = JSON.parse(body);
      res.writeHead(201, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ message: "User created", user }));
    });
  } else {
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Route not found" }));
  }
});

// server.listen(3000, () => {
//     console.log('Server running on http://localhost:3000');
// });

// ============================================================
// Q7: File System (fs) module kaise use karte hain?
// ============================================================
/**
 * Answer:
 * fs module se files/directories create, read, update, delete kar sakte hain.
 *
 * 3 Ways:
 * 1. Synchronous (blocking) - fs.readFileSync()
 * 2. Callback (async) - fs.readFile()
 * 3. Promise-based (async) - fs.promises.readFile()
 *
 * Real-Life Example:
 * - Log files manage karna
 * - Config files read/write
 * - File upload handle karna
 * - Directory structure create karna
 */

// Synchronous (blocking - avoid in production)
try {
  const data = fs.readFileSync("example.txt", "utf8");
  console.log("Sync read:", data);
} catch (err) {
  console.log("File not found (expected)");
}

// Callback-based (non-blocking)
fs.readFile("example.txt", "utf8", (err, data) => {
  if (err) {
    console.log("Callback: File not found");
    return;
  }
  console.log("Callback read:", data);
});

// Promise-based (recommended!)
async function fileOperations() {
  const fsp = require("fs").promises;

  try {
    // Create/Write file
    await fsp.writeFile("test.txt", "Hello Node.js!\nLine 2\nLine 3");
    console.log("File written!");

    // Read file
    const content = await fsp.readFile("test.txt", "utf8");
    console.log("Content:", content);

    // Append to file
    await fsp.appendFile("test.txt", "\nAppended line!");

    // File stats
    const stats = await fsp.stat("test.txt");
    console.log("Size:", stats.size, "bytes");
    console.log("Is file:", stats.isFile());
    console.log("Created:", stats.birthtime);

    // Rename file
    await fsp.rename("test.txt", "renamed.txt");

    // Create directory
    await fsp.mkdir("new-folder", { recursive: true });

    // Read directory
    const files = await fsp.readdir(".");
    console.log("Files:", files);

    // Delete file
    await fsp.unlink("renamed.txt");

    // Delete directory
    await fsp.rmdir("new-folder");
  } catch (err) {
    console.error("Error:", err.message);
  }
}

// fileOperations();

// ============================================================
// Q8: Streams kya hain Node.js mein?
// ============================================================
/**
 * Answer:
 * Streams data ko chunks mein process karte hain (poora memory mein
 * load nahi karte). Large files ke liye essential hai.
 *
 * 4 Types of Streams:
 * 1. Readable - Data read karna (fs.createReadStream, http request)
 * 2. Writable - Data write karna (fs.createWriteStream, http response)
 * 3. Duplex - Read + Write dono (TCP socket)
 * 4. Transform - Data modify karna during read/write (zlib compression)
 *
 * Real-Life Example:
 * - 10GB video file upload karna (chunk by chunk)
 * - Live video streaming
 * - Log file continuously read karna
 * - File compression (gzip)
 */

// ❌ BAD: Poori file memory mein load (2GB file = 2GB RAM!)
// const data = fs.readFileSync('huge-file.txt');

// ✅ GOOD: Stream se chunk by chunk process
const readStream = fs.createReadStream("example.txt", {
  encoding: "utf8",
  highWaterMark: 64 * 1024, // 64KB chunks
});

const writeStream = fs.createWriteStream("copy.txt");

readStream.on("data", (chunk) => {
  console.log(`Received ${chunk.length} bytes`);
  writeStream.write(chunk);
});

readStream.on("end", () => {
  console.log("Read complete!");
  writeStream.end();
});

readStream.on("error", (err) => {
  console.error("Read error:", err.message);
});

// Pipe - Shortcut (readable → writable connect karna)
// fs.createReadStream('input.txt')
//     .pipe(fs.createWriteStream('output.txt'));

// Transform Stream - Data modify during transfer
const { Transform } = require("stream");

const upperCaseTransform = new Transform({
  transform(chunk, encoding, callback) {
    // Chunk ko uppercase karke aage bhejo
    this.push(chunk.toString().toUpperCase());
    callback();
  },
});

// Pipeline: Read → Transform → Write
// fs.createReadStream('input.txt')
//     .pipe(upperCaseTransform)
//     .pipe(fs.createWriteStream('output-upper.txt'));

// Stream with compression
const zlib = require("zlib");
// fs.createReadStream('large-file.txt')
//     .pipe(zlib.createGzip())
//     .pipe(fs.createWriteStream('large-file.txt.gz'));

// ============================================================
// Q9: Events aur EventEmitter kya hai?
// ============================================================
/**
 * Answer:
 * Node.js event-driven architecture follow karta hai.
 * EventEmitter class se custom events create aur handle kar sakte hain.
 *
 * Methods:
 * - .on(event, listener) - Event listener add karo
 * - .emit(event, ...args) - Event trigger karo
 * - .once(event, listener) - Sirf ek baar listen karo
 * - .removeListener() - Listener remove karo
 * - .removeAllListeners() - Sab remove karo
 *
 * Real-Life Example:
 * - Order system (order placed → send email → update inventory)
 * - Logger system
 * - WebSocket connections
 * - Game events
 */

const EventEmitter = require("events");

// Basic EventEmitter
const emitter = new EventEmitter();

// Listen for event
emitter.on("userRegistered", (user) => {
  console.log(`Welcome email sent to ${user.email}`);
});

emitter.on("userRegistered", (user) => {
  console.log(`User ${user.name} added to newsletter`);
});

// Trigger event
emitter.emit("userRegistered", { name: "Vikas", email: "vikas@gmail.com" });

// once - Sirf ek baar execute hoga
emitter.once("appStarted", () => {
  console.log("App started! (this will print only once)");
});

emitter.emit("appStarted"); // Prints
emitter.emit("appStarted"); // Nothing happens

// Custom EventEmitter class
class OrderSystem extends EventEmitter {
  placeOrder(order) {
    console.log(`Order #${order.id} placed!`);
    // Event emit karo
    this.emit("orderPlaced", order);
  }

  cancelOrder(orderId) {
    console.log(`Order #${orderId} cancelled!`);
    this.emit("orderCancelled", orderId);
  }
}

const orderSystem = new OrderSystem();

// Event listeners
orderSystem.on("orderPlaced", (order) => {
  console.log(`📧 Confirmation email sent for order #${order.id}`);
});

orderSystem.on("orderPlaced", (order) => {
  console.log(`📦 Inventory updated for order #${order.id}`);
});

orderSystem.on("orderCancelled", (orderId) => {
  console.log(`💰 Refund initiated for order #${orderId}`);
});

// Use
orderSystem.placeOrder({ id: "ORD-001", item: "Laptop", amount: 50000 });
orderSystem.cancelOrder("ORD-001");

// ============================================================
// Q10: Buffer kya hai Node.js mein?
// ============================================================
/**
 * Answer:
 * Buffer raw binary data store karta hai (fixed-size memory chunk).
 * JavaScript mein binary data handle karne ke liye Buffer use hota hai.
 *
 * Kyun chahiye:
 * - File system operations (images, videos)
 * - Network protocols (TCP/UDP)
 * - Cryptography
 * - Streams internally buffers use karte hain
 *
 * Real-Life Example:
 * - Image upload process karna
 * - Encryption/Decryption
 * - Binary file read karna
 */

// Buffer create karna
const buf1 = Buffer.alloc(10); // 10 bytes, filled with 0
const buf2 = Buffer.from("Hello Node.js"); // String se buffer
const buf3 = Buffer.from([72, 101, 108, 108, 111]); // Array se buffer

console.log(buf2); // <Buffer 48 65 6c 6c 6f ...>
console.log(buf2.toString()); // "Hello Node.js"
console.log(buf3.toString()); // "Hello"
console.log(buf2.length); // 13 (bytes)

// Buffer operations
const buf4 = Buffer.from("Hello");
const buf5 = Buffer.from(" World");
const combined = Buffer.concat([buf4, buf5]);
console.log(combined.toString()); // "Hello World"

// Buffer to JSON
console.log(buf4.toJSON());
// { type: 'Buffer', data: [72, 101, 108, 108, 111] }

// Compare buffers
console.log(Buffer.compare(buf4, buf5)); // -1, 0, or 1

// Base64 encoding/decoding
const original = "Secret Message";
const base64 = Buffer.from(original).toString("base64");
console.log("Encoded:", base64); // U2VjcmV0IE1lc3NhZ2U=
const decoded = Buffer.from(base64, "base64").toString("utf8");
console.log("Decoded:", decoded); // Secret Message

// ==========================================
// 🟡 INTERMEDIATE LEVEL QUESTIONS
// ==========================================

// ============================================================
// Q11: Express.js kya hai? Basic REST API kaise banate hain?
// ============================================================
/**
 * Answer:
 * Express.js Node.js ka sabse popular web framework hai.
 * Ye HTTP server banana simple bana deta hai.
 *
 * Features:
 * - Routing (GET, POST, PUT, DELETE)
 * - Middleware support
 * - Template engines
 * - Static file serving
 * - Error handling
 *
 * Real-Life Example:
 * - REST API for mobile app backend
 * - E-commerce backend
 * - Blog API
 */

/*
const express = require('express');
const app = express();

// Middleware
app.use(express.json()); // Body parsing
app.use(express.urlencoded({ extended: true }));

// In-memory database
let users = [
    { id: 1, name: 'Vikas', email: 'vikas@gmail.com' },
    { id: 2, name: 'Rahul', email: 'rahul@gmail.com' },
];

// ===== CRUD Routes =====

// GET all users
app.get('/api/users', (req, res) => {
    // Query parameters
    const { page = 1, limit = 10, search } = req.query;
    let result = users;
    
    if (search) {
        result = users.filter(u => 
            u.name.toLowerCase().includes(search.toLowerCase())
        );
    }
    
    res.json({
        success: true,
        count: result.length,
        data: result
    });
});

// GET single user
app.get('/api/users/:id', (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id));
    
    if (!user) {
        return res.status(404).json({ 
            success: false, 
            error: 'User not found' 
        });
    }
    
    res.json({ success: true, data: user });
});

// POST create user
app.post('/api/users', (req, res) => {
    const { name, email } = req.body;
    
    // Validation
    if (!name || !email) {
        return res.status(400).json({ 
            success: false, 
            error: 'Name and email required' 
        });
    }
    
    const newUser = {
        id: users.length + 1,
        name,
        email
    };
    
    users.push(newUser);
    res.status(201).json({ success: true, data: newUser });
});

// PUT update user
app.put('/api/users/:id', (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id));
    
    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }
    
    const { name, email } = req.body;
    if (name) user.name = name;
    if (email) user.email = email;
    
    res.json({ success: true, data: user });
});

// DELETE user
app.delete('/api/users/:id', (req, res) => {
    const index = users.findIndex(u => u.id === parseInt(req.params.id));
    
    if (index === -1) {
        return res.status(404).json({ error: 'User not found' });
    }
    
    users.splice(index, 1);
    res.json({ success: true, message: 'User deleted' });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
*/

// ============================================================
// Q12: Middleware kya hai? Kaise kaam karta hai?
// ============================================================
/**
 * Answer:
 * Middleware ek function hai jo request aur response ke beech mein
 * execute hota hai. Ye req, res, next parameters leta hai.
 *
 * Request → Middleware1 → Middleware2 → Route Handler → Response
 *
 * Types:
 * 1. Application-level (app.use())
 * 2. Router-level (router.use())
 * 3. Error-handling (4 parameters: err, req, res, next)
 * 4. Built-in (express.json(), express.static())
 * 5. Third-party (cors, helmet, morgan)
 *
 * Real-Life Example:
 * - Authentication check
 * - Request logging
 * - CORS handling
 * - Rate limiting
 * - Input validation
 */

/*
const express = require('express');
const app = express();

// 1. Logger Middleware (Application-level)
const logger = (req, res, next) => {
    const start = Date.now();
    
    // Response finish hone pe log karo
    res.on('finish', () => {
        const duration = Date.now() - start;
        console.log(
            `[${new Date().toISOString()}] ${req.method} ${req.url} ` +
            `${res.statusCode} - ${duration}ms`
        );
    });
    
    next(); // IMPORTANT: next() call karna zaruri hai!
};

app.use(logger); // Sab routes pe lagega

// 2. Authentication Middleware
const authenticate = (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
        return res.status(401).json({ error: 'No token provided' });
    }
    
    try {
        // Token verify karo (JWT example)
        // const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const decoded = { id: 1, name: 'Vikas' }; // Fake
        req.user = decoded; // Request mein user attach karo
        next();
    } catch (err) {
        res.status(401).json({ error: 'Invalid token' });
    }
};

// Specific routes pe authentication
app.get('/api/profile', authenticate, (req, res) => {
    res.json({ user: req.user });
});

// 3. Validation Middleware
const validateUser = (req, res, next) => {
    const { name, email } = req.body;
    const errors = [];
    
    if (!name || name.length < 2) {
        errors.push('Name must be at least 2 characters');
    }
    if (!email || !email.includes('@')) {
        errors.push('Valid email is required');
    }
    
    if (errors.length > 0) {
        return res.status(400).json({ errors });
    }
    
    next();
};

app.post('/api/users', validateUser, (req, res) => {
    // Yahan tak aaya matlab validation pass ho gayi
    res.status(201).json({ message: 'User created' });
});

// 4. Rate Limiting Middleware
const rateLimiter = (() => {
    const requests = new Map();
    const WINDOW_MS = 60 * 1000; // 1 minute
    const MAX_REQUESTS = 100;
    
    return (req, res, next) => {
        const ip = req.ip;
        const now = Date.now();
        
        if (!requests.has(ip)) {
            requests.set(ip, { count: 1, startTime: now });
            return next();
        }
        
        const record = requests.get(ip);
        
        if (now - record.startTime > WINDOW_MS) {
            // Window expired, reset
            requests.set(ip, { count: 1, startTime: now });
            return next();
        }
        
        if (record.count >= MAX_REQUESTS) {
            return res.status(429).json({ 
                error: 'Too many requests. Try again later.' 
            });
        }
        
        record.count++;
        next();
    };
})();

app.use(rateLimiter);

// 5. Error Handling Middleware (4 parameters - MUST have all 4!)
const errorHandler = (err, req, res, next) => {
    console.error('Error:', err.stack);
    
    res.status(err.statusCode || 500).json({
        success: false,
        error: err.message || 'Internal Server Error'
    });
};

// Error handling middleware LAST mein lagana!
app.use(errorHandler);
*/

// ============================================================
// Q13: Environment Variables kaise manage karte hain?
// ============================================================
/**
 * Answer:
 * Environment variables sensitive data (API keys, DB passwords) store
 * karne ke liye use hote hain. Code mein hardcode NEVER karo!
 *
 * Methods:
 * 1. .env file + dotenv package (most common)
 * 2. process.env direct
 * 3. OS-level environment variables
 * 4. Docker environment variables
 *
 * Security Rules:
 * - .env file ko .gitignore mein ZAROOR daalo
 * - Secrets kabhi code mein hardcode mat karo
 * - Production mein environment variables use karo
 */

// .env file example:
/*
PORT=3000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_NAME=myapp
DB_USER=admin
DB_PASS=supersecret123
JWT_SECRET=my-jwt-secret-key
API_KEY=sk-1234567890
*/

// dotenv se load karna
// require('dotenv').config();

// Config file pattern (Best Practice)
const config = {
  port: process.env.PORT || 3000,
  nodeEnv: process.env.NODE_ENV || "development",
  db: {
    host: process.env.DB_HOST || "localhost",
    port: parseInt(process.env.DB_PORT) || 5432,
    name: process.env.DB_NAME || "myapp",
    user: process.env.DB_USER || "admin",
    password: process.env.DB_PASS,
  },
  jwt: {
    secret: process.env.JWT_SECRET,
    expiresIn: "7d",
  },
  isDev: process.env.NODE_ENV === "development",
  isProd: process.env.NODE_ENV === "production",
};

// Validation - App start hote hi check karo ki sab env vars hain
function validateEnv() {
  const required = ["DB_HOST", "DB_PASS", "JWT_SECRET"];
  const missing = required.filter((key) => !process.env[key]);

  if (missing.length > 0) {
    console.error(`Missing environment variables: ${missing.join(", ")}`);
    process.exit(1);
  }
}

// ============================================================
// Q14: Error Handling best practices Node.js mein?
// ============================================================
/**
 * Answer:
 * Node.js mein error handling bahut important hai kyunki unhandled
 * errors se server crash ho jaata hai.
 *
 * Types of Errors:
 * 1. Operational errors (expected - invalid input, DB down)
 * 2. Programming errors (bugs - undefined variable, wrong type)
 *
 * Best Practices:
 * - Async code mein try/catch use karo
 * - Express mein centralized error handler
 * - Custom error classes banao
 * - Uncaught exceptions handle karo
 * - Proper logging (winston, pino)
 */

// Custom Error Classes
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true; // Expected error
    Error.captureStackTrace(this, this.constructor);
  }
}

class NotFoundError extends AppError {
  constructor(resource = "Resource") {
    super(`${resource} not found`, 404);
  }
}

class ValidationError extends AppError {
  constructor(message) {
    super(message, 400);
  }
}

class UnauthorizedError extends AppError {
  constructor(message = "Unauthorized access") {
    super(message, 401);
  }
}

// Usage in route
async function getUser(userId) {
  if (!userId) {
    throw new ValidationError("User ID is required");
  }

  const user = null; // Simulate not found
  if (!user) {
    throw new NotFoundError("User");
  }

  return user;
}

// Async error wrapper (No need to write try/catch in every route)
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

// Usage:
// app.get('/api/users/:id', asyncHandler(async (req, res) => {
//     const user = await getUser(req.params.id);
//     res.json(user);
// }));

// Global error handlers
process.on("uncaughtException", (err) => {
  console.error("UNCAUGHT EXCEPTION! Shutting down...");
  console.error(err.name, err.message);
  process.exit(1);
});

process.on("unhandledRejection", (reason, promise) => {
  console.error("UNHANDLED REJECTION! Shutting down...");
  console.error(reason);
  // server.close(() => process.exit(1));
});

// ============================================================
// Q15: Authentication & Authorization (JWT)
// ============================================================
/**
 * Answer:
 * Authentication = "Tum kaun ho?" (Identity verify)
 * Authorization = "Tumhe permission hai?" (Access check)
 *
 * JWT (JSON Web Token):
 * - Stateless authentication
 * - 3 parts: Header.Payload.Signature
 * - Server pe session store nahi karna padta
 *
 * Flow:
 * 1. User login → Server JWT generate karke deta hai
 * 2. Client har request mein JWT bhejta hai (Authorization header)
 * 3. Server JWT verify karke access deta hai
 *
 * Real-Life Example:
 * - Login system
 * - API protection
 * - Role-based access (admin, user, moderator)
 */

/*
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';
const JWT_EXPIRES_IN = '7d';

// Fake user database
const usersDB = [];

// ===== REGISTER =====
app.post('/api/auth/register', async (req, res) => {
    const { name, email, password } = req.body;
    
    // Check if user exists
    if (usersDB.find(u => u.email === email)) {
        return res.status(400).json({ error: 'Email already exists' });
    }
    
    // Hash password (NEVER store plain text!)
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    
    // Save user
    const user = {
        id: usersDB.length + 1,
        name,
        email,
        password: hashedPassword,
        role: 'user'
    };
    usersDB.push(user);
    
    // Generate JWT
    const token = jwt.sign(
        { id: user.id, email: user.email, role: user.role },
        JWT_SECRET,
        { expiresIn: JWT_EXPIRES_IN }
    );
    
    res.status(201).json({
        success: true,
        token,
        user: { id: user.id, name: user.name, email: user.email }
    });
});

// ===== LOGIN =====
app.post('/api/auth/login', async (req, res) => {
    const { email, password } = req.body;
    
    // Find user
    const user = usersDB.find(u => u.email === email);
    if (!user) {
        return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    // Generate JWT
    const token = jwt.sign(
        { id: user.id, email: user.email, role: user.role },
        JWT_SECRET,
        { expiresIn: JWT_EXPIRES_IN }
    );
    
    res.json({ success: true, token });
});

// ===== AUTH MIDDLEWARE =====
const protect = async (req, res, next) => {
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ error: 'No token provided' });
    }
    
    const token = authHeader.split(' ')[1];
    
    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        if (err.name === 'TokenExpiredError') {
            return res.status(401).json({ error: 'Token expired' });
        }
        return res.status(401).json({ error: 'Invalid token' });
    }
};

// ===== ROLE-BASED AUTHORIZATION =====
const authorize = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ 
                error: 'Not authorized to access this route' 
            });
        }
        next();
    };
};

// Protected routes
app.get('/api/profile', protect, (req, res) => {
    res.json({ user: req.user });
});

// Admin only route
app.delete('/api/users/:id', protect, authorize('admin'), (req, res) => {
    res.json({ message: 'User deleted (admin only)' });
});
*/

// ============================================================
// Q16: Database Integration (MongoDB with Mongoose)
// ============================================================
/**
 * Answer:
 * MongoDB = NoSQL document database (JSON-like documents store karta hai)
 * Mongoose = MongoDB ka ODM (Object Document Mapper) - Node.js ke liye
 *
 * Why Mongoose:
 * - Schema validation
 * - Middleware (pre/post hooks)
 * - Type casting
 * - Query building
 * - Virtual properties
 *
 * Real-Life Example:
 * - E-commerce product catalog
 * - User management
 * - Blog posts with comments
 */

/*
const mongoose = require('mongoose');

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/myapp', {
    // Options (Mongoose 6+ mein default set hain)
})
.then(() => console.log('MongoDB Connected!'))
.catch(err => console.error('MongoDB Error:', err));

// ===== SCHEMA DEFINITION =====
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is required'],
        trim: true,
        minlength: [2, 'Name must be at least 2 characters']
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        lowercase: true,
        match: [/^\S+@\S+\.\S+$/, 'Please use a valid email']
    },
    password: {
        type: String,
        required: true,
        minlength: 6,
        select: false // Query mein password by default nahi aayega
    },
    role: {
        type: String,
        enum: ['user', 'admin', 'moderator'],
        default: 'user'
    },
    age: {
        type: Number,
        min: [0, 'Age cannot be negative'],
        max: [150, 'Invalid age']
    },
    avatar: String,
    isActive: {
        type: Boolean,
        default: true
    },
    posts: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Post'  // Reference to Post model
    }],
    address: {
        street: String,
        city: String,
        state: String,
        pincode: String
    }
}, {
    timestamps: true,  // createdAt, updatedAt automatically
    toJSON: { virtuals: true }
});

// ===== VIRTUAL PROPERTY =====
userSchema.virtual('fullInfo').get(function() {
    return `${this.name} (${this.email})`;
});

// ===== MIDDLEWARE (Hooks) =====
// Pre-save: Password hash before saving
userSchema.pre('save', async function(next) {
    if (!this.isModified('password')) return next();
    
    const bcrypt = require('bcrypt');
    this.password = await bcrypt.hash(this.password, 10);
    next();
});

// Post-save: After saving
userSchema.post('save', function(doc) {
    console.log(`User ${doc.name} saved to database`);
});

// ===== INSTANCE METHODS =====
userSchema.methods.comparePassword = async function(candidatePassword) {
    const bcrypt = require('bcrypt');
    return await bcrypt.compare(candidatePassword, this.password);
};

// ===== STATIC METHODS =====
userSchema.statics.findByEmail = function(email) {
    return this.findOne({ email });
};

// ===== INDEX =====
userSchema.index({ email: 1 });
userSchema.index({ name: 'text' }); // Text search

// Create Model
const User = mongoose.model('User', userSchema);

// ===== CRUD Operations =====
async function mongoOperations() {
    // CREATE
    const user = await User.create({
        name: 'Vikas',
        email: 'vikas@gmail.com',
        password: 'password123',
        age: 25
    });
    
    // READ
    const allUsers = await User.find({ isActive: true })
        .select('name email age')  // Specific fields
        .sort({ createdAt: -1 })   // Newest first
        .limit(10)                  // Pagination
        .skip(0);
    
    // Find one
    const singleUser = await User.findById('some-id');
    const byEmail = await User.findByEmail('vikas@gmail.com');
    
    // UPDATE
    const updated = await User.findByIdAndUpdate(
        'some-id',
        { name: 'Vikas Kumar' },
        { new: true, runValidators: true }
    );
    
    // DELETE
    await User.findByIdAndDelete('some-id');
    
    // ADVANCED QUERIES
    const results = await User.find({
        age: { $gte: 18, $lte: 30 },     // 18-30 age
        role: { $in: ['user', 'admin'] }, // role user ya admin
        name: { $regex: /vikas/i }        // Name mein vikas (case insensitive)
    });
    
    // Aggregation Pipeline
    const stats = await User.aggregate([
        { $match: { isActive: true } },
        { $group: {
            _id: '$role',
            count: { $sum: 1 },
            avgAge: { $avg: '$age' }
        }},
        { $sort: { count: -1 } }
    ]);
    
    // Populate (JOIN equivalent)
    const userWithPosts = await User.findById('some-id')
        .populate('posts', 'title content');
}
*/

// ============================================================
// Q17: REST API Design Best Practices
// ============================================================
/**
 * Answer:
 * REST (Representational State Transfer) API design ke rules:
 *
 * 1. Use nouns, not verbs:
 *    ✅ GET /api/users
 *    ❌ GET /api/getUsers
 *
 * 2. HTTP Methods correctly use karo:
 *    GET = Read (data fetch)
 *    POST = Create (naya resource)
 *    PUT = Update (poora resource replace)
 *    PATCH = Partial update
 *    DELETE = Delete
 *
 * 3. Proper Status Codes:
 *    200 = OK
 *    201 = Created
 *    204 = No Content (delete success)
 *    400 = Bad Request (client error)
 *    401 = Unauthorized
 *    403 = Forbidden
 *    404 = Not Found
 *    409 = Conflict
 *    422 = Unprocessable Entity
 *    429 = Too Many Requests
 *    500 = Internal Server Error
 *
 * 4. Versioning: /api/v1/users
 * 5. Pagination: ?page=1&limit=10
 * 6. Filtering: ?status=active&role=admin
 * 7. Sorting: ?sort=-createdAt (- for descending)
 * 8. Consistent response format
 */

// Standard API Response Format
class ApiResponse {
  static success(data, message = "Success", statusCode = 200) {
    return {
      success: true,
      statusCode,
      message,
      data,
      timestamp: new Date().toISOString(),
    };
  }

  static error(message, statusCode = 500, errors = null) {
    return {
      success: false,
      statusCode,
      message,
      errors,
      timestamp: new Date().toISOString(),
    };
  }

  static paginated(data, page, limit, total) {
    return {
      success: true,
      data,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit),
        hasNext: page * limit < total,
        hasPrev: page > 1,
      },
    };
  }
}

// ============================================================
// Q18: Caching strategies Node.js mein
// ============================================================
/**
 * Answer:
 * Caching = Frequently accessed data ko memory mein store karna
 * taaki bar bar database/API call na karna pade.
 *
 * Types:
 * 1. In-memory cache (Node.js process mein) - node-cache
 * 2. Redis (external cache server) - most popular
 * 3. HTTP caching (browser cache, CDN)
 * 4. Database query cache
 *
 * When to cache:
 * - Data rarely changes
 * - Expensive computation
 * - Frequently accessed data
 * - API responses
 *
 * Cache Strategies:
 * - Cache-Aside (Lazy loading)
 * - Write-Through
 * - Write-Behind
 * - TTL (Time-To-Live)
 */

// Simple In-Memory Cache
class SimpleCache {
  constructor(ttlSeconds = 300) {
    this.cache = new Map();
    this.ttl = ttlSeconds * 1000;
  }

  set(key, value) {
    this.cache.set(key, {
      value,
      expiry: Date.now() + this.ttl,
    });
  }

  get(key) {
    const item = this.cache.get(key);
    if (!item) return null;

    if (Date.now() > item.expiry) {
      this.cache.delete(key);
      return null;
    }

    return item.value;
  }

  delete(key) {
    this.cache.delete(key);
  }

  clear() {
    this.cache.clear();
  }

  size() {
    return this.cache.size;
  }
}

// Usage
const cache = new SimpleCache(60); // 60 seconds TTL

// Cache-aside pattern
async function getUserWithCache(userId) {
  // 1. Cache check karo
  const cached = cache.get(`user:${userId}`);
  if (cached) {
    console.log("Cache HIT!");
    return cached;
  }

  // 2. Cache miss - Database se fetch karo
  console.log("Cache MISS - fetching from DB");
  const user = { id: userId, name: "Vikas" }; // Simulate DB query

  // 3. Cache mein store karo
  cache.set(`user:${userId}`, user);

  return user;
}

/*
// Redis Cache Example
const Redis = require('ioredis');
const redis = new Redis(process.env.REDIS_URL);

// Middleware for caching
const cacheMiddleware = (ttl = 300) => async (req, res, next) => {
    const key = `cache:${req.originalUrl}`;
    
    try {
        const cached = await redis.get(key);
        if (cached) {
            return res.json(JSON.parse(cached));
        }
        
        // Override res.json to cache the response
        const originalJson = res.json.bind(res);
        res.json = (data) => {
            redis.setex(key, ttl, JSON.stringify(data));
            return originalJson(data);
        };
        
        next();
    } catch (err) {
        next(); // Cache error pe bhi request process honi chahiye
    }
};

// Usage
app.get('/api/products', cacheMiddleware(600), async (req, res) => {
    const products = await Product.find(); // Expensive query
    res.json(products);
});
*/

// ============================================================
// Q19: WebSocket kya hai? Real-time communication kaise karte hain?
// ============================================================
/**
 * Answer:
 * WebSocket ek full-duplex protocol hai jo client aur server ke beech
 * persistent connection maintain karta hai.
 *
 * HTTP vs WebSocket:
 * - HTTP: Client request kare tab hi server respond karega (one-way)
 * - WebSocket: Dono taraf se kisi bhi time data bhej sakte hain (two-way)
 *
 * Use Cases:
 * - Chat applications
 * - Live notifications
 * - Real-time dashboard
 * - Online gaming
 * - Stock price updates
 * - Collaborative editing (Google Docs)
 *
 * Libraries:
 * - Socket.IO (most popular - fallback support)
 * - ws (lightweight, native WebSocket)
 */

/*
// ===== Socket.IO Server =====
const http = require('http');
const { Server } = require('socket.io');
const express = require('express');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: { origin: '*' }
});

// Online users track karo
const onlineUsers = new Map();

io.on('connection', (socket) => {
    console.log(`User connected: ${socket.id}`);
    
    // User join event
    socket.on('join', (userData) => {
        onlineUsers.set(socket.id, userData);
        
        // Sab ko batao ki naya user aaya
        io.emit('userJoined', {
            user: userData,
            onlineCount: onlineUsers.size
        });
        
        // Room join
        socket.join(userData.room || 'general');
    });
    
    // Chat message
    socket.on('message', (data) => {
        const user = onlineUsers.get(socket.id);
        
        // Room mein message broadcast karo
        io.to(data.room || 'general').emit('message', {
            user: user?.name || 'Anonymous',
            text: data.text,
            timestamp: new Date()
        });
    });
    
    // Typing indicator
    socket.on('typing', (data) => {
        socket.to(data.room).emit('userTyping', {
            user: onlineUsers.get(socket.id)?.name
        });
    });
    
    // Private message
    socket.on('privateMessage', ({ to, message }) => {
        io.to(to).emit('privateMessage', {
            from: socket.id,
            message
        });
    });
    
    // Disconnect
    socket.on('disconnect', () => {
        const user = onlineUsers.get(socket.id);
        onlineUsers.delete(socket.id);
        
        io.emit('userLeft', {
            user,
            onlineCount: onlineUsers.size
        });
        
        console.log(`User disconnected: ${socket.id}`);
    });
});

server.listen(3000, () => {
    console.log('WebSocket server running on port 3000');
});
*/

// ===== Client Side (Browser) =====
/*
<script src="/socket.io/socket.io.js"></script>
<script>
const socket = io('http://localhost:3000');

// Connect
socket.on('connect', () => {
    socket.emit('join', { name: 'Vikas', room: 'general' });
});

// Send message
function sendMessage(text) {
    socket.emit('message', { text, room: 'general' });
}

// Receive message
socket.on('message', (data) => {
    console.log(`${data.user}: ${data.text}`);
});

// User joined notification
socket.on('userJoined', (data) => {
    console.log(`${data.user.name} joined! Online: ${data.onlineCount}`);
});
</script>
*/

// ============================================================
// Q20: Child Processes kya hain Node.js mein?
// ============================================================
/**
 * Answer:
 * Node.js single-threaded hai, but child_process module se
 * separate processes spawn kar sakte hain for CPU-intensive tasks.
 *
 * Methods:
 * 1. exec() - Command run karo, output buffer mein (small output)
 * 2. spawn() - Command run karo, output stream mein (large output)
 * 3. fork() - New Node.js process (IPC communication)
 * 4. execFile() - Directly file execute (no shell)
 *
 * When to use:
 * - CPU-intensive tasks (image processing, compression)
 * - System commands run karna
 * - Parallel Node.js processes (worker pattern)
 */

const { exec, spawn, fork } = require("child_process");

// exec - Small commands
exec("node --version", (error, stdout, stderr) => {
  if (error) {
    console.error(`Error: ${error.message}`);
    return;
  }
  console.log(`Node version: ${stdout.trim()}`);
});

// spawn - Large output / streaming
const ls = spawn("node", ["--help"]);

ls.stdout.on("data", (data) => {
  // console.log(`stdout: ${data}`);
});

ls.stderr.on("data", (data) => {
  console.error(`stderr: ${data}`);
});

ls.on("close", (code) => {
  console.log(`Process exited with code ${code}`);
});

// fork - Node.js child process with IPC
// parent.js
/*
const child = fork('./worker.js');

// Send message to child
child.send({ task: 'calculate', data: [1, 2, 3, 4, 5] });

// Receive message from child
child.on('message', (result) => {
    console.log('Result from child:', result);
});

child.on('exit', (code) => {
    console.log(`Child process exited with code ${code}`);
});
*/

// worker.js
/*
process.on('message', (msg) => {
    if (msg.task === 'calculate') {
        // Heavy computation
        const result = msg.data.reduce((sum, n) => sum + n, 0);
        process.send({ result });
    }
});
*/

// ==========================================
// 🔴 ADVANCED LEVEL QUESTIONS
// ==========================================

// ============================================================
// Q21: Worker Threads kya hain? Child Process se kaise different?
// ============================================================
/**
 * Answer:
 * Worker Threads multiple threads mein JavaScript execute karte hain.
 * Ye CPU-intensive tasks ke liye hai WITHOUT separate process banaye.
 *
 * Worker Threads vs Child Process:
 * | Feature          | Worker Threads      | Child Process        |
 * |------------------|---------------------|----------------------|
 * | Memory           | Shared (SharedArrayBuffer) | Separate      |
 * | Communication    | Fast (shared memory) | Slower (IPC/serialization) |
 * | Overhead         | Low                 | High                 |
 * | Use Case         | CPU-bound tasks     | System commands, isolation |
 * | Module           | worker_threads      | child_process        |
 *
 * Real-Life Example:
 * - Image/Video processing
 * - Heavy calculations (data analysis)
 * - Encryption/Compression
 * - PDF generation
 */

const {
  Worker,
  isMainThread,
  parentPort,
  workerData,
} = require("worker_threads");

if (isMainThread) {
  // Main Thread
  console.log("Main thread running");

  function runWorker(data) {
    return new Promise((resolve, reject) => {
      const worker = new Worker(__filename, {
        workerData: data,
      });

      worker.on("message", resolve);
      worker.on("error", reject);
      worker.on("exit", (code) => {
        if (code !== 0) {
          reject(new Error(`Worker stopped with exit code ${code}`));
        }
      });
    });
  }

  // Multiple workers for parallel processing
  async function parallelProcess() {
    const tasks = [
      { start: 1, end: 25000000 },
      { start: 25000001, end: 50000000 },
      { start: 50000001, end: 75000000 },
      { start: 75000001, end: 100000000 },
    ];

    console.time("Parallel");
    const results = await Promise.all(tasks.map((task) => runWorker(task)));
    const total = results.reduce((sum, r) => sum + r, 0);
    console.timeEnd("Parallel");
    console.log("Total:", total);
  }

  // parallelProcess();
} else {
  // Worker Thread
  const { start, end } = workerData;
  let sum = 0;
  for (let i = start; i <= end; i++) {
    sum += i;
  }
  parentPort.postMessage(sum);
}

// Worker Pool Pattern
class WorkerPool {
  constructor(workerFile, numWorkers) {
    this.workerFile = workerFile;
    this.numWorkers = numWorkers;
    this.workers = [];
    this.queue = [];
    this.activeWorkers = 0;
  }

  runTask(data) {
    return new Promise((resolve, reject) => {
      const task = { data, resolve, reject };

      if (this.activeWorkers < this.numWorkers) {
        this._runWorker(task);
      } else {
        this.queue.push(task);
      }
    });
  }

  _runWorker(task) {
    this.activeWorkers++;
    const worker = new Worker(this.workerFile, {
      workerData: task.data,
    });

    worker.on("message", (result) => {
      task.resolve(result);
      this.activeWorkers--;
      if (this.queue.length > 0) {
        this._runWorker(this.queue.shift());
      }
    });

    worker.on("error", (err) => {
      task.reject(err);
      this.activeWorkers--;
    });
  }
}

// ============================================================
// Q22: Cluster Module kya hai? Scaling kaise karte hain?
// ============================================================
/**
 * Answer:
 * Cluster module se ek hi Node.js application ko multiple CPU cores
 * pe run kar sakte hain. Master process child processes (workers)
 * create karta hai.
 *
 * Kaise kaam karta hai:
 * - Master process workers ko fork karta hai
 * - Har worker apna event loop, memory rakhta hai
 * - Load balancing automatically hoti hai (round-robin)
 *
 * Real-Life Example:
 * - Production server pe all CPU cores utilize karna
 * - High traffic handle karna
 * - Zero-downtime deployment
 */

const cluster = require("cluster");
const numCPUs = require("os").cpus().length;

if (cluster.isMaster) {
  console.log(`Master process ${process.pid} is running`);
  console.log(`Forking ${numCPUs} workers...`);

  // CPU cores jitne workers banao
  for (let i = 0; i < numCPUs; i++) {
    cluster.fork();
  }

  // Worker crash hone pe naya start karo
  cluster.on("exit", (worker, code, signal) => {
    console.log(`Worker ${worker.process.pid} died. Restarting...`);
    cluster.fork();
  });

  // Worker ready message
  cluster.on("online", (worker) => {
    console.log(`Worker ${worker.process.pid} is online`);
  });
} else {
  // Workers - HTTP server chalao
  // const server = http.createServer((req, res) => {
  //     res.writeHead(200);
  //     res.end(`Hello from Worker ${process.pid}\n`);
  // });
  // server.listen(3000);
  console.log(`Worker ${process.pid} started`);
}

/**
 * Production mein PM2 use karo (better than manual clustering):
 *
 * pm2 start app.js -i max  → All CPU cores use
 * pm2 start app.js -i 4   → 4 instances
 * pm2 reload app          → Zero-downtime restart
 * pm2 monit               → Monitoring
 * pm2 logs                → Logs dekho
 */

// ============================================================
// Q23: Memory Leaks kaise detect aur fix karte hain?
// ============================================================
/**
 * Answer:
 * Memory leak = Memory allocate hoti hai but free nahi hoti,
 * time ke saath memory usage badhti jaati hai.
 *
 * Common Causes:
 * 1. Global variables mein data accumulate hona
 * 2. Event listeners remove na karna
 * 3. Closures mein unnecessary references
 * 4. Timers (setInterval) clear na karna
 * 5. Large objects cache mein bina expiry ke
 * 6. Circular references
 *
 * Detection Tools:
 * - process.memoryUsage()
 * - --inspect flag + Chrome DevTools
 * - heapdump module
 * - clinic.js
 *
 * Real-Life Example:
 * - Chat server pe users disconnect kare but data na clean ho
 * - API server pe request data accumulate ho
 */

// Memory monitoring
function checkMemory() {
  const usage = process.memoryUsage();
  console.log({
    rss: `${(usage.rss / 1024 / 1024).toFixed(2)} MB`, // Total memory
    heapTotal: `${(usage.heapTotal / 1024 / 1024).toFixed(2)} MB`,
    heapUsed: `${(usage.heapUsed / 1024 / 1024).toFixed(2)} MB`,
    external: `${(usage.external / 1024 / 1024).toFixed(2)} MB`,
  });
}

checkMemory();

// ❌ MEMORY LEAK EXAMPLES

// 1. Global array growing forever
// const leakyArray = [];
// setInterval(() => {
//     leakyArray.push(new Array(1000).fill('x'));
// }, 100);

// 2. Event listeners not removed
// const emitter = new EventEmitter();
// function addListeners() {
//     // Har call pe naya listener add hota hai!
//     emitter.on('data', (data) => console.log(data));
// }
// setInterval(addListeners, 100); // LEAK!

// ✅ FIXES

// Fix 1: Bounded data structure
class BoundedArray {
  constructor(maxSize = 1000) {
    this.data = [];
    this.maxSize = maxSize;
  }

  push(item) {
    if (this.data.length >= this.maxSize) {
      this.data.shift(); // Purana data hatao
    }
    this.data.push(item);
  }
}

// Fix 2: Proper cleanup
class SafeEventHandler {
  constructor() {
    this.handlers = new Map();
  }

  subscribe(emitter, event, handler) {
    emitter.on(event, handler);
    this.handlers.set(handler, { emitter, event });
  }

  cleanup() {
    for (const [handler, { emitter, event }] of this.handlers) {
      emitter.removeListener(event, handler);
    }
    this.handlers.clear();
  }
}

// Fix 3: WeakRef and FinalizationRegistry
const registry = new FinalizationRegistry((value) => {
  console.log(`Object ${value} was garbage collected`);
});

function createTrackedObject(name) {
  const obj = { name, data: new Array(10000) };
  registry.register(obj, name);
  return obj;
}

// ============================================================
// Q24: Security Best Practices Node.js mein
// ============================================================
/**
 * Answer:
 * Node.js applications ko secure karne ke important practices:
 *
 * 1. Input Validation & Sanitization
 * 2. SQL/NoSQL Injection prevention
 * 3. XSS (Cross-Site Scripting) prevention
 * 4. CSRF protection
 * 5. Rate limiting
 * 6. Helmet.js (HTTP headers security)
 * 7. CORS properly configure
 * 8. Dependencies audit
 * 9. Environment variables for secrets
 * 10. HTTPS enforce
 */

/*
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const mongoSanitize = require('express-mongo-sanitize');
const xss = require('xss-clean');
const hpp = require('hpp');

const app = express();

// 1. Helmet - Secure HTTP headers
app.use(helmet());

// 2. CORS - Specific origins only
app.use(cors({
    origin: ['https://myapp.com', 'https://admin.myapp.com'],
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true
}));

// 3. Rate Limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // 100 requests per window
    message: 'Too many requests, please try again later'
});
app.use('/api', limiter);

// Stricter limit for auth routes
const authLimiter = rateLimit({
    windowMs: 60 * 60 * 1000, // 1 hour
    max: 5, // 5 login attempts
    message: 'Too many login attempts'
});
app.use('/api/auth/login', authLimiter);

// 4. Body size limit
app.use(express.json({ limit: '10kb' })); // Large body reject

// 5. NoSQL Injection prevention
app.use(mongoSanitize()); // Removes $ and . from req.body

// 6. XSS Prevention
app.use(xss()); // Sanitizes HTML in input

// 7. HTTP Parameter Pollution
app.use(hpp());
*/

// Input Validation with Joi
/*
const Joi = require('joi');

const userSchema = Joi.object({
    name: Joi.string().min(2).max(50).required(),
    email: Joi.string().email().required(),
    password: Joi.string()
        .min(8)
        .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/)
        .required()
        .messages({
            'string.pattern.base': 'Password must have uppercase, lowercase, number and special char'
        }),
    age: Joi.number().integer().min(0).max(150)
});

const validate = (schema) => (req, res, next) => {
    const { error } = schema.validate(req.body, { abortEarly: false });
    if (error) {
        const errors = error.details.map(d => d.message);
        return res.status(400).json({ errors });
    }
    next();
};

app.post('/api/users', validate(userSchema), (req, res) => {
    // Validated data
});
*/

// ============================================================
// Q25: Microservices Architecture Node.js mein
// ============================================================
/**
 * Answer:
 * Microservices = Application ko chhote, independent services mein
 * todhna. Har service apna kaam karti hai.
 *
 * Monolith vs Microservices:
 * | Feature     | Monolith          | Microservices           |
 * |-------------|-------------------|-------------------------|
 * | Deployment  | Poori app deploy  | Individual service      |
 * | Scaling     | Poori app scale   | Specific service scale  |
 * | Tech Stack  | Same for all      | Different for each      |
 * | Team        | One large team    | Small, focused teams    |
 * | Failure     | Whole app down    | One service down        |
 *
 * Communication:
 * 1. HTTP/REST (synchronous)
 * 2. Message Queue (async) - RabbitMQ, Kafka
 * 3. gRPC (fast, binary protocol)
 * 4. Event-driven (EventBus)
 *
 * Real-Life Example:
 * - E-commerce: User Service, Product Service, Order Service, Payment Service
 * - Netflix: Each feature is a microservice
 */

// Simple Microservice Example

// ===== User Service (Port 3001) =====
/*
const express = require('express');
const app = express();
app.use(express.json());

const users = [];

app.post('/users', (req, res) => {
    const user = { id: Date.now(), ...req.body };
    users.push(user);
    res.status(201).json(user);
});

app.get('/users/:id', (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id));
    if (!user) return res.status(404).json({ error: 'Not found' });
    res.json(user);
});

app.listen(3001, () => console.log('User Service on 3001'));
*/

// ===== Order Service (Port 3002) =====
/*
const express = require('express');
const axios = require('axios');
const app = express();
app.use(express.json());

const orders = [];

app.post('/orders', async (req, res) => {
    try {
        // Call User Service to verify user
        const userRes = await axios.get(
            `http://localhost:3001/users/${req.body.userId}`
        );
        
        const order = {
            id: Date.now(),
            userId: req.body.userId,
            items: req.body.items,
            total: req.body.total,
            user: userRes.data
        };
        
        orders.push(order);
        
        // Emit event for Payment Service
        // eventBus.emit('orderCreated', order);
        
        res.status(201).json(order);
    } catch (err) {
        if (err.response?.status === 404) {
            return res.status(400).json({ error: 'User not found' });
        }
        res.status(500).json({ error: 'Service unavailable' });
    }
});

app.listen(3002, () => console.log('Order Service on 3002'));
*/

// API Gateway Pattern
/*
const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const app = express();

// Route to appropriate microservice
app.use('/api/users', createProxyMiddleware({
    target: 'http://localhost:3001',
    pathRewrite: { '^/api/users': '/users' }
}));

app.use('/api/orders', createProxyMiddleware({
    target: 'http://localhost:3002',
    pathRewrite: { '^/api/orders': '/orders' }
}));

app.use('/api/payments', createProxyMiddleware({
    target: 'http://localhost:3003',
    pathRewrite: { '^/api/payments': '/payments' }
}));

app.listen(3000, () => console.log('API Gateway on 3000'));
*/

// ============================================================
// Q26: Message Queues (RabbitMQ/Redis Pub-Sub)
// ============================================================
/**
 * Answer:
 * Message Queue = Services ke beech asynchronous communication.
 * Ek service message "publish" karti hai, doosri "consume" karti hai.
 *
 * Advantages:
 * - Decoupling (services independent)
 * - Reliability (message persist hote hain)
 * - Scalability (multiple consumers)
 * - Load leveling (spike handle)
 *
 * Popular Options:
 * - RabbitMQ (traditional message broker)
 * - Redis Pub/Sub (fast, simple)
 * - Apache Kafka (high throughput, event streaming)
 * - AWS SQS (managed queue)
 *
 * Real-Life Example:
 * - Order place hone pe email service ko notify karo
 * - Image upload hone pe resize service ko bhejo
 * - Payment complete hone pe invoice generate karo
 */

/*
// ===== RabbitMQ Example =====
const amqp = require('amqplib');

// Publisher (Order Service)
async function publishOrder(order) {
    const connection = await amqp.connect('amqp://localhost');
    const channel = await connection.createChannel();
    
    const queue = 'order_queue';
    await channel.assertQueue(queue, { durable: true });
    
    channel.sendToQueue(
        queue,
        Buffer.from(JSON.stringify(order)),
        { persistent: true }  // Message survive server restart
    );
    
    console.log(`Order published: ${order.id}`);
    
    setTimeout(() => connection.close(), 500);
}

// Consumer (Email Service)
async function consumeOrders() {
    const connection = await amqp.connect('amqp://localhost');
    const channel = await connection.createChannel();
    
    const queue = 'order_queue';
    await channel.assertQueue(queue, { durable: true });
    
    // Ek time pe 1 message process karo
    channel.prefetch(1);
    
    channel.consume(queue, async (msg) => {
        const order = JSON.parse(msg.content.toString());
        
        console.log(`Processing order: ${order.id}`);
        
        // Send email
        await sendOrderConfirmationEmail(order);
        
        // Acknowledge - message queue se remove hoga
        channel.ack(msg);
    });
}
*/

/*
// ===== Redis Pub/Sub Example =====
const Redis = require('ioredis');
const publisher = new Redis();
const subscriber = new Redis();

// Publisher
async function publishEvent(channel, data) {
    await publisher.publish(channel, JSON.stringify(data));
}

// Subscriber
subscriber.subscribe('order:created', 'payment:completed');

subscriber.on('message', (channel, message) => {
    const data = JSON.parse(message);
    
    switch (channel) {
        case 'order:created':
            console.log('New order:', data);
            // Send notification
            break;
        case 'payment:completed':
            console.log('Payment done:', data);
            // Update order status
            break;
    }
});

// Publish events
publishEvent('order:created', { orderId: 123, amount: 5000 });
*/

// ============================================================
// Q27: GraphQL vs REST - Node.js mein GraphQL kaise implement karte hain?
// ============================================================
/**
 * Answer:
 * GraphQL = Query language for APIs (Facebook ne banaya).
 * Client exactly woh data maang sakta hai jo chahiye.
 *
 * REST vs GraphQL:
 * | Feature          | REST              | GraphQL               |
 * |------------------|-------------------|-----------------------|
 * | Endpoints        | Multiple          | Single (/graphql)     |
 * | Over-fetching    | Common            | No (exact data)       |
 * | Under-fetching   | Common            | No (nested queries)   |
 * | Versioning       | /api/v1, /api/v2  | Not needed            |
 * | Caching          | HTTP cache easy   | Complex               |
 * | Learning Curve   | Low               | Higher                |
 *
 * When to use GraphQL:
 * - Multiple clients (mobile, web) need different data
 * - Complex, nested data relationships
 * - Rapid frontend development
 */

/*
const { ApolloServer, gql } = require('apollo-server-express');
const express = require('express');

// Schema Definition
const typeDefs = gql`
    type User {
        id: ID!
        name: String!
        email: String!
        posts: [Post!]!
    }
    
    type Post {
        id: ID!
        title: String!
        content: String!
        author: User!
        comments: [Comment!]!
    }
    
    type Comment {
        id: ID!
        text: String!
        author: User!
    }
    
    type Query {
        users: [User!]!
        user(id: ID!): User
        posts: [Post!]!
        post(id: ID!): Post
    }
    
    type Mutation {
        createUser(name: String!, email: String!): User!
        createPost(title: String!, content: String!, authorId: ID!): Post!
    }
`;

// Resolvers
const resolvers = {
    Query: {
        users: () => users,
        user: (_, { id }) => users.find(u => u.id === id),
        posts: () => posts,
        post: (_, { id }) => posts.find(p => p.id === id),
    },
    Mutation: {
        createUser: (_, { name, email }) => {
            const user = { id: String(Date.now()), name, email };
            users.push(user);
            return user;
        },
        createPost: (_, { title, content, authorId }) => {
            const post = { id: String(Date.now()), title, content, authorId };
            posts.push(post);
            return post;
        },
    },
    User: {
        posts: (user) => posts.filter(p => p.authorId === user.id),
    },
    Post: {
        author: (post) => users.find(u => u.id === post.authorId),
    },
};

async function startServer() {
    const app = express();
    const server = new ApolloServer({ typeDefs, resolvers });
    await server.start();
    server.applyMiddleware({ app });
    
    app.listen(4000, () => {
        console.log(`GraphQL: http://localhost:4000${server.graphqlPath}`);
    });
}

// Client Query Example:
// query {
//     user(id: "1") {
//         name
//         email
//         posts {
//             title
//             comments {
//                 text
//             }
//         }
//     }
// }
*/

// ============================================================
// Q28: Testing in Node.js (Jest, Mocha, Supertest)
// ============================================================
/**
 * Answer:
 * Testing Types:
 * 1. Unit Testing - Individual functions test
 * 2. Integration Testing - Multiple modules together
 * 3. E2E Testing - Full flow (API endpoints)
 *
 * Popular Libraries:
 * - Jest (all-in-one, most popular)
 * - Mocha + Chai (flexible, configurable)
 * - Supertest (HTTP endpoint testing)
 *
 * Best Practices:
 * - AAA Pattern: Arrange, Act, Assert
 * - Test isolation (no dependencies between tests)
 * - Mock external services
 * - Test edge cases
 */

/*
// ===== Jest Examples =====

// utils.js
function add(a, b) { return a + b; }
function divide(a, b) {
    if (b === 0) throw new Error('Cannot divide by zero');
    return a / b;
}
function fetchUser(id) {
    return fetch(`/api/users/${id}`).then(r => r.json());
}
module.exports = { add, divide, fetchUser };

// utils.test.js
const { add, divide, fetchUser } = require('./utils');

describe('Math Utils', () => {
    // Basic test
    test('add should return sum of two numbers', () => {
        expect(add(2, 3)).toBe(5);
        expect(add(-1, 1)).toBe(0);
        expect(add(0, 0)).toBe(0);
    });
    
    // Error testing
    test('divide should throw on zero', () => {
        expect(() => divide(10, 0)).toThrow('Cannot divide by zero');
    });
    
    // Async testing
    test('fetchUser should return user data', async () => {
        // Mock fetch
        global.fetch = jest.fn(() =>
            Promise.resolve({
                json: () => Promise.resolve({ id: 1, name: 'Vikas' })
            })
        );
        
        const user = await fetchUser(1);
        expect(user.name).toBe('Vikas');
        expect(fetch).toHaveBeenCalledWith('/api/users/1');
    });
});

// ===== API Testing with Supertest =====
const request = require('supertest');
const app = require('./app'); // Express app

describe('User API', () => {
    describe('GET /api/users', () => {
        it('should return all users', async () => {
            const res = await request(app)
                .get('/api/users')
                .expect(200);
            
            expect(res.body.success).toBe(true);
            expect(Array.isArray(res.body.data)).toBe(true);
        });
    });
    
    describe('POST /api/users', () => {
        it('should create a new user', async () => {
            const userData = { name: 'Test User', email: 'test@test.com' };
            
            const res = await request(app)
                .post('/api/users')
                .send(userData)
                .expect(201);
            
            expect(res.body.data.name).toBe('Test User');
            expect(res.body.data).toHaveProperty('id');
        });
        
        it('should return 400 for invalid data', async () => {
            const res = await request(app)
                .post('/api/users')
                .send({ name: '' })
                .expect(400);
            
            expect(res.body.success).toBe(false);
        });
    });
    
    describe('GET /api/users/:id', () => {
        it('should return 404 for non-existing user', async () => {
            await request(app)
                .get('/api/users/99999')
                .expect(404);
        });
    });
});

// ===== Mocking Example =====
// userService.test.js
jest.mock('./database'); // database module ko mock karo
const db = require('./database');
const { createUser } = require('./userService');

describe('User Service', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });
    
    test('createUser should save and return user', async () => {
        db.save.mockResolvedValue({ id: 1, name: 'Vikas' });
        
        const user = await createUser({ name: 'Vikas' });
        
        expect(user.name).toBe('Vikas');
        expect(db.save).toHaveBeenCalledTimes(1);
    });
});
*/

// ============================================================
// Q29: Design Patterns in Node.js
// ============================================================
/**
 * Answer:
 * Common design patterns jo Node.js mein use hote hain:
 */

// 1. SINGLETON PATTERN - Ek hi instance (DB connection)
class Database {
  constructor() {
    if (Database.instance) {
      return Database.instance;
    }
    this.connection = null;
    Database.instance = this;
  }

  connect(url) {
    if (!this.connection) {
      this.connection = { url, connected: true };
      console.log(`Connected to ${url}`);
    }
    return this.connection;
  }

  static getInstance() {
    if (!Database.instance) {
      Database.instance = new Database();
    }
    return Database.instance;
  }
}

const db1 = new Database();
const db2 = new Database();
console.log(db1 === db2); // true - same instance

// 2. FACTORY PATTERN
class NotificationFactory {
  static create(type, config) {
    switch (type) {
      case "email":
        return new EmailNotification(config);
      case "sms":
        return new SMSNotification(config);
      case "push":
        return new PushNotification(config);
      default:
        throw new Error(`Unknown notification type: ${type}`);
    }
  }
}

class EmailNotification {
  constructor(config) {
    this.config = config;
  }
  send(message) {
    console.log(`Email to ${this.config.to}: ${message}`);
  }
}

class SMSNotification {
  constructor(config) {
    this.config = config;
  }
  send(message) {
    console.log(`SMS to ${this.config.phone}: ${message}`);
  }
}

class PushNotification {
  constructor(config) {
    this.config = config;
  }
  send(message) {
    console.log(`Push to ${this.config.deviceId}: ${message}`);
  }
}

// Usage
const notification = NotificationFactory.create("email", {
  to: "vikas@gmail.com",
});
notification.send("Hello!");

// 3. OBSERVER PATTERN (EventEmitter based)
class OrderEventBus extends EventEmitter {
  static instance = null;

  static getInstance() {
    if (!OrderEventBus.instance) {
      OrderEventBus.instance = new OrderEventBus();
    }
    return OrderEventBus.instance;
  }
}

const eventBus = OrderEventBus.getInstance();

// Services subscribe to events
eventBus.on("order:created", (order) => {
  console.log(`[Email Service] Send confirmation for order ${order.id}`);
});

eventBus.on("order:created", (order) => {
  console.log(`[Inventory] Update stock for order ${order.id}`);
});

eventBus.on("order:created", (order) => {
  console.log(`[Analytics] Track order ${order.id}`);
});

// Emit event
eventBus.emit("order:created", { id: "ORD-001", total: 5000 });

// 4. REPOSITORY PATTERN (Data access abstraction)
class UserRepository {
  constructor(model) {
    this.model = model;
  }

  async findAll(filter = {}) {
    return this.model.find(filter);
  }

  async findById(id) {
    return this.model.findById(id);
  }

  async create(data) {
    return this.model.create(data);
  }

  async update(id, data) {
    return this.model.findByIdAndUpdate(id, data, { new: true });
  }

  async delete(id) {
    return this.model.findByIdAndDelete(id);
  }
}

// 5. MIDDLEWARE/CHAIN OF RESPONSIBILITY PATTERN
class Pipeline {
  constructor() {
    this.middlewares = [];
  }

  use(fn) {
    this.middlewares.push(fn);
    return this; // Chaining ke liye
  }

  async execute(context) {
    let index = 0;

    const next = async () => {
      if (index < this.middlewares.length) {
        const middleware = this.middlewares[index++];
        await middleware(context, next);
      }
    };

    await next();
    return context;
  }
}

// Usage
const pipeline = new Pipeline();

pipeline
  .use(async (ctx, next) => {
    ctx.startTime = Date.now();
    console.log("Step 1: Logging started");
    await next();
    console.log(`Total time: ${Date.now() - ctx.startTime}ms`);
  })
  .use(async (ctx, next) => {
    console.log("Step 2: Authentication");
    ctx.user = { id: 1, name: "Vikas" };
    await next();
  })
  .use(async (ctx, next) => {
    console.log("Step 3: Processing");
    ctx.result = "Success!";
    await next();
  });

// pipeline.execute({}).then(ctx => console.log('Result:', ctx.result));

// ============================================================
// Q30: Performance Optimization Node.js mein
// ============================================================
/**
 * Answer:
 * Node.js application ko fast banane ke techniques:
 *
 * 1. Caching (Redis, in-memory)
 * 2. Database optimization (indexing, query optimization)
 * 3. Compression (gzip response)
 * 4. Clustering (multiple cores use)
 * 5. Load balancing (Nginx, PM2)
 * 6. Connection pooling (DB connections reuse)
 * 7. Streaming (large data chunk by chunk)
 * 8. Avoid blocking operations (sync functions)
 * 9. Memory management (proper cleanup)
 * 10. CDN for static assets
 */

// Performance measurement
const { performance, PerformanceObserver } = require("perf_hooks");

// Measure function execution time
function measureTime(fn, label) {
  const start = performance.now();
  fn();
  const end = performance.now();
  console.log(`${label}: ${(end - start).toFixed(2)}ms`);
}

// Response compression example
/*
const compression = require('compression');
app.use(compression()); // Gzip responses
*/

// Connection pooling (PostgreSQL example)
/*
const { Pool } = require('pg');
const pool = new Pool({
    host: 'localhost',
    port: 5432,
    database: 'myapp',
    user: 'admin',
    password: 'secret',
    max: 20,        // Maximum connections in pool
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 2000,
});

// Query with pool (connection reuse)
async function getUsers() {
    const client = await pool.connect();
    try {
        const result = await client.query('SELECT * FROM users LIMIT 100');
        return result.rows;
    } finally {
        client.release(); // Connection back to pool
    }
}
*/

// Debounce for frequent operations
function debounce(fn, delay) {
  let timeoutId;
  return function (...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn.apply(this, args), delay);
  };
}

// ============================================================
// Q31: Docker ke saath Node.js Application Deploy karna
// ============================================================
/**
 * Answer:
 * Docker = Application ko container mein package karna
 * (same environment everywhere - "Works on my machine" solved!)
 *
 * Dockerfile Best Practices for Node.js:
 * 1. Use specific Node.js version (not :latest)
 * 2. Multi-stage builds (smaller image)
 * 3. .dockerignore file use karo
 * 4. Non-root user use karo
 * 5. COPY package*.json pehle (layer caching)
 */

/*
// ===== Dockerfile =====

# Stage 1: Build
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .

# Stage 2: Production
FROM node:20-alpine
WORKDIR /app

# Security: Non-root user
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nodeuser -u 1001
USER nodeuser

COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app .

EXPOSE 3000
ENV NODE_ENV=production

HEALTHCHECK --interval=30s --timeout=3s \
    CMD wget --no-verbose --tries=1 --spider http://localhost:3000/health || exit 1

CMD ["node", "index.js"]


// ===== .dockerignore =====
node_modules
npm-debug.log
.env
.git
.gitignore
README.md
docker-compose.yml


// ===== docker-compose.yml =====
version: '3.8'
services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - DB_HOST=mongo
      - REDIS_URL=redis://redis:6379
    depends_on:
      - mongo
      - redis
    restart: unless-stopped
    
  mongo:
    image: mongo:7
    ports:
      - "27017:27017"
    volumes:
      - mongo_data:/data/db
    
  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"

volumes:
  mongo_data:


// Commands:
// docker build -t myapp .
// docker run -p 3000:3000 myapp
// docker-compose up -d
// docker-compose logs -f app
*/

// ============================================================
// Q32: Logging & Monitoring in Production
// ============================================================
/**
 * Answer:
 * Production mein console.log NAHI use karna! Proper logging lagao.
 *
 * Logging Libraries:
 * - Winston (most popular, flexible)
 * - Pino (fastest, JSON logs)
 * - Morgan (HTTP request logging)
 *
 * Monitoring Tools:
 * - PM2 (process manager + monitoring)
 * - Prometheus + Grafana
 * - Datadog, New Relic
 * - ELK Stack (Elasticsearch, Logstash, Kibana)
 *
 * Log Levels:
 * error > warn > info > http > verbose > debug > silly
 */

/*
const winston = require('winston');

// Logger configuration
const logger = winston.createLogger({
    level: process.env.LOG_LEVEL || 'info',
    format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.errors({ stack: true }),
        winston.format.json()
    ),
    defaultMeta: { service: 'user-service' },
    transports: [
        // Console (development)
        new winston.transports.Console({
            format: winston.format.combine(
                winston.format.colorize(),
                winston.format.simple()
            )
        }),
        // File (production)
        new winston.transports.File({ 
            filename: 'logs/error.log', 
            level: 'error' 
        }),
        new winston.transports.File({ 
            filename: 'logs/combined.log' 
        }),
    ],
});

// Usage
logger.info('Server started', { port: 3000 });
logger.error('Database connection failed', { error: 'Connection timeout' });
logger.warn('High memory usage', { usage: '85%' });

// Request logging middleware
const requestLogger = (req, res, next) => {
    const start = Date.now();
    
    res.on('finish', () => {
        logger.info('HTTP Request', {
            method: req.method,
            url: req.url,
            status: res.statusCode,
            duration: `${Date.now() - start}ms`,
            ip: req.ip,
            userAgent: req.get('user-agent')
        });
    });
    
    next();
};
*/

// Health Check Endpoint (monitoring ke liye)
/*
app.get('/health', (req, res) => {
    const healthcheck = {
        status: 'OK',
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        memory: process.memoryUsage(),
        checks: {
            database: 'connected',
            redis: 'connected'
        }
    };
    
    res.json(healthcheck);
});
*/

// ============================================================
// Q33: Node.js mein Scheduling & Cron Jobs
// ============================================================
/**
 * Answer:
 * Scheduled tasks = Specific time pe automatically run hone wale tasks.
 *
 * Libraries:
 * - node-cron (cron syntax)
 * - node-schedule (flexible)
 * - Agenda (MongoDB backed, robust)
 * - Bull (Redis-based job queue)
 *
 * Cron Syntax: * * * * *
 * (minute hour day month weekday)
 *
 * Real-Life Example:
 * - Daily report email bhejni hai
 * - Database backup har raat
 * - Expired tokens clean karna
 * - Cache refresh
 */

/*
const cron = require('node-cron');

// Har minute run karo
cron.schedule('* * * * *', () => {
    console.log('Running every minute');
});

// Har din subah 9 baje
cron.schedule('0 9 * * *', () => {
    console.log('Daily 9 AM - Send daily report');
    sendDailyReport();
});

// Har Monday subah 10 baje
cron.schedule('0 10 * * 1', () => {
    console.log('Monday 10 AM - Weekly cleanup');
    weeklyCleanup();
});

// Har 5 minute
cron.schedule('*/5 * * * *', () => {
    console.log('Every 5 minutes - Health check');
});
*/

// Bull Queue (Redis-based job processing)
/*
const Queue = require('bull');

// Create queue
const emailQueue = new Queue('email', {
    redis: { host: 'localhost', port: 6379 }
});

// Add job to queue
async function sendWelcomeEmail(user) {
    await emailQueue.add('welcome', {
        to: user.email,
        name: user.name,
        template: 'welcome'
    }, {
        attempts: 3,           // Retry 3 times if fails
        backoff: 5000,         // 5 seconds between retries
        delay: 5000,           // Delay before processing
        removeOnComplete: true
    });
}

// Process jobs
emailQueue.process('welcome', async (job) => {
    const { to, name, template } = job.data;
    console.log(`Sending ${template} email to ${to}`);
    // await emailService.send(to, name, template);
    return { sent: true };
});

// Event listeners
emailQueue.on('completed', (job, result) => {
    console.log(`Job ${job.id} completed:`, result);
});

emailQueue.on('failed', (job, err) => {
    console.error(`Job ${job.id} failed:`, err.message);
});
*/

// ============================================================
// Q34: TypeScript with Node.js
// ============================================================
/**
 * Answer:
 * TypeScript = JavaScript + Static Types
 * Node.js ke saath TypeScript use karna production mein best practice hai.
 *
 * Benefits:
 * - Compile-time error detection
 * - Better IDE support (autocomplete)
 * - Self-documenting code
 * - Refactoring easy
 * - Large team mein collaboration better
 *
 * Setup:
 * npm init -y
 * npm install -D typescript @types/node @types/express ts-node nodemon
 * npx tsc --init
 */

/*
// ===== tsconfig.json =====
{
    "compilerOptions": {
        "target": "ES2020",
        "module": "commonjs",
        "lib": ["ES2020"],
        "outDir": "./dist",
        "rootDir": "./src",
        "strict": true,
        "esModuleInterop": true,
        "skipLibCheck": true,
        "forceConsistentCasingInFileNames": true,
        "resolveJsonModule": true,
        "declaration": true,
        "declarationMap": true,
        "sourceMap": true
    },
    "include": ["src/**/*"],
    "exclude": ["node_modules", "dist"]
}

// ===== src/types/index.ts =====
export interface User {
    id: string;
    name: string;
    email: string;
    role: 'user' | 'admin' | 'moderator';
    createdAt: Date;
}

export interface CreateUserDTO {
    name: string;
    email: string;
    password: string;
}

export interface ApiResponse<T> {
    success: boolean;
    data: T;
    message?: string;
}

// ===== src/services/userService.ts =====
import { User, CreateUserDTO } from '../types';

class UserService {
    private users: User[] = [];
    
    async create(dto: CreateUserDTO): Promise<User> {
        const user: User = {
            id: Date.now().toString(),
            name: dto.name,
            email: dto.email,
            role: 'user',
            createdAt: new Date()
        };
        
        this.users.push(user);
        return user;
    }
    
    async findById(id: string): Promise<User | undefined> {
        return this.users.find(u => u.id === id);
    }
    
    async findAll(): Promise<User[]> {
        return this.users;
    }
}

export default new UserService();

// ===== src/controllers/userController.ts =====
import { Request, Response, NextFunction } from 'express';
import userService from '../services/userService';
import { CreateUserDTO, ApiResponse, User } from '../types';

export const getUsers = async (
    req: Request, 
    res: Response<ApiResponse<User[]>>
): Promise<void> => {
    const users = await userService.findAll();
    res.json({ success: true, data: users });
};

export const createUser = async (
    req: Request<{}, {}, CreateUserDTO>,
    res: Response<ApiResponse<User>>,
    next: NextFunction
): Promise<void> => {
    try {
        const user = await userService.create(req.body);
        res.status(201).json({ success: true, data: user });
    } catch (err) {
        next(err);
    }
};
*/

// ============================================================
// Q35: Node.js Advanced Patterns - Dependency Injection
// ============================================================
/**
 * Answer:
 * Dependency Injection = Dependencies bahar se inject karna
 * (hardcode nahi karna). Testing aur maintainability ke liye important.
 *
 * Approaches:
 * 1. Constructor Injection
 * 2. DI Container (inversify, tsyringe)
 * 3. Factory Functions
 */

// Without DI (tightly coupled) - BAD
class BadUserService {
  constructor() {
    // Hardcoded dependencies!
    // this.db = new MongoDatabase();
    // this.mailer = new SendGridMailer();
    // this.logger = new WinstonLogger();
  }
}

// With DI (loosely coupled) - GOOD
class GoodUserService {
  constructor(db, mailer, logger) {
    this.db = db; // Injected!
    this.mailer = mailer; // Injected!
    this.logger = logger; // Injected!
  }

  async createUser(userData) {
    this.logger.info("Creating user", userData);

    const user = await this.db.save("users", userData);
    await this.mailer.send(user.email, "Welcome!");

    this.logger.info("User created", { id: user.id });
    return user;
  }
}

// Factory function for DI
function createUserService({ db, mailer, logger }) {
  return new GoodUserService(db, mailer, logger);
}

// Production
/*
const userService = createUserService({
    db: new MongoDatabase(process.env.MONGO_URI),
    mailer: new SendGridMailer(process.env.SENDGRID_KEY),
    logger: winstonLogger
});
*/

// Testing - Mock inject karo!
/*
const userService = createUserService({
    db: { save: jest.fn().mockResolvedValue({ id: '1', email: 'test@test.com' }) },
    mailer: { send: jest.fn().mockResolvedValue(true) },
    logger: { info: jest.fn(), error: jest.fn() }
});
*/

// ============================================================
// Q36: Node.js Streams Advanced - Custom Streams & Backpressure
// ============================================================
/**
 * Answer:
 * Backpressure = Jab consumer slow hai aur producer fast hai.
 * Stream automatically handle karta hai (writable.write() false return kare
 * to producer ko pause karna chahiye).
 *
 * Custom Streams:
 * - Readable: _read() implement karo
 * - Writable: _write() implement karo
 * - Transform: _transform() implement karo
 * - Duplex: _read() + _write() dono
 */

const { Readable, Writable, Transform, pipeline } = require("stream");
const { promisify } = require("util");
const pipelineAsync = promisify(pipeline);

// Custom Readable Stream
class NumberStream extends Readable {
  constructor(max) {
    super({ objectMode: true }); // Object mode - non-string data
    this.max = max;
    this.current = 0;
  }

  _read() {
    if (this.current >= this.max) {
      this.push(null); // Signal: no more data
      return;
    }
    this.current++;
    this.push({ number: this.current, timestamp: Date.now() });
  }
}

// Custom Transform Stream
class DoubleTransform extends Transform {
  constructor() {
    super({ objectMode: true });
  }

  _transform(chunk, encoding, callback) {
    // Data modify karke aage bhejo
    chunk.doubled = chunk.number * 2;
    this.push(chunk);
    callback();
  }
}

// Custom Writable Stream
class LogWriter extends Writable {
  constructor() {
    super({ objectMode: true });
    this.count = 0;
  }

  _write(chunk, encoding, callback) {
    this.count++;
    console.log(`[${this.count}] Number: ${chunk.number}, Doubled: ${chunk.doubled}`);
    callback();
  }
}

// Pipeline (proper error handling + backpressure)
async function streamPipeline() {
  try {
    await pipelineAsync(
      new NumberStream(5),
      new DoubleTransform(),
      new LogWriter()
    );
    console.log("Pipeline complete!");
  } catch (err) {
    console.error("Pipeline error:", err);
  }
}

// streamPipeline();

// ============================================================
// Q37: Process Management (PM2) & Deployment
// ============================================================
/**
 * Answer:
 * PM2 = Production process manager for Node.js
 *
 * Features:
 * - Cluster mode (all CPU cores)
 * - Auto restart on crash
 * - Zero-downtime reload
 * - Log management
 * - Monitoring
 * - Startup scripts
 *
 * Commands:
 * pm2 start app.js --name "my-api"
 * pm2 start app.js -i max         (cluster mode)
 * pm2 restart my-api
 * pm2 reload my-api               (zero-downtime)
 * pm2 stop my-api
 * pm2 delete my-api
 * pm2 logs my-api
 * pm2 monit                       (real-time monitoring)
 * pm2 save                        (save process list)
 * pm2 startup                     (auto-start on boot)
 */

/*
// ecosystem.config.js (PM2 config file)
module.exports = {
    apps: [{
        name: 'my-api',
        script: './dist/index.js',
        instances: 'max',        // All CPU cores
        exec_mode: 'cluster',
        
        // Environment
        env: {
            NODE_ENV: 'development',
            PORT: 3000
        },
        env_production: {
            NODE_ENV: 'production',
            PORT: 8080
        },
        
        // Restart policy
        max_restarts: 10,
        restart_delay: 5000,
        autorestart: true,
        
        // Monitoring
        max_memory_restart: '1G',
        
        // Logs
        log_file: './logs/combined.log',
        error_file: './logs/error.log',
        out_file: './logs/out.log',
        log_date_format: 'YYYY-MM-DD HH:mm:ss',
        
        // Watch (development)
        watch: false,
        ignore_watch: ['node_modules', 'logs'],
    }]
};

// Deploy: pm2 start ecosystem.config.js --env production
*/

// Graceful Shutdown (Important for production!)
function gracefulShutdown(server) {
  process.on("SIGTERM", () => {
    console.log("SIGTERM received. Shutting down gracefully...");

    server.close(() => {
      console.log("HTTP server closed");
      // Close database connections
      // Close Redis connections
      // Close other resources
      process.exit(0);
    });

    // Force shutdown after 30 seconds
    setTimeout(() => {
      console.error("Forced shutdown!");
      process.exit(1);
    }, 30000);
  });
}

// ============================================================
// Q38: Node.js Interview Coding Problems
// ============================================================
/**
 * Answer:
 * Common Node.js specific coding problems:
 */

// 1. Promisify a callback function
function promisify2(fn) {
  return function (...args) {
    return new Promise((resolve, reject) => {
      fn(...args, (err, result) => {
        if (err) reject(err);
        else resolve(result);
      });
    });
  };
}

// Usage
const readFileAsync = promisify2(fs.readFile);
// readFileAsync('file.txt', 'utf8').then(data => console.log(data));

// 2. Implement Promise.all from scratch
function promiseAll(promises) {
  return new Promise((resolve, reject) => {
    const results = [];
    let completed = 0;

    if (promises.length === 0) {
      resolve([]);
      return;
    }

    promises.forEach((promise, index) => {
      Promise.resolve(promise)
        .then((value) => {
          results[index] = value;
          completed++;
          if (completed === promises.length) {
            resolve(results);
          }
        })
        .catch(reject);
    });
  });
}

// Test
promiseAll([Promise.resolve(1), Promise.resolve(2), Promise.resolve(3)]).then(
  (results) => console.log("PromiseAll:", results) // [1, 2, 3]
);

// 3. Rate Limiter (Token Bucket Algorithm)
class TokenBucket {
  constructor(capacity, refillRate) {
    this.capacity = capacity;
    this.tokens = capacity;
    this.refillRate = refillRate; // tokens per second
    this.lastRefill = Date.now();
  }

  consume(tokens = 1) {
    this.refill();

    if (this.tokens >= tokens) {
      this.tokens -= tokens;
      return true;
    }
    return false;
  }

  refill() {
    const now = Date.now();
    const elapsed = (now - this.lastRefill) / 1000;
    this.tokens = Math.min(this.capacity, this.tokens + elapsed * this.refillRate);
    this.lastRefill = now;
  }
}

const limiter = new TokenBucket(10, 2); // 10 tokens, 2 per second refill
console.log(limiter.consume()); // true
console.log(limiter.consume()); // true

// 4. Event Emitter from scratch
class MyEventEmitter {
  constructor() {
    this.events = {};
  }

  on(event, listener) {
    if (!this.events[event]) {
      this.events[event] = [];
    }
    this.events[event].push(listener);
    return this;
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

// Test
const myEmitter = new MyEventEmitter();
myEmitter.on("test", (data) => console.log("Event:", data));
myEmitter.emit("test", "Hello!"); // Event: Hello!

// 5. Retry mechanism with exponential backoff
async function retryWithBackoff(fn, maxRetries = 3, baseDelay = 1000) {
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      if (attempt === maxRetries) {
        throw error;
      }

      const delay = baseDelay * Math.pow(2, attempt);
      const jitter = Math.random() * 1000;
      console.log(
        `Attempt ${attempt + 1} failed. Retrying in ${delay + jitter}ms...`
      );
      await new Promise((resolve) => setTimeout(resolve, delay + jitter));
    }
  }
}

// Usage
// await retryWithBackoff(() => fetch('https://api.example.com/data'));

// 6. Async Queue - Process tasks one at a time
class AsyncQueue {
  constructor(concurrency = 1) {
    this.concurrency = concurrency;
    this.running = 0;
    this.queue = [];
  }

  async add(task) {
    return new Promise((resolve, reject) => {
      this.queue.push({ task, resolve, reject });
      this.process();
    });
  }

  async process() {
    while (this.running < this.concurrency && this.queue.length > 0) {
      const { task, resolve, reject } = this.queue.shift();
      this.running++;

      try {
        const result = await task();
        resolve(result);
      } catch (err) {
        reject(err);
      } finally {
        this.running--;
        this.process();
      }
    }
  }
}

// Usage
const queue2 = new AsyncQueue(2); // Max 2 concurrent tasks

// 7. Deep clone without JSON (handles circular references)
function deepClone(obj, seen = new WeakMap()) {
  if (obj === null || typeof obj !== "object") return obj;
  if (obj instanceof Date) return new Date(obj);
  if (obj instanceof RegExp) return new RegExp(obj);

  if (seen.has(obj)) return seen.get(obj);

  const clone = Array.isArray(obj) ? [] : {};
  seen.set(obj, clone);

  for (const key of Object.keys(obj)) {
    clone[key] = deepClone(obj[key], seen);
  }

  return clone;
}

// Test circular reference
const original = { a: 1, b: { c: 2 } };
original.self = original; // Circular!
const cloned = deepClone(original);
console.log(cloned.a); // 1
console.log(cloned.b.c); // 2
console.log(cloned.self === cloned); // true (circular preserved)

// ============================================================
// Q39: Node.js Security - Common Vulnerabilities & Prevention
// ============================================================
/**
 * Answer:
 * Common Security Issues:
 *
 * 1. Injection Attacks (SQL/NoSQL/Command)
 * 2. Broken Authentication
 * 3. Sensitive Data Exposure
 * 4. Denial of Service (DoS)
 * 5. Insecure Dependencies
 * 6. Path Traversal
 * 7. Prototype Pollution
 * 8. ReDoS (Regex DoS)
 */

// 1. NoSQL Injection Prevention
/*
// ❌ VULNERABLE
app.post('/login', async (req, res) => {
    // Attacker can send: { "email": {"$gt": ""}, "password": {"$gt": ""} }
    const user = await User.findOne({
        email: req.body.email,
        password: req.body.password
    });
});

// ✅ SAFE - Validate input types
app.post('/login', async (req, res) => {
    const { email, password } = req.body;
    
    if (typeof email !== 'string' || typeof password !== 'string') {
        return res.status(400).json({ error: 'Invalid input' });
    }
    
    const user = await User.findOne({ email });
    if (!user || !await bcrypt.compare(password, user.password)) {
        return res.status(401).json({ error: 'Invalid credentials' });
    }
});
*/

// 2. Path Traversal Prevention
/*
// ❌ VULNERABLE
app.get('/files/:filename', (req, res) => {
    // Attacker: GET /files/../../../etc/passwd
    res.sendFile(path.join(__dirname, 'uploads', req.params.filename));
});

// ✅ SAFE
app.get('/files/:filename', (req, res) => {
    const filename = path.basename(req.params.filename); // Strip path
    const filePath = path.join(__dirname, 'uploads', filename);
    
    // Verify file is within uploads directory
    if (!filePath.startsWith(path.join(__dirname, 'uploads'))) {
        return res.status(403).json({ error: 'Access denied' });
    }
    
    res.sendFile(filePath);
});
*/

// 3. Prototype Pollution Prevention
// ❌ VULNERABLE - Deep merge without protection
function unsafeMerge(target, source) {
  for (const key in source) {
    if (typeof source[key] === "object") {
      target[key] = unsafeMerge(target[key] || {}, source[key]);
    } else {
      target[key] = source[key];
    }
  }
  return target;
}

// ✅ SAFE - Block __proto__ and constructor
function safeMerge(target, source) {
  for (const key in source) {
    if (key === "__proto__" || key === "constructor" || key === "prototype") {
      continue; // Skip dangerous keys!
    }
    if (typeof source[key] === "object" && source[key] !== null) {
      target[key] = safeMerge(target[key] || {}, source[key]);
    } else {
      target[key] = source[key];
    }
  }
  return target;
}

// ============================================================
// Q40: Node.js Latest Features & Best Practices Summary
// ============================================================
/**
 * Answer:
 * Node.js 18+ Features:
 * 1. Built-in fetch() API (no axios needed for simple cases)
 * 2. Test runner (node:test module)
 * 3. Watch mode (--watch flag)
 * 4. Top-level await (ES Modules)
 * 5. Corepack (package manager management)
 *
 * Node.js 20+ Features:
 * 1. Permission model (--experimental-permission)
 * 2. Stable test runner
 * 3. Single executable applications
 * 4. Performance improvements
 *
 * Node.js 22+ Features:
 * 1. require() supports ES modules
 * 2. WebSocket client built-in
 * 3. Better TypeScript support (--experimental-strip-types)
 */

// Built-in fetch (Node 18+)
async function modernFetch() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
    const data = await response.json();
    console.log(data);
  } catch (err) {
    console.error("Fetch error:", err);
  }
}

// Built-in test runner (Node 18+)
/*
// test.mjs
import { test, describe, it } from 'node:test';
import assert from 'node:assert';

describe('Math', () => {
    it('should add numbers', () => {
        assert.strictEqual(1 + 1, 2);
    });
    
    it('should handle async', async () => {
        const result = await Promise.resolve(42);
        assert.strictEqual(result, 42);
    });
});

// Run: node --test
*/

// AbortController for timeouts
async function fetchWithTimeout(url, timeoutMs = 5000) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, { signal: controller.signal });
    return await response.json();
  } catch (err) {
    if (err.name === "AbortError") {
      throw new Error(`Request timed out after ${timeoutMs}ms`);
    }
    throw err;
  } finally {
    clearTimeout(timeout);
  }
}

// ============================================================
// FINAL: Node.js Best Practices Checklist
// ============================================================
/**
 * ✅ Project Structure:
 *    src/
 *    ├── controllers/    (Request handling)
 *    ├── services/       (Business logic)
 *    ├── models/         (Database models)
 *    ├── routes/         (Route definitions)
 *    ├── middlewares/    (Auth, validation, etc.)
 *    ├── config/         (Environment, database config)
 *    ├── utils/          (Helper functions)
 *    ├── types/          (TypeScript types/interfaces)
 *    └── tests/          (Test files)
 *
 * ✅ Error Handling:
 *    - Custom error classes
 *    - Centralized error handler
 *    - Async error wrapper
 *    - Graceful shutdown
 *
 * ✅ Security:
 *    - Helmet, CORS, Rate limiting
 *    - Input validation (Joi/Zod)
 *    - Environment variables
 *    - npm audit regularly
 *
 * ✅ Performance:
 *    - Caching (Redis)
 *    - Compression
 *    - Clustering / PM2
 *    - Database indexing
 *    - Connection pooling
 *
 * ✅ Monitoring:
 *    - Structured logging (Winston/Pino)
 *    - Health checks
 *    - APM tools
 *    - Error tracking (Sentry)
 *
 * ✅ Testing:
 *    - Unit tests (Jest)
 *    - Integration tests (Supertest)
 *    - Min 80% coverage
 *    - CI/CD pipeline
 *
 * ✅ Code Quality:
 *    - TypeScript
 *    - ESLint + Prettier
 *    - Git hooks (Husky)
 *    - Code reviews
 */

console.log(`
============================================
🎉 NODE.JS INTERVIEW PREPARATION COMPLETE!
============================================
Topics Covered:
✅ Basic: Event Loop, Callbacks, Modules, npm, HTTP, fs, Streams, Events, Buffer
✅ Intermediate: Express, Middleware, Auth/JWT, MongoDB, REST API, Caching, WebSocket
✅ Advanced: Worker Threads, Clustering, Memory Leaks, Security, Microservices
✅ DevOps: Docker, PM2, Logging, Monitoring, CI/CD
✅ Patterns: Singleton, Factory, Observer, Repository, DI, Pipeline
✅ Coding: Custom EventEmitter, Promise.all, Rate Limiter, Retry, Queue
============================================
`);
