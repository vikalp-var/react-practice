// ============================================
// REACTJS INTERVIEW QUESTIONS & ANSWERS
// 30-Minute Interview Prep
// ============================================

// ============================================
// 1. What is React? Why use it?
// ============================================
/*
React is a JavaScript library for building user interfaces (by Meta/Facebook).

Key Features:
- Component-based architecture (reusable UI pieces)
- Virtual DOM (efficient updates, diffing algorithm)
- Declarative UI (describe WHAT, React handles HOW)
- Unidirectional data flow (parent → child via props)
- Large ecosystem (React Router, Redux, Next.js)

Virtual DOM:
- React creates a lightweight copy of the real DOM
- On state change → new Virtual DOM is created
- React "diffs" old vs new Virtual DOM
- Only changed elements are updated in real DOM (reconciliation)
*/

// ============================================
// 2. Functional vs Class Components
// ============================================
/*
| Feature          | Functional             | Class                  |
|------------------|------------------------|------------------------|
| Syntax           | Plain function         | class extends Component|
| State            | useState hook          | this.state             |
| Lifecycle        | useEffect hook         | componentDidMount etc. |
| Performance      | Slightly better        | Slightly heavier       |
| 'this' keyword   | Not needed             | Required (binding)     |

Modern React → Always use Functional Components with Hooks.
*/

// Functional Component
function Greeting({ name }) {
  return <h1>Hello, {name}!</h1>;
}

// Class Component (legacy)
class GreetingClass extends React.Component {
  render() {
    return <h1>Hello, {this.props.name}!</h1>;
  }
}

// ============================================
// 3. useState Hook
// ============================================
/*
- Adds state to functional components
- Returns [currentValue, setterFunction]
- Setter triggers re-render
- Can use callback form for previous state
*/

import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>+1</button>
      {/* Using previous state (safer for async): */}
      <button onClick={() => setCount((prev) => prev + 1)}>+1 (prev)</button>
    </div>
  );
}

// useState with object
const [user, setUser] = useState({ name: "", age: 0 });
// Must spread previous state:
setUser((prev) => ({ ...prev, name: "Vikas" }));

// ============================================
// 4. useEffect Hook
// ============================================
/*
Handles side effects: API calls, subscriptions, DOM manipulation, timers.

useEffect(callback, dependencies)

| Dependencies       | When it runs                    |
|--------------------|---------------------------------|
| No array           | Every render                    |
| []                 | Once on mount (componentDidMount)|
| [dep1, dep2]       | When dep1 or dep2 changes       |

Cleanup function runs:
- Before next effect execution
- On component unmount
*/

import { useEffect } from "react";

function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true; // prevent memory leak

    async function fetchUser() {
      setLoading(true);
      const res = await fetch(`/api/users/${userId}`);
      const data = await res.json();
      if (isMounted) {
        setUser(data);
        setLoading(false);
      }
    }
    fetchUser();

    return () => {
      isMounted = false;
    }; // cleanup
  }, [userId]); // re-runs when userId changes

  if (loading) return <p>Loading...</p>;
  return <p>{user.name}</p>;
}

// Timer with cleanup
useEffect(() => {
  const interval = setInterval(() => console.log("tick"), 1000);
  return () => clearInterval(interval); // cleanup on unmount
}, []);

// ============================================
// 5. useRef Hook
// ============================================
/*
- Persists value across renders WITHOUT causing re-render
- Common uses: DOM access, store previous values, timers

useState → triggers re-render on change
useRef   → does NOT trigger re-render
*/

import { useRef } from "react";

function InputFocus() {
  const inputRef = useRef(null);

  const handleClick = () => {
    inputRef.current.focus(); // direct DOM access
  };

  return (
    <div>
      <input ref={inputRef} />
      <button onClick={handleClick}>Focus Input</button>
    </div>
  );
}

// Store previous value
function usePrevious(value) {
  const ref = useRef();
  useEffect(() => {
    ref.current = value;
  });
  return ref.current;
}

// ============================================
// 6. useMemo vs useCallback
// ============================================
/*
useMemo    → memoizes a COMPUTED VALUE (avoid expensive recalculations)
useCallback → memoizes a FUNCTION REFERENCE (avoid unnecessary re-renders of children)

Both take dependencies array — recompute only when deps change.
*/

import { useMemo, useCallback } from "react";

function ExpensiveComponent({ items, onItemClick }) {
  // useMemo: recalculates only when 'items' changes
  const sortedItems = useMemo(() => {
    return [...items].sort((a, b) => a.price - b.price);
  }, [items]);

  // useCallback: function reference stays same unless 'items' changes
  const handleClick = useCallback(
    (id) => {
      onItemClick(id);
    },
    [onItemClick],
  );

  return sortedItems.map((item) => (
    <div key={item.id} onClick={() => handleClick(item.id)}>
      {item.name}
    </div>
  ));
}

/*
When to use:
- useMemo: expensive calculations, filtering/sorting large arrays
- useCallback: passing callbacks to memoized child components (React.memo)
- Don't overuse! Only when you have actual performance issues.
*/

// ============================================
// 7. Custom Hooks
// ============================================
/*
- Extract reusable logic into a function starting with "use"
- Can use other hooks inside
- Share stateful logic between components
*/

// useFetch - reusable data fetching
function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchData() {
      try {
        setLoading(true);
        const res = await fetch(url, { signal: controller.signal });
        const json = await res.json();
        setData(json);
      } catch (err) {
        if (err.name !== "AbortError") setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchData();

    return () => controller.abort(); // cleanup
  }, [url]);

  return { data, loading, error };
}

// Usage:
// const { data, loading, error } = useFetch("/api/products");

// useDebounce
function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

// useLocalStorage
function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : initialValue;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

// ============================================
// 8. Context API
// ============================================
/*
- Avoids prop drilling (passing props through many levels)
- Create → Provide → Consume
- Good for: theme, auth, language/locale
- NOT a replacement for Redux (no middleware, devtools, complex state)
*/

import { createContext, useContext } from "react";

// Create context
const ThemeContext = createContext("light");

// Provider (wraps component tree)
function App() {
  const [theme, setTheme] = useState("dark");
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <Navbar />
      <Main />
    </ThemeContext.Provider>
  );
}

// Consumer (any nested component)
function Navbar() {
  const { theme, setTheme } = useContext(ThemeContext);
  return (
    <nav className={theme}>
      <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
        Toggle Theme
      </button>
    </nav>
  );
}

// ============================================
// 9. React Router (v6)
// ============================================
/*
Client-side routing — no page reload.
*/

import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useParams,
  useNavigate,
} from "react-router-dom";

function AppRouter() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/user/:id" element={<User />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

// Dynamic params
function User() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div>
      <p>User ID: {id}</p>
      <button onClick={() => navigate("/")}>Go Home</button>
    </div>
  );
}

// ============================================
// 10. Controlled vs Uncontrolled Components
// ============================================
/*
Controlled: React state controls form value (single source of truth)
Uncontrolled: DOM handles form value, accessed via ref

Use Controlled for: validation, conditional rendering, form submission
Use Uncontrolled for: simple forms, file inputs, integrating non-React code
*/

// Controlled
function ControlledForm() {
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(name);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <button type="submit">Submit</button>
    </form>
  );
}

// Uncontrolled
function UncontrolledForm() {
  const inputRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(inputRef.current.value);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input ref={inputRef} defaultValue="" />
      <button type="submit">Submit</button>
    </form>
  );
}

// ============================================
// 11. Keys in React
// ============================================
/*
- Keys help React identify which items changed, added, or removed
- Must be unique among siblings
- NEVER use array index as key (causes bugs with reordering/deletion)
- Use stable unique IDs (from database, uuid)
*/

// BAD — index as key
items.map((item, index) => <li key={index}>{item.name}</li>);

// GOOD — unique id as key
items.map((item) => <li key={item.id}>{item.name}</li>);

/*
Why index is bad:
- If list is reordered, React thinks elements just changed content
- Leads to wrong state association, input field bugs
*/

// ============================================
// 12. React.memo, React.lazy, Suspense
// ============================================

// React.memo — skip re-render if props haven't changed
const ExpensiveChild = React.memo(function ExpensiveChild({ data }) {
  console.log("Rendered!");
  return <div>{data.name}</div>;
});
// Only re-renders when 'data' prop changes (shallow comparison)

// React.lazy + Suspense — code splitting / lazy loading
const LazyComponent = React.lazy(() => import("./HeavyComponent"));

function App() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <LazyComponent />
    </Suspense>
  );
}

// ============================================
// 13. useReducer Hook
// ============================================
/*
Alternative to useState for complex state logic.
Like Redux but local to component.
*/

import { useReducer } from "react";

const initialState = { count: 0 };

function reducer(state, action) {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    case "decrement":
      return { count: state.count - 1 };
    case "reset":
      return initialState;
    default:
      return state;
  }
}

function Counter() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: "increment" })}>+</button>
      <button onClick={() => dispatch({ type: "decrement" })}>-</button>
      <button onClick={() => dispatch({ type: "reset" })}>Reset</button>
    </div>
  );
}

/*
useState vs useReducer:
- useState: simple state (boolean, string, number)
- useReducer: complex state (multiple sub-values, next state depends on previous)
*/

// ============================================
// 14. Props vs State
// ============================================
/*
| Feature    | Props                    | State                      |
|------------|--------------------------|----------------------------|
| Owner      | Parent component         | Current component          |
| Mutable?   | Immutable (read-only)    | Mutable (via setState)     |
| Purpose    | Configure child          | Internal component data    |
| Re-render  | When parent re-renders   | When setState is called    |

"Props go down, Events go up"
*/

// ============================================
// 15. Lifting State Up
// ============================================
/*
When two siblings need to share state:
1. Move state to their common parent
2. Pass state down as props
3. Pass setter function down for updates
*/

function Parent() {
  const [text, setText] = useState("");

  return (
    <div>
      <InputComponent text={text} setText={setText} />
      <DisplayComponent text={text} />
    </div>
  );
}

function InputComponent({ text, setText }) {
  return <input value={text} onChange={(e) => setText(e.target.value)} />;
}

function DisplayComponent({ text }) {
  return <p>You typed: {text}</p>;
}

// ============================================
// 16. Error Boundaries
// ============================================
/*
- Catch JavaScript errors in child component tree
- Display fallback UI instead of crashing
- Only works with CLASS components (no hook equivalent yet)
- Does NOT catch: event handlers, async code, SSR, errors in boundary itself
*/

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("Error:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return <h2>Something went wrong.</h2>;
    }
    return this.props.children;
  }
}

// Usage:
// <ErrorBoundary><MyComponent /></ErrorBoundary>

// ============================================
// 17. Virtual DOM & Reconciliation
// ============================================
/*
How React updates the UI efficiently:

1. State/props change → new Virtual DOM tree created
2. React "diffs" new VDOM vs old VDOM (Reconciliation)
3. Finds minimal changes needed
4. Updates only those parts of real DOM (Commit phase)

Diffing Algorithm rules:
- Different element types → destroy old tree, build new
- Same type → update attributes, recurse on children
- Keys help identify which children moved/changed
*/

// ============================================
// 18. Higher-Order Components (HOC)
// ============================================
/*
A function that takes a component and returns a new enhanced component.
Pattern for reusing component logic (before hooks existed).
*/

function withLoading(WrappedComponent) {
  return function EnhancedComponent({ isLoading, ...props }) {
    if (isLoading) return <p>Loading...</p>;
    return <WrappedComponent {...props} />;
  };
}

// Usage:
const UserListWithLoading = withLoading(UserList);
// <UserListWithLoading isLoading={true} users={[]} />

/*
HOC vs Custom Hooks:
- HOC: older pattern, wraps components, can cause "wrapper hell"
- Custom Hooks: modern, simpler, composable, preferred approach
*/

// ============================================
// 19. State Management: Redux Flow
// ============================================
/*
Redux Data Flow:
  Component → dispatch(action) → Reducer → New State → Re-render

Core Concepts:
- Store: single source of truth (one global state)
- Action: { type: "ADD_TODO", payload: {...} }
- Reducer: pure function (state, action) => newState
- Dispatch: send action to reducer
- Selector: extract data from store

Redux Toolkit (modern):
- createSlice: combines reducer + actions
- configureStore: sets up store with middleware
- useSelector: read state
- useDispatch: dispatch actions
*/

// Redux Toolkit example
import { createSlice, configureStore } from "@reduxjs/toolkit";
import { useSelector, useDispatch } from "react-redux";

const todoSlice = createSlice({
  name: "todos",
  initialState: [],
  reducers: {
    addTodo: (state, action) => {
      state.push(action.payload);
    },
    removeTodo: (state, action) => state.filter((t) => t.id !== action.payload),
    toggleTodo: (state, action) => {
      const todo = state.find((t) => t.id === action.payload);
      if (todo) todo.completed = !todo.completed;
    },
  },
});

const store = configureStore({ reducer: { todos: todoSlice.reducer } });

// In component:
function TodoList() {
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  return todos.map((todo) => (
    <li
      key={todo.id}
      onClick={() => dispatch(todoSlice.actions.toggleTodo(todo.id))}
    >
      {todo.text}
    </li>
  ));
}

// ============================================
// 20. Performance Optimization
// ============================================
/*
1. React.memo() — prevent unnecessary re-renders of child components
2. useMemo() — memoize expensive computations
3. useCallback() — memoize function references
4. Code Splitting — React.lazy + Suspense
5. Virtualization — render only visible items (react-window, react-virtualized)
6. Avoid inline objects/arrays in JSX — creates new reference every render
7. Key prop — proper keys for lists
8. Debounce user input — avoid rapid state updates
9. Lazy loading images — Intersection Observer
10. Avoid unnecessary state — derive values instead of storing
*/

// BAD: inline object creates new reference every render
<Child style={{ color: "red" }} />;

// GOOD: memoize or define outside
const style = useMemo(() => ({ color: "red" }), []);
<Child style={style} />;

// ============================================
// 21. Common Coding Questions in React Interviews
// ============================================

// Q1: Todo App
function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  const addTodo = () => {
    if (!input.trim()) return;
    setTodos([...todos, { id: Date.now(), text: input, done: false }]);
    setInput("");
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  const toggleTodo = (id) => {
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  return (
    <div>
      <input value={input} onChange={(e) => setInput(e.target.value)} />
      <button onClick={addTodo}>Add</button>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <span
              style={{ textDecoration: todo.done ? "line-through" : "none" }}
              onClick={() => toggleTodo(todo.id)}
            >
              {todo.text}
            </span>
            <button onClick={() => deleteTodo(todo.id)}>X</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Q2: Counter with increment, decrement, reset
function CounterApp() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={() => setCount((c) => c + 1)}>+</button>
      <button onClick={() => setCount((c) => c - 1)}>-</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

// Q3: Fetch and display API data
function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  return (
    <ul>
      {users.map((u) => (
        <li key={u.id}>{u.name}</li>
      ))}
    </ul>
  );
}

// ============================================
// 22. React Lifecycle (Hooks equivalent)
// ============================================
/*
Class Lifecycle        →  Hooks Equivalent
-------------------------------------------
componentDidMount      →  useEffect(() => {}, [])
componentDidUpdate     →  useEffect(() => {}, [deps])
componentWillUnmount   →  useEffect(() => { return () => cleanup }, [])
shouldComponentUpdate  →  React.memo()
getDerivedStateFromProps → useState with useEffect
*/

// ============================================
// 23. Fragments, Portals, Strict Mode
// ============================================
/*
Fragments: Group elements without adding extra DOM node
*/
function List() {
  return (
    <>
      <li>Item 1</li>
      <li>Item 2</li>
    </>
  );
}

/*
Portals: Render child outside parent DOM hierarchy (modals, tooltips)
*/
import { createPortal } from "react-dom";
function Modal({ children }) {
  return createPortal(children, document.getElementById("modal-root"));
}

/*
StrictMode: Development tool that highlights potential problems
- Identifies unsafe lifecycles
- Warns about legacy API usage
- Double-invokes functions to detect side effects
*/

// ============================================
// 24. Quick Answer Rapid-Fire
// ============================================
/*
Q: What is JSX?
A: Syntax extension that looks like HTML but compiles to React.createElement() calls.

Q: Can browser read JSX directly?
A: No. Babel transpiles JSX to JavaScript.

Q: What is prop drilling?
A: Passing props through many intermediate components. Fix with Context or state management.

Q: What is StrictMode?
A: Development wrapper that warns about potential issues. Double-renders to find side effects.

Q: Synthetic Events?
A: React wraps native events in SyntheticEvent for cross-browser consistency.
   Event pooling was removed in React 17.

Q: What is the difference between element and component?
A: Element: plain object describing what to render (<div />)
   Component: function/class that returns elements

Q: How to pass data from child to parent?
A: Via callback functions passed as props.
   Parent passes handler → Child calls handler with data.

Q: What are render props?
A: Pattern where a component receives a function as prop that returns JSX.
   <DataProvider render={(data) => <Display data={data} />} />

Q: Difference between React and React DOM?
A: React: core library (components, hooks, state)
   ReactDOM: browser-specific rendering (render, createPortal)

Q: What is hydration?
A: Process where React attaches event listeners to server-rendered HTML
   (used in SSR with Next.js)
*/
