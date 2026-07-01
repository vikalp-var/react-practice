// ============================================
// HMG TECHNOLOGIES - FULL STACK DEVELOPER
// INTERVIEW QUESTIONS & ANSWERS
// Based on Job Description
// ============================================

// ╔══════════════════════════════════════════════════════╗
// ║  SECTION 1: BACKEND - NODE.JS & REST APIs           ║
// ╚══════════════════════════════════════════════════════╝

// ============================================
// Q1. RESTful API Design Principles kya hote hain?
// ============================================
/*
REST = Representational State Transfer

Key Principles:
1. Stateless - Server koi client state store nahi karta
2. Resource-Based URLs - /users, /products (nouns, not verbs)
3. HTTP Methods properly use karo:
   - GET    → Read (idempotent)
   - POST   → Create
   - PUT    → Full Update (idempotent)
   - PATCH  → Partial Update
   - DELETE → Remove (idempotent)
4. Proper Status Codes:
   - 200 OK, 201 Created, 204 No Content
   - 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found
   - 500 Internal Server Error
5. Versioning → /api/v1/users
6. Pagination → ?page=1&limit=10
7. HATEOAS (links in response for navigation)

Best Practices:
- Use plural nouns: /users not /user
- Nested resources: /users/123/orders
- Filter via query params: /products?category=electronics
- Always return consistent response structure
*/

// Express.js REST API Example
const express = require('express');
const app = express();
app.use(express.json());

// GET all users
app.get('/api/v1/users', async (req, res) => {
  const { page = 1, limit = 10 } = req.query;
  const users = await User.find()
    .skip((page - 1) * limit)
    .limit(Number(limit));
  res.json({ success: true, data: users, page, limit });
});

// POST create user
app.post('/api/v1/users', async (req, res) => {
  const user = await User.create(req.body);
  res.status(201).json({ success: true, data: user });
});

// PUT update user
app.put('/api/v1/users/:id', async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!user) return res.status(404).json({ success: false, message: 'User not found' });
  res.json({ success: true, data: user });
});

// ============================================
// Q2. Microservices Architecture kya hai? Monolith se different kaise?
// ============================================
/*
Monolith:
- Ek single codebase, ek deployment
- Tightly coupled modules
- Scale karna mushkil (pure app scale hota hai)
- Ek bug pure system crash kar sakta hai

Microservices:
- Chhote independent services (each does ONE thing)
- Separately deployable & scalable
- Own database per service (Database per Service pattern)
- Communicate via APIs (REST/gRPC) or Message Queues (RabbitMQ, Kafka)

| Feature          | Monolith              | Microservices                |
|------------------|-----------------------|------------------------------|
| Deployment       | Single unit           | Independent per service      |
| Scaling          | Entire app            | Individual service           |
| Technology       | Single stack          | Polyglot (different langs)   |
| Failure          | Cascading             | Isolated (circuit breaker)   |
| Development      | Simple initially      | Complex infra needed         |
| Team             | One large team        | Small autonomous teams       |

Common Patterns:
1. API Gateway - Single entry point (Kong, AWS API Gateway)
2. Service Discovery - Services find each other (Consul, Eureka)
3. Circuit Breaker - Handle failures gracefully (Hystrix pattern)
4. Saga Pattern - Distributed transactions
5. Event Sourcing - Store events instead of state
6. CQRS - Separate read/write models
*/

// Simple Microservice Communication (Node.js)
// User Service
app.get('/api/users/:id', async (req, res) => {
  const user = await User.findById(req.params.id);
  res.json(user);
});

// Order Service calling User Service
const axios = require('axios');
app.get('/api/orders/:id', async (req, res) => {
  const order = await Order.findById(req.params.id);
  // Inter-service communication
  const user = await axios.get(`http://user-service:3001/api/users/${order.userId}`);
  res.json({ ...order.toObject(), user: user.data });
});

// ============================================
// Q3. JWT Authentication kaise implement karte hain?
// ============================================
/*
JWT = JSON Web Token (stateless authentication)

Structure: Header.Payload.Signature
- Header: { "alg": "HS256", "typ": "JWT" }
- Payload: { "userId": "123", "role": "admin", "exp": 1234567890 }
- Signature: HMACSHA256(base64(header) + "." + base64(payload), secret)

Flow:
1. User login → server validates credentials
2. Server creates JWT with user info + expiry
3. Client stores JWT (httpOnly cookie preferred, NOT localStorage)
4. Client sends JWT in Authorization header: "Bearer <token>"
5. Server verifies signature on each request

Why httpOnly Cookie > localStorage:
- localStorage → vulnerable to XSS attacks
- httpOnly cookie → JS can't access it, immune to XSS
*/

const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

// Login Route
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });

  const accessToken = jwt.sign(
    { userId: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '15m' }
  );
  const refreshToken = jwt.sign(
    { userId: user._id },
    process.env.REFRESH_SECRET,
    { expiresIn: '7d' }
  );

  // Set httpOnly cookie (secure in production)
  res.cookie('refreshToken', refreshToken, {
    httpOnly: true,
    secure: true,
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000
  });

  res.json({ accessToken });
});

// Auth Middleware
function authenticate(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'No token provided' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
}

// Role-Based Authorization Middleware
function authorize(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Forbidden: Insufficient permissions' });
    }
    next();
  };
}

// Protected Route
app.get('/api/admin/dashboard', authenticate, authorize('admin'), (req, res) => {
  res.json({ message: 'Admin dashboard data' });
});

// ============================================
// Q4. OAuth 2.0 kya hai? JWT se different kaise?
// ============================================
/*
OAuth 2.0 = Authorization Framework (third-party access)
JWT = Token Format (can be used WITH OAuth)

OAuth 2.0 Flow (Authorization Code Grant):
1. User clicks "Login with Google"
2. Redirect to Google's authorization server
3. User grants permission
4. Google redirects back with authorization CODE
5. Backend exchanges code for access_token (server-to-server)
6. Backend uses access_token to get user info from Google
7. Backend creates session/JWT for user

OAuth Roles:
- Resource Owner: User
- Client: Your Application
- Authorization Server: Google/Facebook login server
- Resource Server: Google/Facebook API server

Grant Types:
1. Authorization Code → Web apps (most secure, server-side)
2. PKCE → Mobile/SPA apps (no client secret)
3. Client Credentials → Machine-to-machine (no user)
4. Refresh Token → Get new access token without re-login

JWT vs OAuth:
| Feature     | JWT                        | OAuth 2.0                       |
|-------------|----------------------------|---------------------------------|
| What        | Token format               | Authorization protocol          |
| Purpose     | Stateless auth             | Delegated access                |
| Self-contain| Yes (has user data)        | No (opaque token possible)      |
| Use alone   | Yes (simple auth)          | Uses JWT as token format often  |
*/

// ============================================
// Q5. Node.js Event Loop explain karo
// ============================================
/*
Node.js = Single-threaded, Non-blocking, Event-driven

Event Loop Phases:
1. Timers         → setTimeout, setInterval callbacks
2. Pending I/O    → System-level callbacks (TCP errors)
3. Idle/Prepare   → Internal use
4. Poll           → Retrieve new I/O events, execute I/O callbacks
5. Check          → setImmediate callbacks
6. Close          → socket.on('close') callbacks

Execution Order:
1. Synchronous code (Call Stack)
2. Microtasks: process.nextTick() → Promises (.then)
3. Macrotasks: setTimeout → setImmediate → I/O callbacks

Key Point: Microtasks ALWAYS execute before next macrotask
*/

console.log('1. Sync');                          // 1st

setTimeout(() => console.log('2. setTimeout'), 0);  // 5th

Promise.resolve().then(() => console.log('3. Promise')); // 3rd

process.nextTick(() => console.log('4. nextTick'));      // 2nd

setImmediate(() => console.log('5. setImmediate'));      // 6th

console.log('6. Sync end');                      // 4th → Wait... actually 2nd sync

// Output: 1. Sync → 6. Sync end → 4. nextTick → 3. Promise → 2. setTimeout → 5. setImmediate

// ============================================
// Q6. Middleware kya hota hai Express mein?
// ============================================
/*
Middleware = Functions that have access to req, res, next
- Execute in ORDER they are defined
- Can modify req/res objects
- Can end request-response cycle
- Must call next() to pass to next middleware

Types:
1. Application-level → app.use()
2. Router-level → router.use()
3. Error-handling → (err, req, res, next)
4. Built-in → express.json(), express.static()
5. Third-party → cors(), helmet(), morgan()
*/

// Custom Logger Middleware
const logger = (req, res, next) => {
  console.log(`${req.method} ${req.url} - ${new Date().toISOString()}`);
  next();
};

// Error Handling Middleware (4 parameters!)
const errorHandler = (err, req, res, next) => {
  console.error(err.stack);
  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
};

app.use(logger);
app.use(express.json());
// ... routes
app.use(errorHandler); // Must be LAST


// ╔══════════════════════════════════════════════════════╗
// ║  SECTION 2: FRONTEND - REACT.JS & STATE MGMT       ║
// ╚══════════════════════════════════════════════════════╝

// ============================================
// Q7. React Component Lifecycle (Hooks mein)?
// ============================================
/*
Class Lifecycle → Hook Equivalent:
- componentDidMount    → useEffect(() => {}, [])
- componentDidUpdate   → useEffect(() => {}, [dep])
- componentWillUnmount → useEffect cleanup function
- shouldComponentUpdate → React.memo()

useEffect Rules:
1. Empty [] → Runs once on mount
2. [dep] → Runs when dep changes
3. No array → Runs every render (avoid!)
4. Return function → Cleanup (unmount / before re-run)
*/

import { useState, useEffect } from 'react';

function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true; // Prevent state update on unmounted component
    
    const fetchUser = async () => {
      setLoading(true);
      const res = await fetch(`/api/users/${userId}`);
      const data = await res.json();
      if (isMounted) {
        setUser(data);
        setLoading(false);
      }
    };

    fetchUser();

    return () => { isMounted = false; }; // Cleanup
  }, [userId]); // Re-run when userId changes

  if (loading) return <p>Loading...</p>;
  return <h1>{user.name}</h1>;
}

// ============================================
// Q8. Redux vs Context API - Kab kya use karein?
// ============================================
/*
Context API:
- Built into React (no extra library)
- Simple state sharing (theme, auth, language)
- Small to medium apps
- Problem: Re-renders ALL consumers on ANY change
- No middleware, no devtools (basic)

Redux:
- External library (redux + react-redux)
- Complex state logic
- Large apps with many state updates
- Middleware support (thunk, saga for async)
- DevTools (time-travel debugging)
- Predictable: action → reducer → new state

When to use Context:
✅ Theme toggle, Auth status, Language preference
✅ Data that doesn't change frequently
❌ Frequent updates (performance issues)

When to use Redux:
✅ Complex state with many actions
✅ State shared across many distant components
✅ Need middleware for side effects
✅ Need debugging tools

Redux Toolkit (Modern Redux):
- createSlice → reducer + actions in one
- configureStore → store setup simplified
- createAsyncThunk → async actions
- RTK Query → data fetching + caching
*/

// Redux Toolkit Example
import { createSlice, configureStore } from '@reduxjs/toolkit';

const userSlice = createSlice({
  name: 'user',
  initialState: { data: null, loading: false, error: null },
  reducers: {
    setUser: (state, action) => { state.data = action.payload; },
    clearUser: (state) => { state.data = null; }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUser.pending, (state) => { state.loading = true; })
      .addCase(fetchUser.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  }
});

// Context API Example
import { createContext, useContext, useState } from 'react';

const ThemeContext = createContext();

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

const useTheme = () => useContext(ThemeContext);

// ============================================
// Q9. Virtual DOM kaise kaam karta hai? Reconciliation kya hai?
// ============================================
/*
Virtual DOM = JavaScript object representation of Real DOM

Process:
1. State change hota hai
2. New Virtual DOM tree create hota hai
3. Diffing Algorithm: Old VDOM vs New VDOM compare hota hai
4. Minimal changes identify hote hain
5. Only those changes Real DOM mein apply hote hain (Reconciliation)

Diffing Rules:
1. Different element type → Destroy old tree, build new
2. Same element type → Update only changed attributes
3. Keys in lists → Identify which items moved/added/removed

Why Keys are important in lists:
- Without key: React re-renders ALL list items
- With key: React knows which item changed/moved
- NEVER use index as key if list can reorder/delete

Fiber Architecture (React 16+):
- Reconciliation ko "chunks" mein break karta hai
- Priority-based rendering
- Can pause, abort, or reuse work
- Enables Concurrent Mode features
*/

// ============================================
// Q10. React Performance Optimization Techniques?
// ============================================
/*
1. React.memo() → Prevent re-render if props don't change
2. useMemo() → Memoize expensive calculations
3. useCallback() → Memoize function references
4. Code Splitting → React.lazy() + Suspense
5. Virtualization → react-window for large lists
6. Avoid inline objects/functions in JSX
7. Key prop properly use karo
8. Debounce/Throttle event handlers
9. Lazy load images (Intersection Observer)
10. Use Production build (minified, no dev warnings)
*/

import { memo, useMemo, useCallback, lazy, Suspense } from 'react';

// React.memo - Skip re-render if props same
const ExpensiveList = memo(({ items }) => {
  return items.map(item => <div key={item.id}>{item.name}</div>);
});

// useMemo - Memoize calculation
function Dashboard({ orders }) {
  const totalRevenue = useMemo(() => {
    return orders.reduce((sum, order) => sum + order.amount, 0);
  }, [orders]); // Only recalculate when orders change
  
  return <h2>Revenue: ₹{totalRevenue}</h2>;
}

// useCallback - Memoize function
function Parent() {
  const [count, setCount] = useState(0);
  
  const handleClick = useCallback(() => {
    setCount(prev => prev + 1);
  }, []); // Same reference across renders
  
  return <Child onClick={handleClick} />;
}

// Code Splitting
const HeavyComponent = lazy(() => import('./HeavyComponent'));

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <HeavyComponent />
    </Suspense>
  );
}


// ╔══════════════════════════════════════════════════════╗
// ║  SECTION 3: DATABASE & SQL                          ║
// ╚══════════════════════════════════════════════════════╝

// ============================================
// Q11. SQL Joins explain karo with examples
// ============================================
/*
Types of JOINs:
1. INNER JOIN → Only matching rows from both tables
2. LEFT JOIN  → All from left + matching from right (NULL if no match)
3. RIGHT JOIN → All from right + matching from left
4. FULL OUTER JOIN → All rows from both (NULL where no match)
5. CROSS JOIN → Cartesian product (every row with every row)
6. SELF JOIN → Table joined with itself

Example Tables:
users: id, name, department_id
departments: id, name

INNER JOIN:
SELECT u.name, d.name as dept
FROM users u
INNER JOIN departments d ON u.department_id = d.id;
→ Only users WHO HAVE a department

LEFT JOIN:
SELECT u.name, d.name as dept
FROM users u
LEFT JOIN departments d ON u.department_id = d.id;
→ ALL users, NULL dept if no department assigned

Performance Tips:
- JOIN on indexed columns
- Use EXPLAIN to check query plan
- Avoid SELECT * in JOINs
- Filter early with WHERE before JOIN when possible
*/

// ============================================
// Q12. Database Indexing kya hai? Kab use karein?
// ============================================
/*
Index = Data structure that speeds up data retrieval (like book index)
- Default: B-Tree index (balanced tree)
- Trade-off: Faster reads, Slower writes (index must update)

Types:
1. Primary Index → Automatically on PRIMARY KEY
2. Unique Index → No duplicate values allowed
3. Composite Index → Multiple columns (order matters!)
4. Full-Text Index → Text search (LIKE '%word%' alternative)
5. Partial Index → Index subset of rows (PostgreSQL)

When to Index:
✅ Columns used in WHERE clauses
✅ Columns used in JOIN conditions
✅ Columns used in ORDER BY
✅ Foreign Keys
❌ Small tables (full scan is faster)
❌ Columns with low cardinality (gender: M/F)
❌ Frequently updated columns (write overhead)

Composite Index Example:
CREATE INDEX idx_user_dept_date ON users(department_id, created_at);
→ Works for: WHERE department_id = 5
→ Works for: WHERE department_id = 5 AND created_at > '2024-01-01'
→ Does NOT work for: WHERE created_at > '2024-01-01' (leftmost prefix rule)

Query Optimization:
- EXPLAIN ANALYZE to see execution plan
- Avoid SELECT * (fetch only needed columns)
- Use LIMIT for pagination
- Avoid functions on indexed columns: WHERE YEAR(date) = 2024 ❌
  → WHERE date >= '2024-01-01' AND date < '2025-01-01' ✅
*/

// ============================================
// Q13. SQL vs NoSQL - Kab kya choose karein?
// ============================================
/*
| Feature        | SQL (MySQL/PostgreSQL)    | NoSQL (MongoDB/Redis)         |
|----------------|--------------------------|-------------------------------|
| Structure      | Fixed Schema (tables)     | Flexible Schema (documents)   |
| Relationships  | JOINs (normalized)        | Embedded/Referenced           |
| Scaling        | Vertical (bigger server)  | Horizontal (more servers)     |
| ACID           | Full ACID                 | Eventual consistency (mostly) |
| Query          | SQL (powerful)            | Query language varies         |
| Best for       | Complex relations, txns   | Rapid dev, varied data        |

Choose SQL when:
✅ Complex relationships (e-commerce: users, orders, products)
✅ ACID transactions required (banking, payments)
✅ Data structure is well-defined and stable
✅ Complex queries with JOINs needed

Choose NoSQL when:
✅ Rapidly changing schema
✅ Large scale, horizontal scaling needed
✅ Hierarchical/nested data (comments, social feeds)
✅ High write throughput needed
✅ Caching layer (Redis)

Real-world: Many apps use BOTH
- PostgreSQL for transactions/relationships
- Redis for caching/sessions
- MongoDB for logs/analytics
- Elasticsearch for search
*/

// ============================================
// Q14. Database Normalization kya hai?
// ============================================
/*
Normalization = Organize data to reduce redundancy

Normal Forms:
1NF - No repeating groups, atomic values
  ❌ name: "John", phones: "123, 456"
  ✅ Separate phone table with one phone per row

2NF - 1NF + No partial dependency (all non-key columns depend on FULL primary key)
  ❌ OrderItems(order_id, product_id, product_name) → product_name depends only on product_id
  ✅ Move product_name to Products table

3NF - 2NF + No transitive dependency (non-key columns don't depend on other non-key columns)
  ❌ Employee(id, department_id, department_name) → dept_name depends on dept_id
  ✅ Separate Department table

Denormalization (intentional redundancy):
- For READ-heavy systems (dashboards, reports)
- Avoid expensive JOINs
- Cache computed values
- Trade storage space for query speed
*/


// ╔══════════════════════════════════════════════════════╗
// ║  SECTION 4: AUTHENTICATION & SECURITY               ║
// ╚══════════════════════════════════════════════════════╝

// ============================================
// Q15. CORS kya hai? Kaise handle karein?
// ============================================
/*
CORS = Cross-Origin Resource Sharing
- Browser security feature
- Blocks requests from different origin (domain/port/protocol)
- Server must explicitly allow cross-origin requests

Same Origin: same protocol + domain + port
- http://example.com:3000/api ↔ http://example.com:3000/page ✅ (same origin)
- http://example.com:3000 ↔ http://example.com:5000 ❌ (different port)
- http://example.com ↔ https://example.com ❌ (different protocol)

Preflight Request (OPTIONS):
- Browser sends OPTIONS request first for non-simple requests
- Non-simple: custom headers, PUT/DELETE, Content-Type: application/json
- Server responds with allowed methods/headers/origins
- If allowed → actual request sent
*/

const cors = require('cors');

// Allow specific origins (PRODUCTION)
app.use(cors({
  origin: ['https://myapp.com', 'https://admin.myapp.com'],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true // Allow cookies
}));

// ============================================
// Q16. Common Security Best Practices (OWASP)?
// ============================================
/*
Top Security Measures:

1. Input Validation & Sanitization
   - Never trust user input
   - Use parameterized queries (prevent SQL Injection)
   - Sanitize HTML (prevent XSS)

2. SQL Injection Prevention:
   ❌ `SELECT * FROM users WHERE email = '${email}'`
   ✅ `SELECT * FROM users WHERE email = $1` (parameterized)

3. XSS Prevention:
   - Escape output in HTML
   - Use Content-Security-Policy header
   - React auto-escapes JSX (but dangerouslySetInnerHTML is risky)

4. CSRF Prevention:
   - Use CSRF tokens in forms
   - SameSite cookie attribute
   - Verify Origin/Referer headers

5. Rate Limiting:
   - Prevent brute force attacks
   - Use express-rate-limit

6. Security Headers (use helmet):
   - X-Content-Type-Options: nosniff
   - X-Frame-Options: DENY
   - Strict-Transport-Security

7. Password Security:
   - Bcrypt with salt rounds (10+)
   - Never store plain text passwords
   - Enforce password complexity

8. HTTPS everywhere (TLS/SSL)
9. Environment variables for secrets (never commit .env)
10. Principle of least privilege (minimal permissions)
*/

const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

app.use(helmet()); // Security headers

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per window
});
app.use('/api/', limiter);

// ============================================
// Q17. Session-based vs Token-based Authentication?
// ============================================
/*
| Feature        | Session-Based              | Token-Based (JWT)            |
|----------------|----------------------------|------------------------------|
| Storage        | Server (memory/DB/Redis)   | Client (cookie/localStorage) |
| Stateful       | Yes (server stores session)| No (stateless)               |
| Scalability    | Hard (sticky sessions)     | Easy (any server can verify) |
| Mobile         | Difficult                  | Easy (just send header)      |
| Revocation     | Easy (delete session)      | Hard (need blacklist/short exp)|
| Size           | Small session ID           | Larger (contains payload)    |

Session Flow:
1. Login → Server creates session, stores in Redis
2. Server sends session_id as cookie
3. Every request → cookie sent automatically
4. Server looks up session_id in Redis

Token Flow:
1. Login → Server creates JWT
2. Client stores token
3. Every request → sends in Authorization header
4. Server verifies signature (no DB lookup needed)

Best Practice:
- Access Token (JWT): Short-lived (15 min)
- Refresh Token: Long-lived (7 days), stored in httpOnly cookie
- On access token expiry → use refresh token to get new access token
*/


// ╔══════════════════════════════════════════════════════╗
// ║  SECTION 5: CLOUD, CI/CD & DEPLOYMENT               ║
// ╚══════════════════════════════════════════════════════╝

// ============================================
// Q18. Docker kya hai? Why use it?
// ============================================
/*
Docker = Containerization platform
- Package app + dependencies in a container
- "Works on my machine" problem solve karta hai
- Lightweight (shares OS kernel, unlike VMs)
- Consistent across dev/staging/production

Key Concepts:
- Image: Blueprint/template (like a class)
- Container: Running instance of image (like an object)
- Dockerfile: Instructions to build an image
- Docker Compose: Multi-container setup (app + db + redis)
- Volume: Persist data outside container
- Network: Container-to-container communication

Docker vs VM:
| Feature    | Docker Container    | Virtual Machine        |
|------------|--------------------|-----------------------|
| Size       | MBs               | GBs                   |
| Boot time  | Seconds           | Minutes               |
| OS         | Shared host kernel | Full guest OS         |
| Isolation  | Process level      | Hardware level        |
| Performance| Near native        | Overhead              |
*/

// Dockerfile Example (Node.js app)
/*
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 3000
CMD ["node", "server.js"]
*/

// docker-compose.yml
/*
version: '3.8'
services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - DB_HOST=postgres
      - REDIS_HOST=redis
    depends_on:
      - postgres
      - redis
  
  postgres:
    image: postgres:15
    environment:
      POSTGRES_DB: myapp
      POSTGRES_PASSWORD: secret
    volumes:
      - pgdata:/var/lib/postgresql/data
  
  redis:
    image: redis:7-alpine

volumes:
  pgdata:
*/

// ============================================
// Q19. CI/CD Pipeline explain karo
// ============================================
/*
CI = Continuous Integration
- Developers merge code frequently (daily/multiple times)
- Automated build + test on every push
- Catch bugs early

CD = Continuous Delivery/Deployment
- Delivery: Auto deploy to staging, manual trigger to production
- Deployment: Auto deploy to production (after all tests pass)

Typical Pipeline Stages:
1. Code Push → Trigger pipeline
2. Build → Install dependencies, compile
3. Lint → Code quality checks (ESLint, Prettier)
4. Test → Unit tests, Integration tests
5. Security Scan → Dependency vulnerabilities (npm audit)
6. Build Docker Image → Package application
7. Push to Registry → Docker Hub / ECR / GCR
8. Deploy to Staging → Test in staging env
9. Deploy to Production → Blue-Green / Rolling / Canary

Tools:
- GitHub Actions, GitLab CI, Jenkins, CircleCI
- ArgoCD (GitOps for Kubernetes)

Deployment Strategies:
1. Blue-Green: Two identical envs, switch traffic
2. Rolling: Gradually replace old instances
3. Canary: Route small % traffic to new version first
*/

// GitHub Actions Example (.github/workflows/deploy.yml)
/*
name: CI/CD Pipeline
on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run lint
      - run: npm test
  
  deploy:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    steps:
      - uses: actions/checkout@v4
      - run: docker build -t myapp .
      - run: docker push registry/myapp:latest
      # Deploy to cloud...
*/

// ============================================
// Q20. AWS vs Azure vs GCP - Basic Services Comparison?
// ============================================
/*
| Service Type    | AWS                | Azure                 | GCP                    |
|-----------------|--------------------|-----------------------|------------------------|
| Compute         | EC2, Lambda        | VM, Azure Functions   | Compute Engine, Cloud Fn|
| Storage         | S3                 | Blob Storage          | Cloud Storage          |
| Database        | RDS, DynamoDB      | Azure SQL, CosmosDB   | Cloud SQL, Firestore   |
| Container       | ECS, EKS           | AKS                   | GKE                    |
| Serverless      | Lambda             | Azure Functions       | Cloud Functions        |
| CDN             | CloudFront         | Azure CDN             | Cloud CDN              |
| Message Queue   | SQS, SNS          | Service Bus           | Pub/Sub                |
| Auth            | Cognito            | Azure AD B2C          | Firebase Auth          |

Common Cloud Architecture (for Full Stack):
- Frontend: S3 + CloudFront (static hosting)
- Backend: ECS/Lambda (containerized or serverless)
- Database: RDS PostgreSQL (managed)
- Cache: ElastiCache Redis
- Queue: SQS for async tasks
- Storage: S3 for file uploads
- CI/CD: CodePipeline or GitHub Actions
*/


// ╔══════════════════════════════════════════════════════╗
// ║  SECTION 6: SYSTEM DESIGN & ARCHITECTURE            ║
// ╚══════════════════════════════════════════════════════╝

// ============================================
// Q21. How would you design a scalable REST API?
// ============================================
/*
Architecture Layers:
1. API Gateway / Load Balancer (Nginx, AWS ALB)
2. Application Layer (Node.js/Express)
3. Cache Layer (Redis)
4. Database Layer (PostgreSQL + Read Replicas)
5. Message Queue (RabbitMQ/SQS for async tasks)

Scalability Techniques:
1. Horizontal Scaling → Multiple server instances behind load balancer
2. Database Read Replicas → Separate read/write traffic
3. Caching → Redis for frequently accessed data
4. Rate Limiting → Protect from abuse
5. Pagination → Don't return 1M records at once
6. Database Connection Pooling → Reuse connections
7. Async Processing → Offload heavy tasks to queue
8. CDN → Cache static assets closer to users

API Design:
- Versioning: /api/v1/...
- Consistent error responses
- Request validation (Joi/Zod)
- Proper HTTP status codes
- Compression (gzip)
- Request ID for tracing
*/

// ============================================
// Q22. Caching Strategies kya hain?
// ============================================
/*
Cache Patterns:
1. Cache-Aside (Lazy Loading):
   - App checks cache first
   - If miss → fetch from DB → store in cache
   - Most common pattern

2. Write-Through:
   - Write to cache AND DB simultaneously
   - Cache always has latest data
   - Slower writes

3. Write-Behind (Write-Back):
   - Write to cache only → async write to DB later
   - Fast writes, risk of data loss

4. Read-Through:
   - Cache itself fetches from DB on miss
   - App only talks to cache

Cache Invalidation (hardest problem in CS):
- TTL (Time To Live) → Auto-expire after time
- Event-based → Invalidate on write/update
- Version-based → Cache key includes version

Redis Use Cases:
- Session storage
- API response caching
- Rate limiting (sliding window)
- Leaderboards (sorted sets)
- Pub/Sub for real-time features
*/

// Cache-Aside Pattern with Redis
const Redis = require('ioredis');
const redis = new Redis();

async function getUser(userId) {
  // Check cache first
  const cached = await redis.get(`user:${userId}`);
  if (cached) return JSON.parse(cached);

  // Cache miss → fetch from DB
  const user = await User.findById(userId);
  
  // Store in cache with TTL (1 hour)
  await redis.setex(`user:${userId}`, 3600, JSON.stringify(user));
  
  return user;
}

// Invalidate on update
async function updateUser(userId, data) {
  const user = await User.findByIdAndUpdate(userId, data, { new: true });
  await redis.del(`user:${userId}`); // Invalidate cache
  return user;
}


// ╔══════════════════════════════════════════════════════╗
// ║  SECTION 7: JAVASCRIPT ADVANCED CONCEPTS            ║
// ╚══════════════════════════════════════════════════════╝

// ============================================
// Q23. Promises, Async/Await, Error Handling?
// ============================================
/*
Promise States:
- Pending → Initial state
- Fulfilled → Operation completed successfully
- Rejected → Operation failed

Promise Methods:
- Promise.all([]) → All must resolve (fail-fast)
- Promise.allSettled([]) → Wait for all, get status of each
- Promise.race([]) → First to settle (resolve or reject)
- Promise.any([]) → First to resolve (ignores rejections)

Error Handling:
- try/catch with async/await
- .catch() with promises
- Global: process.on('unhandledRejection')
*/

// Proper Error Handling Pattern
async function fetchData(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    return await response.json();
  } catch (error) {
    if (error.name === 'AbortError') {
      console.log('Request was cancelled');
    } else if (error instanceof TypeError) {
      console.log('Network error');
    }
    throw error; // Re-throw for caller to handle
  }
}

// Sequential vs Parallel async calls
async function sequential() {
  const user = await fetchUser(1);      // Wait...
  const orders = await fetchOrders(1);   // Then wait...
  return { user, orders };               // SLOW!
}

async function parallel() {
  const [user, orders] = await Promise.all([
    fetchUser(1),
    fetchOrders(1)
  ]);                                    // Both run simultaneously - FAST!
  return { user, orders };
}

// ============================================
// Q24. TypeScript basics - Kya puchh sakte hain?
// ============================================
/*
TypeScript = JavaScript + Static Types

Key Features:
1. Type Safety → Catch errors at compile time
2. Interfaces → Define object shapes
3. Generics → Reusable typed components
4. Enums → Named constants
5. Union/Intersection Types
6. Type Guards → Runtime type checking

Common Interview Points:
- interface vs type (interface = extendable, type = unions/intersections)
- any vs unknown (unknown = type-safe any, must narrow before use)
- Generic functions
- Utility Types: Partial<T>, Required<T>, Pick<T,K>, Omit<T,K>, Record<K,V>
*/

// Interface
interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'user' | 'moderator'; // Union type
  address?: string; // Optional
}

// Generic Function
function getFirst<T>(arr: T[]): T | undefined {
  return arr[0];
}

// Type Guard
function isString(value: unknown): value is string {
  return typeof value === 'string';
}

// Utility Types
type PartialUser = Partial<User>; // All properties optional
type UserSummary = Pick<User, 'id' | 'name'>; // Only id and name
type CreateUser = Omit<User, 'id'>; // Everything except id

// ============================================
// Q25. Closures & Practical Use Cases?
// ============================================
/*
Closure = Function that remembers its outer scope variables
even after the outer function has returned.

Use Cases:
1. Data Privacy (module pattern)
2. Function Factories
3. Memoization
4. Event handlers with state
5. Currying
*/

// Data Privacy
function createCounter() {
  let count = 0; // Private variable
  return {
    increment: () => ++count,
    decrement: () => --count,
    getCount: () => count
  };
}

const counter = createCounter();
counter.increment(); // 1
counter.increment(); // 2
// count variable is NOT accessible from outside

// Memoization with Closure
function memoize(fn) {
  const cache = {};
  return function(...args) {
    const key = JSON.stringify(args);
    if (cache[key] !== undefined) return cache[key];
    cache[key] = fn(...args);
    return cache[key];
  };
}

const expensiveSquare = memoize((n) => {
  console.log('Computing...');
  return n * n;
});
expensiveSquare(5); // Computing... 25
expensiveSquare(5); // 25 (from cache, no "Computing...")


// ╔══════════════════════════════════════════════════════╗
// ║  SECTION 8: ERP & BUSINESS LOGIC (HMG Specific)     ║
// ╚══════════════════════════════════════════════════════╝

// ============================================
// Q26. ERP System kya hai? Customization kaise karte hain?
// ============================================
/*
ERP = Enterprise Resource Planning
- Centralized system for all business processes
- Modules: Finance, HR, Inventory, Sales, Manufacturing, CRM

Popular ERPs:
1. ERPNext (Python/Frappe) - Open source, Indian companies love it
2. Odoo (Python) - Modular, open source + enterprise
3. SAP - Enterprise standard (ABAP/Fiori)
4. Oracle ERP Cloud - Large enterprises
5. Microsoft Dynamics 365 - Azure integrated
6. NetSuite - Cloud-native (SuiteScript/JavaScript)

Customization Approaches:
1. Custom Fields → Add new fields to existing forms
2. Custom Doctypes/Models → New data structures
3. Server Scripts → Backend logic (Python/JS)
4. Client Scripts → Frontend behavior
5. Custom Reports → SQL/Script-based reports
6. Webhooks → Integration with external systems
7. Custom APIs → Expose/consume data

Common Customization Tasks:
- Workflow automation (approval chains)
- Custom print formats (invoices, POs)
- Role-based permissions
- Dashboard/report generation
- Third-party integrations (payment gateways, shipping)
*/

// ============================================
// Q27. ERP Integration Patterns?
// ============================================
/*
Integration Methods:
1. REST APIs → Real-time sync
2. Webhooks → Event-driven (ERP notifies external system)
3. Message Queue → Async, reliable (RabbitMQ/Kafka)
4. ETL/Batch → Scheduled data sync (nightly imports)
5. Middleware/iPaaS → Zapier, MuleSoft, Dell Boomi

Common Integrations:
- Payment Gateway (Razorpay, Stripe, PayPal)
- CRM (Salesforce, HubSpot)
- E-commerce (Shopify, WooCommerce)
- Shipping (Shiprocket, FedEx API)
- Accounting (Tally, QuickBooks)
- Email/SMS (SendGrid, Twilio)

Integration Best Practices:
- Idempotency → Same request processed only once
- Retry mechanism → Exponential backoff
- Error logging → Track failed syncs
- Data validation → Validate before processing
- Rate limiting → Respect API limits
- Audit trail → Log all data changes
*/

// Webhook Handler Example (ERPNext → External System)
app.post('/webhook/erp/order-created', async (req, res) => {
  const { order_id, customer, items, total } = req.body;
  
  // Validate webhook signature
  const signature = req.headers['x-webhook-signature'];
  if (!verifySignature(req.body, signature)) {
    return res.status(401).json({ error: 'Invalid signature' });
  }

  // Idempotency check
  const existing = await ProcessedWebhook.findOne({ orderId: order_id });
  if (existing) return res.status(200).json({ message: 'Already processed' });

  try {
    // Process order (e.g., sync to shipping system)
    await syncToShipping({ order_id, customer, items });
    
    // Record as processed
    await ProcessedWebhook.create({ orderId: order_id, processedAt: new Date() });
    
    res.status(200).json({ success: true });
  } catch (error) {
    // Log for retry
    await FailedWebhook.create({ orderId: order_id, error: error.message });
    res.status(500).json({ error: 'Processing failed' });
  }
});


// ╔══════════════════════════════════════════════════════╗
// ║  SECTION 9: GIT & COLLABORATION                     ║
// ╚══════════════════════════════════════════════════════╝

// ============================================
// Q28. Git Branching Strategy & Common Commands?
// ============================================
/*
Git Flow:
- main/master → Production code
- develop → Integration branch
- feature/* → New features (branch from develop)
- hotfix/* → Emergency production fixes
- release/* → Release preparation

Common Commands:
- git rebase vs merge:
  merge → Creates merge commit, preserves history
  rebase → Linear history, cleaner log (don't rebase shared branches!)

- git stash → Save uncommitted changes temporarily
- git cherry-pick <hash> → Apply specific commit to current branch
- git reset --soft HEAD~1 → Undo last commit, keep changes staged
- git reflog → Recovery tool (find lost commits)

Pull Request Best Practices:
- Small, focused PRs (one feature/fix per PR)
- Descriptive title and description
- Self-review before requesting review
- Address all review comments
- Squash commits before merge (clean history)
*/


// ╔══════════════════════════════════════════════════════╗
// ║  SECTION 10: BEHAVIORAL / HR QUESTIONS              ║
// ╚══════════════════════════════════════════════════════╝

// ============================================
// Q29. Common Behavioral Questions for Full Stack Role
// ============================================
/*
1. "Tell me about yourself" (2-min pitch):
   → Name, current role, years of experience
   → Key technologies (React, Node.js, databases)
   → Notable project/achievement
   → Why interested in this role

2. "Describe a challenging bug you fixed":
   → Situation: Production issue in [system]
   → Task: Users experiencing [problem]
   → Action: Debugged using [tools/approach]
   → Result: Fixed in [time], prevented future occurrence by [improvement]

3. "How do you handle tight deadlines?":
   → Prioritize tasks (critical vs nice-to-have)
   → Communicate early if timeline at risk
   → Break into smaller deliverables
   → Focus on MVP first, iterate later

4. "Experience with code reviews?":
   → Both giving and receiving feedback
   → Focus on correctness, performance, readability
   → Constructive suggestions, not criticism
   → Learn from others' approaches

5. "How do you stay updated with technology?":
   → Follow tech blogs, newsletters
   → Side projects with new tech
   → Open source contributions
   → Tech communities/conferences

6. "Why HMG Technologies?":
   → Interest in ERP/scalable solutions space
   → Full-stack role matches my skills
   → Opportunity to work with diverse tech stack
   → Company's focus on client-centric solutions
*/

// ============================================
// Q30. Questions to ASK the interviewer
// ============================================
/*
Technical:
1. "What does the tech stack look like for current projects?"
2. "Which ERP platform do you work with most?"
3. "How does the team handle deployments? CI/CD process?"
4. "What's the typical team size for a project?"

Culture:
5. "How do you measure developer success/growth?"
6. "What does a typical day look like?"
7. "Any learning/upskilling opportunities?"
8. "Remote/hybrid work policy?"
*/

// ============================================
// END - HMG Technologies Full Stack Developer Interview Prep
// ============================================
/*
QUICK REVISION CHECKLIST:
✅ REST API design & best practices
✅ Microservices architecture & patterns
✅ JWT/OAuth authentication flow
✅ Node.js Event Loop
✅ Express middleware
✅ React hooks, lifecycle, performance
✅ Redux vs Context API
✅ SQL JOINs, Indexing, Normalization
✅ SQL vs NoSQL decision making
✅ Security (OWASP, CORS, XSS, CSRF)
✅ Docker & containerization
✅ CI/CD pipelines
✅ Cloud services (AWS/Azure/GCP)
✅ System design (caching, scaling)
✅ TypeScript basics
✅ ERP customization & integration
✅ Git branching & collaboration
✅ Behavioral questions (STAR method)
*/
