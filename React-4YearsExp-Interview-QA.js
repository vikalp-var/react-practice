// ============================================================
// REACTJS INTERVIEW QUESTIONS & ANSWERS — 4 YEARS EXPERIENCE
// ============================================================

// ============================================================
// 1. What is React Fiber? How is it different from old reconciler?
// ============================================================
/*
React Fiber (React 16+) is a complete rewrite of React's reconciliation engine.

Old Reconciler (Stack):
- Synchronous, could not be interrupted
- Long renders blocked the main thread → UI freezes

Fiber Reconciler:
- Breaks rendering work into small units (fibers)
- Can pause, resume, abort, or reuse work
- Enables Concurrent Mode, Suspense, time-slicing

Fiber Node:
- Each component has a fiber node (linked list structure)
- Contains: type, props, state, effectTag, child, sibling, return

Two Phases:
1. Render Phase (async) — compute changes, can be interrupted
2. Commit Phase (sync)  — apply changes to DOM, cannot be interrupted
*/

// ============================================================
// 2. Concurrent Mode & Concurrent Features
// ============================================================
/*
Concurrent React (React 18+):
- React can work on multiple state updates simultaneously
- Prioritizes urgent updates (user input) over less urgent ones (data fetch)

Key APIs:
- startTransition: mark update as non-urgent (won't block UI)
- useTransition: same + isPending flag
- useDeferredValue: defer expensive re-renders
- Automatic Batching: multiple setState calls batched in async code too
*/

import { startTransition, useTransition, useDeferredValue } from "react";

// useTransition — wrap slow state update
function SearchPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [isPending, startTransition] = useTransition();

  const handleChange = (e) => {
    setQuery(e.target.value); // urgent — update input immediately

    startTransition(() => {
      setResults(filterData(e.target.value)); // non-urgent — can defer
    });
  };

  return (
    <div>
      <input value={query} onChange={handleChange} />
      {isPending && <p>Loading results...</p>}
      <ResultsList results={results} />
    </div>
  );
}

// useDeferredValue — defer expensive child re-render
function App() {
  const [input, setInput] = useState("");
  const deferredInput = useDeferredValue(input); // stale value used for heavy component

  return (
    <div>
      <input value={input} onChange={(e) => setInput(e.target.value)} />
      <HeavyList query={deferredInput} /> {/* re-renders with delay */}
    </div>
  );
}

// Automatic Batching (React 18)
// Before React 18: only batched in event handlers
// React 18: batches in setTimeout, Promises, native events too
setTimeout(() => {
  setCount((c) => c + 1);
  setFlag((f) => !f);
  // Both batched into ONE re-render in React 18
}, 1000);

// ============================================================
// 3. useLayoutEffect vs useEffect
// ============================================================
/*
| Feature         | useEffect              | useLayoutEffect        |
|-----------------|------------------------|------------------------|
| Timing          | After paint (async)    | After DOM update, BEFORE paint (sync) |
| Blocks paint?   | No                     | Yes                    |
| Use case        | API calls, subscriptions | DOM measurements, tooltips positioning |
| SSR             | Works                  | Warning (no DOM on server) |

Rule: Use useEffect by default. Use useLayoutEffect only when you need to
read/mutate DOM before browser paints (e.g., measuring element size, avoiding flicker).
*/

import { useLayoutEffect } from "react";

function Tooltip({ targetRef }) {
  const tooltipRef = useRef(null);

  useLayoutEffect(() => {
    const targetRect = targetRef.current.getBoundingClientRect();
    tooltipRef.current.style.top = `${targetRect.bottom}px`; // no flicker
  }, []);

  return <div ref={tooltipRef} className="tooltip">Tooltip!</div>;
}

// ============================================================
// 4. useImperativeHandle & forwardRef
// ============================================================
/*
forwardRef: pass ref from parent to a child component's DOM node
useImperativeHandle: customize what the parent ref exposes (restrict API)
*/

import { forwardRef, useImperativeHandle } from "react";

const CustomInput = forwardRef(function CustomInput(props, ref) {
  const inputRef = useRef(null);

  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current.focus(),
    clear: () => (inputRef.current.value = ""),
    // Parent cannot access inputRef.current directly — only these methods
  }));

  return <input ref={inputRef} {...props} />;
});

// Parent usage:
function Parent() {
  const inputRef = useRef(null);
  return (
    <div>
      <CustomInput ref={inputRef} />
      <button onClick={() => inputRef.current.focus()}>Focus</button>
      <button onClick={() => inputRef.current.clear()}>Clear</button>
    </div>
  );
}

// ============================================================
// 5. React 18 — new hooks & features
// ============================================================
/*
New in React 18:
1. Concurrent Rendering (opt-in via createRoot)
2. Automatic Batching
3. useTransition / startTransition
4. useDeferredValue
5. useId — generate unique IDs (SSR-safe)
6. useSyncExternalStore — subscribe to external stores
7. useInsertionEffect — for CSS-in-JS libraries (before DOM mutations)

createRoot (replaces ReactDOM.render):
*/

import { createRoot } from "react-dom/client";
const root = createRoot(document.getElementById("root"));
root.render(<App />);

// useId — unique, stable across server + client
import { useId } from "react";
function FormField({ label }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <input id={id} />
    </div>
  );
}

// useSyncExternalStore — subscribe to external (non-React) stores
import { useSyncExternalStore } from "react";
function useOnlineStatus() {
  return useSyncExternalStore(
    (callback) => {
      window.addEventListener("online", callback);
      window.addEventListener("offline", callback);
      return () => {
        window.removeEventListener("online", callback);
        window.removeEventListener("offline", callback);
      };
    },
    () => navigator.onLine,   // client snapshot
    () => true                // server snapshot
  );
}

// ============================================================
// 6. Code Splitting & Bundle Optimization
// ============================================================
/*
Strategies:
1. React.lazy + Suspense — route-level / component-level lazy loading
2. Dynamic import() — load modules on demand
3. webpack/Vite chunking — split vendor, feature bundles
4. Tree shaking — remove unused code

Prefetching vs Preloading:
- Prefetch: load when browser is idle (future navigation)
- Preload: load ASAP (needed soon)
*/

// Route-level code splitting
import { lazy, Suspense } from "react";
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Settings = lazy(() => import("./pages/Settings"));

function AppRoutes() {
  return (
    <Suspense fallback={<Spinner />}>
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </Suspense>
  );
}

// Prefetch on hover
function NavLink({ to, label }) {
  const handleMouseEnter = () => {
    import(`./pages/${to}`); // prefetch on hover
  };
  return <a href={to} onMouseEnter={handleMouseEnter}>{label}</a>;
}

// ============================================================
// 7. State Management: Context vs Redux vs Zustand
// ============================================================
/*
| Feature          | Context API         | Redux Toolkit         | Zustand              |
|------------------|---------------------|-----------------------|----------------------|
| Boilerplate      | Low                 | Medium                | Very Low             |
| DevTools         | No                  | Yes (Redux DevTools)  | Yes                  |
| Middleware       | No                  | Yes (RTK Query, thunk)| Yes (custom)         |
| Performance      | Re-renders all consumers | Selector-based   | Selector-based       |
| Best for         | Theme, Auth         | Large complex apps    | Medium apps          |

When to use what:
- Context: small, infrequently changing global state (theme, user)
- Redux: large-scale, complex state with middleware needs
- Zustand: simpler syntax, less boilerplate, good for medium apps
*/

// Zustand example
import { create } from "zustand";

const useCartStore = create((set, get) => ({
  items: [],
  total: 0,
  addItem: (item) =>
    set((state) => ({
      items: [...state.items, item],
      total: state.total + item.price,
    })),
  removeItem: (id) =>
    set((state) => ({
      items: state.items.filter((i) => i.id !== id),
      total: state.total - state.items.find((i) => i.id === id)?.price || 0,
    })),
  clearCart: () => set({ items: [], total: 0 }),
}));

// Usage in component:
function Cart() {
  const { items, total, removeItem } = useCartStore();
  return (
    <div>
      {items.map((item) => (
        <div key={item.id}>
          {item.name} - ₹{item.price}
          <button onClick={() => removeItem(item.id)}>Remove</button>
        </div>
      ))}
      <p>Total: ₹{total}</p>
    </div>
  );
}

// ============================================================
// 8. RTK Query — Data Fetching with Redux Toolkit
// ============================================================
/*
RTK Query: built-in data fetching & caching solution in Redux Toolkit.
- Auto caching, background refetching, optimistic updates
- Replaces manual fetch + loading/error state management
*/

import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({ baseUrl: "/api" }),
  tagTypes: ["User", "Post"],
  endpoints: (builder) => ({
    getUsers: builder.query({
      query: () => "/users",
      providesTags: ["User"],
    }),
    getUserById: builder.query({
      query: (id) => `/users/${id}`,
    }),
    createUser: builder.mutation({
      query: (body) => ({ url: "/users", method: "POST", body }),
      invalidatesTags: ["User"], // auto-refetch getUsers after create
    }),
  }),
});

export const { useGetUsersQuery, useGetUserByIdQuery, useCreateUserMutation } = apiSlice;

// In component:
function UserList() {
  const { data: users, isLoading, error } = useGetUsersQuery();
  const [createUser, { isLoading: isCreating }] = useCreateUserMutation();

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error!</p>;

  return (
    <div>
      {users.map((u) => <p key={u.id}>{u.name}</p>)}
      <button onClick={() => createUser({ name: "New User" })}>Add</button>
    </div>
  );
}

// ============================================================
// 9. React Query (TanStack Query)
// ============================================================
/*
TanStack Query: powerful async state management for data fetching.
- Caching, background sync, pagination, infinite scroll
- No Redux needed for server state
*/

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

function Products() {
  const queryClient = useQueryClient();

  // Fetch
  const { data, isLoading, error } = useQuery({
    queryKey: ["products"],
    queryFn: () => fetch("/api/products").then((r) => r.json()),
    staleTime: 5 * 60 * 1000, // consider fresh for 5 min
  });

  // Mutate + Optimistic Update
  const mutation = useMutation({
    mutationFn: (newProduct) =>
      fetch("/api/products", { method: "POST", body: JSON.stringify(newProduct) }),
    onMutate: async (newProduct) => {
      await queryClient.cancelQueries({ queryKey: ["products"] });
      const previous = queryClient.getQueryData(["products"]);
      queryClient.setQueryData(["products"], (old) => [...old, newProduct]); // optimistic
      return { previous };
    },
    onError: (err, newProduct, context) => {
      queryClient.setQueryData(["products"], context.previous); // rollback
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] }); // refetch
    },
  });

  if (isLoading) return <p>Loading...</p>;
  return (
    <div>
      {data.map((p) => <p key={p.id}>{p.name}</p>)}
      <button onClick={() => mutation.mutate({ name: "New Product" })}>Add</button>
    </div>
  );
}

// ============================================================
// 10. Advanced Custom Hooks
// ============================================================

// useIntersectionObserver — lazy loading / infinite scroll
function useIntersectionObserver(ref, options = {}) {
  const [isIntersecting, setIsIntersecting] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setIsIntersecting(entry.isIntersecting);
    }, options);

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, options]);

  return isIntersecting;
}

// useEventListener
function useEventListener(event, handler, element = window) {
  const handlerRef = useRef(handler);
  useLayoutEffect(() => {
    handlerRef.current = handler;
  }, [handler]);

  useEffect(() => {
    const listener = (e) => handlerRef.current(e);
    element.addEventListener(event, listener);
    return () => element.removeEventListener(event, listener);
  }, [event, element]);
}

// usePrevious
function usePrevious(value) {
  const ref = useRef(undefined);
  useEffect(() => {
    ref.current = value;
  });
  return ref.current;
}

// useAsync
function useAsync(asyncFn, deps = []) {
  const [state, setState] = useState({ loading: true, data: null, error: null });

  useEffect(() => {
    let active = true;
    setState({ loading: true, data: null, error: null });
    asyncFn()
      .then((data) => { if (active) setState({ loading: false, data, error: null }); })
      .catch((error) => { if (active) setState({ loading: false, data: null, error }); });
    return () => { active = false; };
  }, deps);

  return state;
}

// ============================================================
// 11. React Patterns — 4 YOE Level
// ============================================================

// --- Compound Components Pattern ---
// Components share state implicitly via Context
const TabContext = createContext(null);

function Tabs({ children, defaultTab }) {
  const [active, setActive] = useState(defaultTab);
  return (
    <TabContext.Provider value={{ active, setActive }}>
      <div>{children}</div>
    </TabContext.Provider>
  );
}
Tabs.List = function TabList({ children }) {
  return <div className="tab-list">{children}</div>;
};
Tabs.Tab = function Tab({ value, children }) {
  const { active, setActive } = useContext(TabContext);
  return (
    <button
      className={active === value ? "active" : ""}
      onClick={() => setActive(value)}
    >
      {children}
    </button>
  );
};
Tabs.Panel = function TabPanel({ value, children }) {
  const { active } = useContext(TabContext);
  return active === value ? <div>{children}</div> : null;
};

// Usage:
// <Tabs defaultTab="home">
//   <Tabs.List>
//     <Tabs.Tab value="home">Home</Tabs.Tab>
//     <Tabs.Tab value="about">About</Tabs.Tab>
//   </Tabs.List>
//   <Tabs.Panel value="home"><HomePage /></Tabs.Panel>
//   <Tabs.Panel value="about"><AboutPage /></Tabs.Panel>
// </Tabs>

// --- Render Props Pattern ---
function MouseTracker({ render }) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  return (
    <div onMouseMove={(e) => setPos({ x: e.clientX, y: e.clientY })}>
      {render(pos)}
    </div>
  );
}
// Usage: <MouseTracker render={({ x, y }) => <p>{x}, {y}</p>} />

// --- Provider Pattern ---
function createCtx(defaultValue) {
  const Ctx = createContext(defaultValue);
  function useCtx() {
    const ctx = useContext(Ctx);
    if (!ctx) throw new Error("useCtx must be inside Provider");
    return ctx;
  }
  return [useCtx, Ctx.Provider];
}
const [useAuth, AuthProvider] = createCtx(null);

// ============================================================
// 12. React + TypeScript Patterns
// ============================================================
/*
Common TypeScript patterns in React interviews:
*/

// Typed props
interface ButtonProps {
  label: string;
  variant?: "primary" | "secondary" | "danger";
  onClick: () => void;
  disabled?: boolean;
  children?: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ label, variant = "primary", onClick, disabled }) => (
  <button className={`btn btn-${variant}`} onClick={onClick} disabled={disabled}>
    {label}
  </button>
);

// Generic component
interface ListProps<T> {
  items: T[];
  renderItem: (item: T) => React.ReactNode;
  keyExtractor: (item: T) => string;
}

function GenericList<T>({ items, renderItem, keyExtractor }: ListProps<T>) {
  return <ul>{items.map((item) => <li key={keyExtractor(item)}>{renderItem(item)}</li>)}</ul>;
}

// Typed custom hook
function useToggle(initial: boolean = false): [boolean, () => void, (val: boolean) => void] {
  const [value, setValue] = useState(initial);
  const toggle = useCallback(() => setValue((v) => !v), []);
  return [value, toggle, setValue];
}

// ============================================================
// 13. Memoization — When and When NOT to use
// ============================================================
/*
When TO use React.memo:
✓ Component re-renders frequently with same props
✓ Component is computationally expensive to render
✓ Component is a pure function of its props

When NOT to use React.memo:
✗ Component almost always receives different props
✗ Component is cheap to render
✗ Premature optimization (adds complexity without benefit)

React.memo with custom comparison:
*/

const UserCard = React.memo(
  function UserCard({ user }) {
    return <div>{user.name} — {user.email}</div>;
  },
  (prevProps, nextProps) => {
    // Return true = skip re-render (props are "equal")
    return prevProps.user.id === nextProps.user.id &&
           prevProps.user.name === nextProps.user.name;
  }
);

// ============================================================
// 14. React Server Components (RSC) — Next.js 13+
// ============================================================
/*
Server Components:
- Render on server, no JS sent to client
- Can directly access databases, file system
- Cannot use hooks, browser APIs, event handlers

Client Components:
- 'use client' directive at top
- Interactive, can use hooks and events

Rules:
- Server Components CAN import Client Components
- Client Components CANNOT import Server Components
- Pass Server Component output as children/props to Client Component

Benefits:
- Zero client-side JS for non-interactive parts
- Faster initial load
- Secure (API keys stay on server)
*/

// Server Component (default in Next.js 13+ app dir)
// app/users/page.tsx
async function UsersPage() {
  const users = await db.query("SELECT * FROM users"); // direct DB access!
  return (
    <div>
      {users.map((u) => <UserCard key={u.id} user={u} />)}
      <AddUserForm /> {/* Client Component for interactivity */}
    </div>
  );
}

// Client Component
"use client";
function AddUserForm() {
  const [name, setName] = useState("");
  // hooks work here
  return <input value={name} onChange={(e) => setName(e.target.value)} />;
}

// ============================================================
// 15. Testing React Components
// ============================================================
/*
Testing stack: Jest + React Testing Library (RTL)

RTL Philosophy: "Test behavior, not implementation"
- Query by role, label, text — not by class/id
- Simulate user interactions
- Assert what user sees
*/

import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

// Unit test
test("Counter increments on click", async () => {
  const user = userEvent.setup();
  render(<Counter />);

  const button = screen.getByRole("button", { name: /increment/i });
  const count = screen.getByText(/count: 0/i);

  await user.click(button);
  expect(screen.getByText(/count: 1/i)).toBeInTheDocument();
});

// Async test — API call
test("UserList renders users from API", async () => {
  global.fetch = jest.fn(() =>
    Promise.resolve({ json: () => Promise.resolve([{ id: 1, name: "Vikas" }]) })
  );

  render(<UserList />);
  expect(screen.getByText(/loading/i)).toBeInTheDocument();

  await waitFor(() => expect(screen.getByText("Vikas")).toBeInTheDocument());
});

// Custom hook test
import { renderHook, act } from "@testing-library/react";
test("useCounter increments", () => {
  const { result } = renderHook(() => useCounter(0));
  act(() => result.current.increment());
  expect(result.current.count).toBe(1);
});

// ============================================================
// 16. Accessibility (a11y) in React
// ============================================================
/*
Key practices:
- Use semantic HTML (<button>, <nav>, <main>, <article>)
- aria-label, aria-labelledby, aria-describedby
- Manage focus after dynamic content changes (modals, dialogs)
- Keyboard navigation support (onKeyDown)
- Color contrast ratios
*/

function Modal({ isOpen, onClose, title, children }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (isOpen) closeRef.current?.focus(); // trap focus in modal
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onKeyDown={(e) => e.key === "Escape" && onClose()}
    >
      <h2 id="modal-title">{title}</h2>
      {children}
      <button ref={closeRef} onClick={onClose} aria-label="Close modal">
        ×
      </button>
    </div>
  );
}

// ============================================================
// 17. Advanced useEffect Patterns
// ============================================================

// Debounced search
function SearchWithDebounce() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  useEffect(() => {
    if (!query) return;
    const timer = setTimeout(async () => {
      const res = await fetch(`/api/search?q=${query}`);
      const data = await res.json();
      setResults(data);
    }, 300);

    return () => clearTimeout(timer); // clears on every keystroke
  }, [query]);

  return (
    <div>
      <input value={query} onChange={(e) => setQuery(e.target.value)} />
      {results.map((r) => <p key={r.id}>{r.name}</p>)}
    </div>
  );
}

// AbortController for cancelling fetch
useEffect(() => {
  const controller = new AbortController();

  fetch("/api/data", { signal: controller.signal })
    .then((r) => r.json())
    .then(setData)
    .catch((err) => {
      if (err.name !== "AbortError") setError(err);
    });

  return () => controller.abort(); // cancel on cleanup
}, []);

// ============================================================
// 18. Performance: Virtualization & Large Lists
// ============================================================
/*
Problem: Rendering 10,000 rows creates 10,000 DOM nodes → slow

Solution: Virtualization — only render visible items

Libraries:
- react-window (lighter)
- react-virtual / @tanstack/virtual (modern)
*/

import { FixedSizeList } from "react-window";

function VirtualList({ items }) {
  const Row = ({ index, style }) => (
    <div style={style}>{items[index].name}</div>
  );

  return (
    <FixedSizeList
      height={500}
      itemCount={items.length}
      itemSize={50}
      width="100%"
    >
      {Row}
    </FixedSizeList>
  );
}

// ============================================================
// 19. Common Interview Coding Challenges (4 YOE Level)
// ============================================================

// Q1: Infinite Scroll
function InfiniteScroll() {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const loaderRef = useRef(null);

  useEffect(() => {
    fetch(`/api/items?page=${page}`)
      .then((r) => r.json())
      .then((data) => {
        setItems((prev) => [...prev, ...data.items]);
        setHasMore(data.hasMore);
      });
  }, [page]);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && hasMore) setPage((p) => p + 1);
    });
    if (loaderRef.current) observer.observe(loaderRef.current);
    return () => observer.disconnect();
  }, [hasMore]);

  return (
    <div>
      {items.map((item) => <div key={item.id}>{item.name}</div>)}
      <div ref={loaderRef}>{hasMore ? "Loading..." : "No more items"}</div>
    </div>
  );
}

// Q2: Debounce Hook
function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debouncedValue;
}

// Q3: Global Toast / Notification System
const ToastContext = createContext(null);

function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = "info") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3000);
  }, []);

  return (
    <ToastContext.Provider value={addToast}>
      {children}
      <div className="toast-container">
        {toasts.map((t) => (
          <div key={t.id} className={`toast toast-${t.type}`}>{t.message}</div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

function useToast() {
  return useContext(ToastContext);
}

// Q4: Drag and Drop (without library)
function DragDropList({ initialItems }) {
  const [items, setItems] = useState(initialItems);
  const dragIndex = useRef(null);

  const handleDragStart = (index) => { dragIndex.current = index; };
  const handleDrop = (dropIndex) => {
    const reordered = [...items];
    const [dragged] = reordered.splice(dragIndex.current, 1);
    reordered.splice(dropIndex, 0, dragged);
    setItems(reordered);
  };

  return (
    <ul>
      {items.map((item, i) => (
        <li
          key={item.id}
          draggable
          onDragStart={() => handleDragStart(i)}
          onDragOver={(e) => e.preventDefault()}
          onDrop={() => handleDrop(i)}
        >
          {item.name}
        </li>
      ))}
    </ul>
  );
}

// ============================================================
// 20. Rapid-Fire Q&A — 4 YOE Level
// ============================================================
/*
Q: What is stale closure in React hooks?
A: When a closure captures an old value of state/prop due to dependency
   not being included in useEffect/useCallback deps array.
   Fix: include the dep, or use useRef for latest value.

Q: Why should useEffect not have async function directly?
A: useEffect callback must return a cleanup function or nothing.
   Async function returns a Promise, not a cleanup. Use IIFE or inner async fn.

Q: What is key prop reconciliation issue?
A: Using array index as key causes React to reuse wrong DOM nodes during
   reorder/delete, leading to stale state in inputs or wrong animations.

Q: What is tearing in React?
A: In Concurrent Mode, a component tree might read different values from
   the same external store (read A, then re-render reads updated B).
   Fix: useSyncExternalStore ensures consistent snapshot.

Q: What is hydration mismatch?
A: When server-rendered HTML doesn't match client's first render.
   Causes: Date.now(), random IDs, browser-only APIs in render.
   Fix: useId hook, conditional rendering, suppressHydrationWarning.

Q: Difference between controlled and uncontrolled forms at scale?
A: Controlled = every keystroke triggers re-render.
   For large forms, use uncontrolled (useRef) or react-hook-form (avoids re-renders).

Q: What is React's batching and when is it not batched?
A: React 17: only batches inside React event handlers.
   React 18: batches everywhere (setTimeout, Promises, native events).
   Opt-out with flushSync() when you need immediate DOM update.

Q: What are React DevTools Profiler use cases?
A: Identify which components re-render, how often, and how long.
   Find unnecessary re-renders, measure commit/render times.

Q: Server State vs Client State?
A: Server State: async data from API (use React Query / RTK Query)
   Client State: UI state (modal open, form input) (use useState / Zustand)
   Keep them separate — don't store server data in Redux.

Q: What is Suspense for data fetching?
A: Component "suspends" while data loads (throws Promise), parent Suspense
   shows fallback. Currently stable with React Query / Next.js RSC.
   Removes need for loading state in every component.

Q: Explain React.createRef vs useRef?
A: createRef: creates a new ref on every render (for class components)
   useRef: persists the same ref object across renders (for function components)

Q: What is the purpose of flushSync?
A: Forces React to flush all state updates synchronously inside callback.
   Use when you need the DOM updated before a subsequent action.
   import { flushSync } from 'react-dom';
   flushSync(() => setState(newVal)); // DOM updated before next line

Q: What is reconciliation key heuristic?
A: React assumes components at same position with same key are same component.
   Changing key forces React to unmount old + mount new (full reset trick).

Q: How to share logic between components without HOC or render props?
A: Custom Hooks — extract stateful logic into a reusable function prefixed with 'use'.
*/
