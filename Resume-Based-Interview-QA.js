// ============================================
// RESUME-BASED INTERVIEW QUESTIONS & ANSWERS
// Tailored for: Vikalp Varshney (Senior Software Developer)
// Topics: AI/LangGraph, System Design, FastAPI, Next.js, WebSockets, Stripe, Leadership
// ============================================

// ╔══════════════════════════════════════════╗
// ║  SECTION 1: NEXT.JS & SSR (ADVANCED)    ║
// ╚══════════════════════════════════════════╝

// ============================================
// Q1. SSR vs CSR vs SSG vs ISR - Kab kya use karoge?
// ============================================
/*
| Rendering   | When HTML is generated       | Use Case                        |
|-------------|------------------------------|---------------------------------|
| CSR         | Browser mein (client)        | Dashboards, SPAs, admin panels  |
| SSR         | Every request pe server pe   | SEO-critical, dynamic content   |
| SSG         | Build time pe                | Blog, docs, marketing pages     |
| ISR         | Build + revalidate interval  | E-commerce products, news       |

Next.js Implementation:

CSR → useEffect + fetch in component
SSR → getServerSideProps (runs every request)
SSG → getStaticProps (runs at build time)
ISR → getStaticProps + revalidate: 60 (rebuild after 60 sec)
*/

// SSR - Server Side Rendering
export async function getServerSideProps(context) {
  const res = await fetch("https://api.example.com/data");
  const data = await res.json();
  return { props: { data } }; // passed to page component
}

// SSG - Static Site Generation
export async function getStaticProps() {
  const res = await fetch("https://api.example.com/posts");
  const posts = await res.json();
  return {
    props: { posts },
    revalidate: 60, // ISR: rebuild every 60 seconds
  };
}

// App Router (Next.js 13+) → Server Components by default
// 'use client' directive for client components

// ============================================
// Q2. Next.js App Router vs Pages Router?
// ============================================
/*
| Feature          | Pages Router       | App Router (13+)           |
|------------------|--------------------|----------------------------|
| File system      | pages/             | app/                       |
| Components       | All client         | Server by default          |
| Data fetching    | getServerSideProps | async component + fetch    |
| Layouts          | _app.js, _layout   | layout.js (nested)         |
| Loading UI       | Manual             | loading.js                 |
| Error handling   | _error.js          | error.js (per route)       |

App Router Example:
*/

// app/products/page.js (Server Component - no useState/useEffect)
async function ProductsPage() {
  const res = await fetch("https://api.example.com/products", {
    cache: "no-store", // SSR behavior
    // next: { revalidate: 60 } // ISR behavior
  });
  const products = await res.json();

  return (
    <div>
      {products.map((p) => (
        <div key={p.id}>{p.name}</div>
      ))}
    </div>
  );
}

// ============================================
// Q3. Server Components vs Client Components?
// ============================================
/*
Server Components (default in App Router):
- Render on server only
- Can directly access DB, file system
- Zero JS sent to browser (smaller bundle)
- Cannot use: useState, useEffect, onClick, browser APIs

Client Components ('use client'):
- Render on browser
- Can use hooks, event handlers, browser APIs
- JS sent to browser

Rule: Keep Server Components for data-heavy, Client for interactivity.
Pass server data as props to client components.
*/

// ╔══════════════════════════════════════════╗
// ║  SECTION 2: PYTHON / FASTAPI            ║
// ╚══════════════════════════════════════════╝

// ============================================
// Q4. FastAPI vs Flask vs Django - Kab kya?
// ============================================
/*
| Feature      | FastAPI              | Flask           | Django           |
|--------------|----------------------|-----------------|------------------|
| Speed        | Very Fast (async)    | Moderate        | Moderate         |
| Type safety  | Pydantic models      | No              | Serializers      |
| Async        | Native async/await   | Limited         | Django 4.1+      |
| Auto docs    | Swagger + ReDoc      | No (manual)     | DRF has it       |
| Use case     | APIs, AI pipelines   | Small apps      | Full web apps    |
| Learning     | Easy                 | Very Easy       | Steeper          |

Why FastAPI for AI pipelines?
- Native async → handle multiple AI requests concurrently
- Pydantic → validate complex AI input/output schemas
- Background tasks → queue long-running AI jobs
- WebSocket support → streaming AI responses
*/

// FastAPI Example (Python pseudocode shown in JS comments):
/*
from fastapi import FastAPI, BackgroundTasks
from pydantic import BaseModel

app = FastAPI()

class AIRequest(BaseModel):
    prompt: str
    model: str = "gpt-4"
    max_tokens: int = 1000

class AIResponse(BaseModel):
    result: str
    tokens_used: int

@app.post("/generate", response_model=AIResponse)
async def generate(request: AIRequest, background_tasks: BackgroundTasks):
    result = await call_openai(request.prompt, request.model)
    background_tasks.add_task(log_usage, request, result)
    return AIResponse(result=result.text, tokens_used=result.usage)

# Background task for heavy processing
@app.post("/process-video")
async def process_video(video_id: str, background_tasks: BackgroundTasks):
    background_tasks.add_task(run_video_pipeline, video_id)
    return {"status": "processing", "job_id": video_id}
*/

// ============================================
// Q5. How did you handle queue management for 1000+ jobs/week?
// ============================================
/*
Architecture:
FastAPI → Redis Queue (or Celery) → Worker Processes → S3/DB

Flow:
1. User submits job → FastAPI validates & stores in PostgreSQL (status: "pending")
2. Job pushed to Redis queue (Bull/Celery)
3. Worker picks job → processes (face swap/video gen) → uploads to S3
4. Worker updates PostgreSQL (status: "completed", result_url)
5. User polls or gets webhook notification

Key Decisions:
- Redis Queue for job ordering and priority
- Multiple workers for parallel processing
- Retry mechanism (max 3 retries with exponential backoff)
- Dead letter queue for failed jobs
- Rate limiting per user (credit-based)

Python Celery Example:
*/
/*
from celery import Celery

celery_app = Celery('tasks', broker='redis://localhost:6379/0')

@celery_app.task(bind=True, max_retries=3)
def process_face_swap(self, job_id, image_url, target_face_url):
    try:
        result = run_face_swap_model(image_url, target_face_url)
        upload_to_s3(result, f"results/{job_id}.png")
        update_job_status(job_id, "completed")
    except Exception as exc:
        self.retry(exc=exc, countdown=2 ** self.request.retries)
*/

// ============================================
// Q6. async/await in Python vs JavaScript?
// ============================================
/*
JavaScript:
- Event loop based (single thread, non-blocking)
- setTimeout, Promises are async by default
- await pauses current function, not the thread

Python:
- asyncio event loop (single thread for I/O)
- Need explicit async def and await
- asyncio.gather() for parallel async tasks
- uvicorn runs the async event loop for FastAPI

Key Difference:
JS → Everything is async by nature (callbacks everywhere)
Python → Sync by default, must explicitly use async

Python asyncio.gather = JavaScript Promise.all:
*/
/*
# Python
import asyncio

async def fetch_user(user_id):
    # async DB call
    return await db.get_user(user_id)

async def fetch_orders(user_id):
    return await db.get_orders(user_id)

# Parallel execution (like Promise.all)
async def get_dashboard(user_id):
    user, orders = await asyncio.gather(
        fetch_user(user_id),
        fetch_orders(user_id)
    )
    return {"user": user, "orders": orders}
*/

// ╔══════════════════════════════════════════╗
// ║  SECTION 3: AI/ML - LangGraph, RAG      ║
// ╚══════════════════════════════════════════╝

// ============================================
// Q7. What is LangGraph? How is it different from LangChain?
// ============================================
/*
LangChain:
- Library for building LLM applications
- Chains: sequential operations (prompt → LLM → parser)
- Agents: LLM decides which tool to use
- Good for: simple chains, one-shot tasks

LangGraph:
- Built ON TOP of LangChain
- Graph-based workflow orchestration (nodes + edges)
- Stateful: maintains conversation state across steps
- Cycles allowed: agents can loop, retry, self-correct
- Multi-agent: multiple agents collaborating in a graph
- Good for: complex workflows, multi-step reasoning, agentic systems

When to use what:
- Simple Q&A chatbot → LangChain
- Multi-step code generation with review/fix cycles → LangGraph
- Single tool-calling agent → LangChain Agent
- Multiple agents collaborating → LangGraph

LangGraph Architecture (Rofy AI example):
*/
/*
from langgraph.graph import StateGraph, END
from langchain_openai import ChatOpenAI

# Define state
class AgentState(TypedDict):
    messages: list
    code: str
    review_feedback: str
    iteration: int

# Define nodes (agents)
def planner_agent(state):
    """Plans the code structure from requirements"""
    response = llm.invoke(state["messages"])
    return {"code_plan": response.content}

def coder_agent(state):
    """Generates code based on plan"""
    code = llm.invoke(f"Generate code for: {state['code_plan']}")
    return {"code": code.content}

def reviewer_agent(state):
    """Reviews code for bugs and improvements"""
    review = llm.invoke(f"Review this code: {state['code']}")
    return {"review_feedback": review.content, "iteration": state["iteration"] + 1}

def should_continue(state):
    """Conditional edge: continue fixing or finish"""
    if "LGTM" in state["review_feedback"] or state["iteration"] >= 3:
        return "end"
    return "fix"

# Build graph
workflow = StateGraph(AgentState)
workflow.add_node("planner", planner_agent)
workflow.add_node("coder", coder_agent)
workflow.add_node("reviewer", reviewer_agent)

workflow.add_edge("planner", "coder")
workflow.add_edge("coder", "reviewer")
workflow.add_conditional_edges("reviewer", should_continue, {
    "fix": "coder",      # Loop back to fix
    "end": END           # Finish
})

workflow.set_entry_point("planner")
app = workflow.compile()
*/

// ============================================
// Q8. What is RAG (Retrieval Augmented Generation)?
// ============================================
/*
Problem: LLMs have knowledge cutoff, hallucinate, don't know your data.
Solution: RAG = Retrieve relevant docs → Augment prompt → Generate answer.

RAG Pipeline:
1. INDEXING (one-time):
   - Load documents (PDF, code, docs)
   - Split into chunks (500-1000 tokens)
   - Generate embeddings (OpenAI text-embedding-3-small)
   - Store in vector database (Pinecone, ChromaDB, Weaviate)

2. RETRIEVAL (per query):
   - Convert user query to embedding
   - Find top-K similar chunks (cosine similarity)
   - Return relevant context

3. GENERATION:
   - Combine: system prompt + retrieved context + user query
   - Send to LLM → get grounded answer

Chunking Strategies:
- Fixed size: 500 tokens with 50 token overlap
- Recursive: split by paragraphs → sentences → words
- Semantic: split by meaning (using embeddings)
- Code: split by functions/classes

My Implementation (Rofy AI):
- Indexed 100K+ tokens of project context
- Used persistent memory for conversation history
- Iterative reasoning: if first retrieval insufficient, re-query with refined terms
- Result: 35% better requirement interpretation
*/
/*
# Python RAG example
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain_openai import OpenAIEmbeddings
from langchain_community.vectorstores import Chroma

# 1. Load & chunk
text_splitter = RecursiveCharacterTextSplitter(
    chunk_size=1000,
    chunk_overlap=200
)
chunks = text_splitter.split_documents(documents)

# 2. Embed & store
embeddings = OpenAIEmbeddings(model="text-embedding-3-small")
vectorstore = Chroma.from_documents(chunks, embeddings)

# 3. Retrieve & generate
retriever = vectorstore.as_retriever(search_kwargs={"k": 5})
relevant_docs = retriever.invoke("How to implement authentication?")

prompt = f"""Context: {relevant_docs}
Question: How to implement authentication?
Answer based ONLY on the context above."""

response = llm.invoke(prompt)
*/

// ============================================
// Q9. What is Tool Calling / Function Calling?
// ============================================
/*
LLM decides WHICH tool/function to call and WITH WHAT arguments.
The LLM doesn't execute the tool — it returns structured JSON, you execute it.

Flow:
1. User: "What's the weather in Delhi?"
2. LLM: { "tool": "get_weather", "args": { "city": "Delhi" } }
3. Your code: executes get_weather("Delhi") → "32°C, Sunny"
4. LLM: "The weather in Delhi is 32°C and Sunny."

OpenAI Function Calling:
*/
/*
import openai

tools = [
    {
        "type": "function",
        "function": {
            "name": "search_database",
            "description": "Search product database",
            "parameters": {
                "type": "object",
                "properties": {
                    "query": {"type": "string", "description": "Search query"},
                    "category": {"type": "string", "enum": ["electronics", "clothing"]}
                },
                "required": ["query"]
            }
        }
    }
]

response = openai.chat.completions.create(
    model="gpt-4",
    messages=[{"role": "user", "content": "Find me a laptop under 50k"}],
    tools=tools,
    tool_choice="auto"
)

# LLM returns: tool_calls[0].function.name = "search_database"
#              tool_calls[0].function.arguments = '{"query": "laptop", "category": "electronics"}'
*/

// ============================================
// Q10. Multi-Agent System Design (Rofy AI)?
// ============================================
/*
Architecture of Rofy AI (Agentic Coding Platform):

┌──────────────────────────────────────────────────┐
│                 USER REQUEST                       │
│  "Build a todo app with auth and MongoDB"         │
└───────────────────────┬──────────────────────────┘
                        │
                        ▼
┌──────────────────────────────────────────────────┐
│           ORCHESTRATOR AGENT                      │
│  - Breaks down task into subtasks                │
│  - Maintains global state                        │
│  - Decides which agent to call next              │
└───────────────────────┬──────────────────────────┘
                        │
        ┌───────────────┼───────────────┐
        ▼               ▼               ▼
┌──────────────┐ ┌──────────────┐ ┌──────────────┐
│ PLANNER      │ │ CODER        │ │ REVIEWER     │
│ - Analyzes   │ │ - Generates  │ │ - Tests      │
│   requirements│ │   code       │ │ - Reviews    │
│ - Creates    │ │ - Uses tools │ │ - Suggests   │
│   file plan  │ │   (file I/O) │ │   fixes      │
└──────────────┘ └──────────────┘ └──────────────┘
                        │
                        ▼
┌──────────────────────────────────────────────────┐
│           PERSISTENT MEMORY                       │
│  - Conversation history (100K+ tokens)           │
│  - Project context (RAG indexed)                 │
│  - Previous decisions & code generated           │
└──────────────────────────────────────────────────┘

Key Design Decisions:
1. State Management: Each agent reads/writes to shared state graph
2. Error Recovery: If coder generates buggy code → reviewer catches → loops back
3. Memory: Long-term memory for multi-session projects
4. Tool Calling: File system, terminal, browser, API calls
5. Human-in-the-loop: User can approve/reject at checkpoints
*/

// ╔══════════════════════════════════════════╗
// ║  SECTION 4: SYSTEM DESIGN               ║
// ╚══════════════════════════════════════════╝

// ============================================
// Q11. Design a Video Processing Pipeline (ReelUp AI)
// ============================================
/*
Requirements:
- Process face swap, enhancement, video generation
- Handle 1000+ jobs/week
- 99.9% reliability
- Users can track job status

Architecture:
┌─────────┐     ┌──────────┐     ┌─────────────┐     ┌─────────┐
│  Client  │────▶│  FastAPI  │────▶│  Redis Queue │────▶│ Workers │
│ (Next.js)│◀────│  Server   │     │  (Priority)  │     │ (GPU)   │
└─────────┘     └──────────┘     └─────────────┘     └────┬────┘
                      │                                      │
                      ▼                                      ▼
               ┌──────────┐                           ┌──────────┐
               │PostgreSQL │                           │  AWS S3  │
               │(job state)│                           │ (results)│
               └──────────┘                           └──────────┘

API Design:
POST /api/jobs          → Create job (returns job_id)
GET  /api/jobs/:id      → Get job status & result
GET  /api/jobs?user_id  → List user's jobs
DELETE /api/jobs/:id    → Cancel pending job

Job States: pending → processing → completed / failed

Reliability Strategies:
1. Idempotency: Each job has unique ID, retry-safe
2. Dead Letter Queue: Failed jobs after 3 retries → manual review
3. Health checks: Workers report heartbeat every 30s
4. Graceful shutdown: Finish current job before scaling down
5. Result caching: Duplicate requests return cached result

Scaling:
- Horizontal: Add more workers for peak load
- Priority queues: Premium users get faster processing
- Auto-scaling: Based on queue depth (AWS ECS/Kubernetes)
*/

// ============================================
// Q12. Design a Credit-Based Billing System (Stripe)
// ============================================
/*
Requirements:
- Users buy credit packs or subscribe for monthly credits
- Different operations cost different credits
- Track usage, prevent overspending
- Handle subscription lifecycle

Database Schema:
users: { id, email, stripe_customer_id, credits_balance }
transactions: { id, user_id, type, credits, amount, stripe_payment_id, created_at }
subscriptions: { id, user_id, stripe_sub_id, plan, status, current_period_end }
usage_logs: { id, user_id, operation, credits_used, job_id, created_at }

Credit Costs:
- Face swap: 5 credits
- Video enhancement: 10 credits
- Video generation: 20 credits

Flow:
1. User subscribes → Stripe webhook (invoice.paid) → Add monthly credits
2. User triggers job → Check balance → Deduct credits → Process job
3. If insufficient → Return 402, prompt to buy more
4. Stripe webhook handles: payment success/failure, subscription changes

Webhook Handling (Critical):
*/
/*
# Python - Stripe webhook handler
@app.post("/webhook/stripe")
async def stripe_webhook(request: Request):
    payload = await request.body()
    sig = request.headers.get("stripe-signature")
    
    # Verify webhook signature (SECURITY!)
    try:
        event = stripe.Webhook.construct_event(payload, sig, webhook_secret)
    except stripe.error.SignatureVerificationError:
        raise HTTPException(status_code=400)
    
    # Idempotency: Check if event already processed
    if await is_event_processed(event["id"]):
        return {"status": "already_processed"}
    
    if event["type"] == "invoice.paid":
        customer_id = event["data"]["object"]["customer"]
        user = await get_user_by_stripe_id(customer_id)
        await add_credits(user.id, plan_credits[user.plan])
        
    elif event["type"] == "customer.subscription.deleted":
        # Handle cancellation
        await deactivate_subscription(event["data"]["object"]["id"])
    
    await mark_event_processed(event["id"])
    return {"status": "success"}
*/

// ============================================
// Q13. Design a Real-Time Chat/Ticketing System (WebSockets)
// ============================================
/*
Requirements:
- Real-time messages between attendees
- Event updates broadcasted to all participants
- Handle 1000+ concurrent connections
- Message persistence

Architecture:
┌──────────┐  WebSocket  ┌──────────────┐  Pub/Sub  ┌─────────┐
│  Client  │◄───────────▶│  WS Server   │◄─────────▶│  Redis   │
│ (React)  │             │  (Node/Python)│           │ Pub/Sub  │
└──────────┘             └──────────────┘           └─────────┘
                               │                         │
                               ▼                         ▼
                         ┌──────────┐             ┌──────────┐
                         │ PostgreSQL│             │ Multiple │
                         │ (messages)│             │ Servers  │
                         └──────────┘             └──────────┘

WebSocket Implementation (Node.js):
*/

// Server-side WebSocket (Node.js)
const WebSocket = require("ws");
const wss = new WebSocket.Server({ port: 8080 });

const rooms = new Map(); // eventId → Set of connections

wss.on("connection", (ws, req) => {
  const eventId = req.url.split("/")[1]; // /event123

  // Join room
  if (!rooms.has(eventId)) rooms.set(eventId, new Set());
  rooms.get(eventId).add(ws);

  ws.on("message", (data) => {
    const message = JSON.parse(data);

    // Broadcast to all in room
    rooms.get(eventId).forEach((client) => {
      if (client !== ws && client.readyState === WebSocket.OPEN) {
        client.send(JSON.stringify(message));
      }
    });

    // Persist to DB
    saveMessage(eventId, message);
  });

  ws.on("close", () => {
    rooms.get(eventId)?.delete(ws);
  });
});

// Client-side React Hook
function useWebSocket(eventId) {
  const [messages, setMessages] = useState([]);
  const wsRef = useRef(null);

  useEffect(() => {
    const ws = new WebSocket(`wss://api.example.com/${eventId}`);
    wsRef.current = ws;

    ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      setMessages((prev) => [...prev, msg]);
    };

    ws.onclose = () => {
      // Reconnect logic with exponential backoff
      setTimeout(() => reconnect(), 1000);
    };

    return () => ws.close();
  }, [eventId]);

  const sendMessage = (text) => {
    wsRef.current?.send(JSON.stringify({ text, timestamp: Date.now() }));
  };

  return { messages, sendMessage };
}

// ============================================
// Q14. Microservices vs Monolith?
// ============================================
/*
| Aspect         | Monolith                  | Microservices              |
|----------------|---------------------------|----------------------------|
| Deployment     | Single unit               | Independent services       |
| Scaling        | Scale entire app          | Scale specific services    |
| Tech stack     | One stack                 | Different per service      |
| Communication  | Function calls            | HTTP/gRPC/Message Queue    |
| Complexity     | Simple initially          | Complex (networking, etc.) |
| Team           | Single team               | Multiple teams             |
| Failure        | One bug → all down        | Isolated failures          |
| DB             | Shared database           | Database per service       |

When to choose Microservices:
- Team size > 10 engineers
- Services have very different scaling needs
- Need independent deployments
- Different tech requirements per service

When to stay Monolith:
- Small team (< 5)
- Early stage startup (speed > architecture)
- Tightly coupled domains
- Simple application

ReelUp example: Microservice-ish
- API Gateway (Next.js)
- AI Processing Service (Python/FastAPI)
- Billing Service (Stripe integration)
- Media Storage Service (S3)
- Communication via Redis queues + REST
*/

// ╔══════════════════════════════════════════╗
// ║  SECTION 5: CHROME EXTENSION (Hipster)  ║
// ╚══════════════════════════════════════════╝

// ============================================
// Q15. Chrome Extension Architecture with React?
// ============================================
/*
Chrome Extension Parts:
1. Manifest (manifest.json) - permissions, scripts, icons
2. Background Script (Service Worker) - always running, handles events
3. Content Script - injected into web pages, accesses DOM
4. Popup - small UI when clicking extension icon
5. Options Page - settings page

Communication:
Popup ←→ Background: chrome.runtime.sendMessage
Content ←→ Background: chrome.runtime.sendMessage
Background → Content: chrome.tabs.sendMessage

React in Extension:
- Popup rendered with React (separate build entry)
- Content script can inject React root into page DOM
- Use Webpack/Vite with multiple entry points
*/

// manifest.json (V3)
const manifest = {
  manifest_version: 3,
  name: "My Extension",
  version: "1.0",
  permissions: ["activeTab", "storage", "tabs"],
  background: {
    service_worker: "background.js",
  },
  content_scripts: [
    {
      matches: ["<all_urls>"],
      js: ["content.js"],
    },
  ],
  action: {
    default_popup: "popup.html", // React renders here
  },
};

// Background Script (Service Worker)
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "FETCH_DATA") {
    fetch(message.url)
      .then((res) => res.json())
      .then((data) => sendResponse({ success: true, data }))
      .catch((err) => sendResponse({ success: false, error: err.message }));
    return true; // Keep channel open for async response
  }
});

// Content Script → communicate with background
function contentScript() {
  chrome.runtime.sendMessage(
    { type: "FETCH_DATA", url: "https://api.example.com/data" },
    (response) => {
      if (response.success) {
        // Inject data into page DOM
        document.getElementById("app").textContent = response.data;
      }
    },
  );
}

// React Popup Component
function PopupApp() {
  const [data, setData] = useState(null);

  useEffect(() => {
    chrome.storage.local.get(["userData"], (result) => {
      setData(result.userData);
    });
  }, []);

  const handleAction = () => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      chrome.tabs.sendMessage(tabs[0].id, { type: "DO_ACTION" });
    });
  };

  return (
    <div>
      <h1>Extension Popup</h1>
      <button onClick={handleAction}>Execute</button>
    </div>
  );
}

// ╔══════════════════════════════════════════╗
// ║  SECTION 6: WEBSOCKET & REAL-TIME       ║
// ╚══════════════════════════════════════════╝

// ============================================
// Q16. WebSocket vs HTTP Polling vs SSE?
// ============================================
/*
| Feature        | HTTP Polling      | SSE (Server-Sent)  | WebSocket         |
|----------------|-------------------|--------------------|-------------------|
| Direction      | Client → Server   | Server → Client    | Bidirectional     |
| Connection     | New each request  | Persistent (one-way)| Persistent        |
| Overhead       | High (headers)    | Low                | Very Low          |
| Use case       | Simple updates    | Notifications, feeds| Chat, gaming      |
| Protocol       | HTTP              | HTTP               | WS (upgraded HTTP)|
| Browser support| All               | All (except IE)    | All modern        |

WebSocket Handshake:
1. Client sends HTTP Upgrade request
2. Server responds with 101 Switching Protocols
3. Full-duplex connection established
4. Both sides can send/receive anytime

When I used WebSocket (Hipster ticketing):
- Real-time ticket updates for attendees
- Live Q&A during events
- Instant notifications
- Result: 40% better engagement
*/

// ============================================
// Q17. How to handle WebSocket reconnection?
// ============================================

class ReconnectingWebSocket {
  constructor(url, options = {}) {
    this.url = url;
    this.maxRetries = options.maxRetries || 10;
    this.retryCount = 0;
    this.baseDelay = 1000;
    this.listeners = new Map();
    this.connect();
  }

  connect() {
    this.ws = new WebSocket(this.url);

    this.ws.onopen = () => {
      console.log("Connected");
      this.retryCount = 0; // Reset on successful connection
      this.emit("open");
    };

    this.ws.onmessage = (event) => {
      this.emit("message", JSON.parse(event.data));
    };

    this.ws.onclose = () => {
      if (this.retryCount < this.maxRetries) {
        // Exponential backoff with jitter
        const delay =
          this.baseDelay * Math.pow(2, this.retryCount) + Math.random() * 1000;
        this.retryCount++;
        console.log(`Reconnecting in ${delay}ms (attempt ${this.retryCount})`);
        setTimeout(() => this.connect(), delay);
      }
    };

    this.ws.onerror = (err) => {
      console.error("WebSocket error:", err);
      this.ws.close();
    };
  }

  send(data) {
    if (this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(data));
    }
  }

  on(event, callback) {
    if (!this.listeners.has(event)) this.listeners.set(event, []);
    this.listeners.get(event).push(callback);
  }

  emit(event, data) {
    this.listeners.get(event)?.forEach((cb) => cb(data));
  }
}

// ╔══════════════════════════════════════════╗
// ║  SECTION 7: STRIPE BILLING              ║
// ╚══════════════════════════════════════════╝

// ============================================
// Q18. How did you implement Stripe billing?
// ============================================
/*
Architecture:
1. Frontend: Stripe.js + Elements (card input)
2. Backend: Stripe SDK (stripe-node or stripe-python)
3. Webhooks: Handle async events from Stripe

Flow - Subscription:
1. User selects plan → Frontend creates Checkout Session
2. Stripe hosts payment page (secure)
3. On success → Stripe fires webhook (checkout.session.completed)
4. Backend activates subscription, adds credits

Flow - One-time credit purchase:
1. User clicks "Buy 100 credits" → Create PaymentIntent
2. Frontend confirms payment with card
3. Webhook (payment_intent.succeeded) → Add credits

Important Webhook Events:
- checkout.session.completed → New subscription
- invoice.paid → Recurring payment success
- invoice.payment_failed → Payment failed, notify user
- customer.subscription.updated → Plan changed
- customer.subscription.deleted → Cancelled

Security:
- Always verify webhook signatures
- Use idempotency keys for retries
- Never trust client-side for credits (server validates)
*/

// Stripe Checkout (Next.js API Route)
// pages/api/create-checkout.js
async function createCheckout(req, res) {
  const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);

  const session = await stripe.checkout.sessions.create({
    customer: req.user.stripeCustomerId,
    payment_method_types: ["card"],
    line_items: [
      {
        price: "price_monthly_pro", // Stripe Price ID
        quantity: 1,
      },
    ],
    mode: "subscription",
    success_url: `${process.env.DOMAIN}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.DOMAIN}/pricing`,
    metadata: {
      userId: req.user.id,
    },
  });

  res.json({ url: session.url });
}

// Webhook handler
async function handleWebhook(req, res) {
  const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);
  const sig = req.headers["stripe-signature"];

  let event;
  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET,
    );
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  switch (event.type) {
    case "invoice.paid":
      const invoice = event.data.object;
      await addMonthlyCredits(invoice.customer);
      break;
    case "customer.subscription.deleted":
      await deactivateUser(event.data.object.customer);
      break;
  }

  res.json({ received: true });
}

// ╔══════════════════════════════════════════╗
// ║  SECTION 8: DATABASE & CACHING          ║
// ╚══════════════════════════════════════════╝

// ============================================
// Q19. PostgreSQL vs MongoDB - Kab kya?
// ============================================
/*
| Feature        | PostgreSQL           | MongoDB               |
|----------------|----------------------|-----------------------|
| Type           | Relational (SQL)     | Document (NoSQL)      |
| Schema         | Fixed, strict        | Flexible, dynamic     |
| Joins          | Native (efficient)   | $lookup (expensive)   |
| Transactions   | Full ACID            | Multi-doc (since 4.0) |
| Scaling        | Vertical primarily   | Horizontal (sharding) |
| Best for       | Complex relations    | Flexible data, rapid dev|
| Query          | SQL                  | MongoDB Query Language |

Use PostgreSQL when:
- Complex relationships (users → orders → items)
- Need transactions (billing, payments)
- Data integrity is critical
- Reporting & analytics

Use MongoDB when:
- Rapidly changing schema
- Document-like data (logs, content, profiles)
- High write throughput
- Geospatial data
- Embedded/nested objects natural

My usage:
- PostgreSQL: Stripe billing, user accounts, job tracking (need ACID)
- MongoDB: Chat messages, AI conversation history (flexible schema)
*/

// ============================================
// Q20. Redis - Use Cases & Patterns?
// ============================================
/*
Redis = In-memory key-value store (extremely fast, ~1ms reads)

Use Cases in my projects:
1. Caching: API responses, DB query results
2. Session storage: User sessions (instead of JWT)
3. Queue: Job queue (Bull/BullMQ)
4. Pub/Sub: Real-time notifications across servers
5. Rate limiting: API rate limits per user
6. Leaderboard: Sorted sets for rankings

Caching Strategy:
- Cache-aside (Lazy loading):
  1. Check Redis → if found, return
  2. If not, query DB → store in Redis → return
  
- Write-through:
  1. Write to Redis AND DB simultaneously

- TTL (Time to Live): Set expiry to prevent stale data

Rate Limiting Example:
*/

// Rate limiter using Redis (Node.js)
async function rateLimiter(userId, limit, windowSeconds) {
  const key = `rate:${userId}`;
  const current = await redis.incr(key);

  if (current === 1) {
    await redis.expire(key, windowSeconds);
  }

  if (current > limit) {
    throw new Error("Rate limit exceeded");
  }

  return { remaining: limit - current };
}

// Caching pattern
async function getUserWithCache(userId) {
  const cacheKey = `user:${userId}`;

  // 1. Check cache
  const cached = await redis.get(cacheKey);
  if (cached) return JSON.parse(cached);

  // 2. Query DB
  const user = await db.query("SELECT * FROM users WHERE id = $1", [userId]);

  // 3. Store in cache with TTL
  await redis.setex(cacheKey, 3600, JSON.stringify(user)); // 1 hour TTL

  return user;
}

// ╔══════════════════════════════════════════╗
// ║  SECTION 9: AUTHENTICATION & SECURITY   ║
// ╚══════════════════════════════════════════╝

// ============================================
// Q21. JWT vs Session-based Authentication?
// ============================================
/*
| Feature          | JWT (Token)           | Session (Cookie)       |
|------------------|-----------------------|------------------------|
| Storage          | Client (localStorage) | Server (Redis/DB)      |
| Stateless        | Yes                   | No (server stores)     |
| Scalability      | Easy (no server state)| Need shared session store|
| Revocation       | Hard (need blacklist) | Easy (delete session)  |
| Size             | Larger (payload)      | Small (session ID)     |
| XSS risk         | High (localStorage)   | Lower (httpOnly cookie)|
| Best for         | APIs, microservices   | Traditional web apps   |

JWT Structure: header.payload.signature (Base64 encoded)
- Header: { "alg": "HS256", "typ": "JWT" }
- Payload: { "userId": 123, "role": "admin", "exp": 1700000000 }
- Signature: HMAC-SHA256(header + payload, secret)

Best Practice: Store JWT in httpOnly cookie (not localStorage) to prevent XSS.

Token Refresh Flow:
1. Access token: Short-lived (15 min)
2. Refresh token: Long-lived (7 days), stored in httpOnly cookie
3. On 401 → use refresh token to get new access token
4. If refresh expired → re-login
*/

// JWT implementation (Node.js)
const jwt = require("jsonwebtoken");

function generateTokens(user) {
  const accessToken = jwt.sign(
    { userId: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "15m" },
  );

  const refreshToken = jwt.sign(
    { userId: user.id },
    process.env.REFRESH_SECRET,
    { expiresIn: "7d" },
  );

  return { accessToken, refreshToken };
}

// Middleware
function authenticateToken(req, res, next) {
  const token =
    req.cookies.accessToken || req.headers.authorization?.split(" ")[1];

  if (!token) return res.status(401).json({ error: "No token" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    if (err.name === "TokenExpiredError") {
      return res.status(401).json({ error: "Token expired" });
    }
    return res.status(403).json({ error: "Invalid token" });
  }
}

// ============================================
// Q22. OAuth2 Flow - How does Google Login work?
// ============================================
/*
OAuth2 Authorization Code Flow:

1. User clicks "Login with Google"
2. Redirect to Google: /authorize?client_id=X&redirect_uri=Y&scope=email
3. User logs in on Google, grants permission
4. Google redirects back: /callback?code=AUTH_CODE
5. Backend exchanges code for tokens (server-to-server):
   POST /token { code, client_id, client_secret } → { access_token, id_token }
6. Backend fetches user info using access_token
7. Create/find user in DB, generate your own JWT session

Security:
- PKCE (Proof Key for Code Exchange) for SPAs
- state parameter to prevent CSRF
- Never expose client_secret to frontend
*/

// ╔══════════════════════════════════════════╗
// ║  SECTION 10: LEADERSHIP & BEHAVIORAL    ║
// ╚══════════════════════════════════════════╝

// ============================================
// Q23. How did you lead a team of 7 engineers?
// ============================================
/*
Answer Framework (STAR Method):

Situation: At ReelUp Digital, tasked with building AI platform from scratch
            with tight deadline (3 months for MVP)

Task: Lead 7 engineers (3 frontend, 2 backend, 1 AI/ML, 1 DevOps)
      Deliver video processing platform with AI features

Action:
1. Sprint Planning:
   - 2-week sprints with clear deliverables
   - Daily 15-min standups (async for remote team)
   - Used Jira/Linear for task tracking

2. Architecture Decisions:
   - I designed the system architecture (microservices)
   - Tech stack decisions with team input
   - Code review mandatory for all PRs

3. Mentoring:
   - Paired junior devs with seniors
   - Weekly 1-on-1s for growth discussions
   - Shared knowledge docs for AI concepts

4. Conflict Resolution:
   - Two engineers disagreed on state management (Redux vs Zustand)
   - Facilitated discussion, chose based on data (bundle size, team familiarity)
   - Set rule: decisions backed by benchmarks, not opinions

Result:
- Shipped 12+ features on schedule
- Improved onboarding time by 30% (documentation + starter templates)
- Platform serves 500+ users with 99.9% uptime
- Team velocity increased 40% over 3 months
*/

// ============================================
// Q24. Tell me about a challenging bug you fixed
// ============================================
/*
Situation: Production crash - AI pipeline processing was failing silently
           for ~20% of video jobs. No errors in logs.

Investigation:
1. Checked error logs → nothing (jobs marked "processing" but never completing)
2. Added detailed logging → found jobs timing out after 5 minutes
3. Root cause: Memory leak in video processing worker
   - Large video frames stored in memory, not released
   - After ~50 jobs, worker OOM crashed silently

Fix:
1. Immediate: Added memory monitoring + automatic worker restart
2. Proper fix: 
   - Streamed video frames instead of loading all in memory
   - Added explicit garbage collection hints
   - Implemented job timeout with proper error reporting
   - Added health check endpoint for workers

Result:
- Job success rate: 80% → 99.9%
- Worker memory usage: 4GB → 800MB average
- Added monitoring dashboard (Grafana) for early detection

Lesson: Always add observability FIRST. Logs, metrics, health checks.
*/

// ============================================
// Q25. Why are you looking for a new role?
// ============================================
/*
Framework (keep positive):
- Current role gave me great experience in AI/ML and team leadership
- Looking for:
  - Larger scale challenges (millions of users)
  - Stronger engineering culture (more senior engineers to learn from)
  - Work on cutting-edge AI products
  - Better growth opportunities (principal engineer track)

Never say: bad manager, low salary, boring work (even if true)
*/

// ╔══════════════════════════════════════════╗
// ║  SECTION 11: CODING ROUND PATTERNS      ║
// ╚══════════════════════════════════════════╝

// ============================================
// Q26. Implement Promise.all polyfill
// ============================================

function promiseAll(promises) {
  return new Promise((resolve, reject) => {
    if (!Array.isArray(promises)) {
      return reject(new TypeError("Argument must be an array"));
    }

    const results = [];
    let completed = 0;

    if (promises.length === 0) return resolve([]);

    promises.forEach((promise, index) => {
      Promise.resolve(promise)
        .then((value) => {
          results[index] = value; // Maintain order
          completed++;
          if (completed === promises.length) {
            resolve(results);
          }
        })
        .catch(reject); // Fail fast on any rejection
    });
  });
}

// Test
promiseAll([
  Promise.resolve(1),
  Promise.resolve(2),
  new Promise((res) => setTimeout(() => res(3), 100)),
]).then(console.log); // [1, 2, 3]

// ============================================
// Q27. Implement debounce with leading & trailing
// ============================================

function debounceAdvanced(fn, delay, options = {}) {
  let timer;
  let lastArgs;
  const { leading = false, trailing = true } = options;

  return function (...args) {
    const isFirstCall = !timer;
    lastArgs = args;

    clearTimeout(timer);

    if (leading && isFirstCall) {
      fn.apply(this, args);
    }

    timer = setTimeout(() => {
      if (trailing && lastArgs) {
        fn.apply(this, lastArgs);
      }
      timer = null;
      lastArgs = null;
    }, delay);
  };
}

// ============================================
// Q28. Flatten deeply nested array
// ============================================

// Recursive
function flattenDeep(arr) {
  return arr.reduce((acc, val) => {
    return acc.concat(Array.isArray(val) ? flattenDeep(val) : val);
  }, []);
}

// Iterative (stack-based)
function flattenIterative(arr) {
  const stack = [...arr];
  const result = [];

  while (stack.length) {
    const item = stack.pop();
    if (Array.isArray(item)) {
      stack.push(...item);
    } else {
      result.unshift(item);
    }
  }

  return result;
}

console.log(flattenDeep([1, [2, [3, [4]], 5]])); // [1, 2, 3, 4, 5]

// ============================================
// Q29. Implement EventEmitter (Pub/Sub pattern)
// ============================================

class EventEmitter {
  constructor() {
    this.events = new Map();
  }

  on(event, listener) {
    if (!this.events.has(event)) this.events.set(event, []);
    this.events.get(event).push(listener);
    return this; // for chaining
  }

  off(event, listener) {
    const listeners = this.events.get(event);
    if (listeners) {
      this.events.set(
        event,
        listeners.filter((l) => l !== listener),
      );
    }
    return this;
  }

  emit(event, ...args) {
    const listeners = this.events.get(event);
    if (listeners) {
      listeners.forEach((listener) => listener(...args));
    }
    return this;
  }

  once(event, listener) {
    const wrapper = (...args) => {
      listener(...args);
      this.off(event, wrapper);
    };
    return this.on(event, wrapper);
  }
}

// Usage
const emitter = new EventEmitter();
emitter.on("data", (msg) => console.log("Received:", msg));
emitter.emit("data", "Hello!"); // "Received: Hello!"

// ============================================
// Q30. Implement Deep Clone (handling edge cases)
// ============================================

function deepClone(obj, seen = new WeakMap()) {
  // Primitives & null
  if (obj === null || typeof obj !== "object") return obj;

  // Handle circular references
  if (seen.has(obj)) return seen.get(obj);

  // Handle Date
  if (obj instanceof Date) return new Date(obj.getTime());

  // Handle RegExp
  if (obj instanceof RegExp) return new RegExp(obj.source, obj.flags);

  // Handle Map
  if (obj instanceof Map) {
    const mapClone = new Map();
    seen.set(obj, mapClone);
    obj.forEach((val, key) =>
      mapClone.set(deepClone(key, seen), deepClone(val, seen)),
    );
    return mapClone;
  }

  // Handle Set
  if (obj instanceof Set) {
    const setClone = new Set();
    seen.set(obj, setClone);
    obj.forEach((val) => setClone.add(deepClone(val, seen)));
    return setClone;
  }

  // Handle Array & Object
  const clone = Array.isArray(obj) ? [] : {};
  seen.set(obj, clone);

  for (const key of Object.keys(obj)) {
    clone[key] = deepClone(obj[key], seen);
  }

  return clone;
}

// Test with circular reference
const objA = { name: "test" };
objA.self = objA; // circular!
const cloned = deepClone(objA);
console.log(cloned.self === cloned); // true (maintained circular ref)
console.log(cloned === objA); // false (different object)

// ============================================
// Q31. LRU Cache Implementation
// ============================================

class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.cache = new Map(); // Map maintains insertion order
  }

  get(key) {
    if (!this.cache.has(key)) return -1;

    // Move to most recent (delete and re-add)
    const value = this.cache.get(key);
    this.cache.delete(key);
    this.cache.set(key, value);
    return value;
  }

  put(key, value) {
    // If key exists, remove it (will re-add at end)
    if (this.cache.has(key)) {
      this.cache.delete(key);
    }

    // If at capacity, remove least recently used (first item)
    if (this.cache.size >= this.capacity) {
      const firstKey = this.cache.keys().next().value;
      this.cache.delete(firstKey);
    }

    this.cache.set(key, value);
  }
}

// Usage
const cache = new LRUCache(3);
cache.put("a", 1);
cache.put("b", 2);
cache.put("c", 3);
cache.get("a"); // 1 (moves 'a' to most recent)
cache.put("d", 4); // evicts 'b' (least recently used)
console.log(cache.get("b")); // -1 (evicted)

// ============================================
// Q32. Implement throttle with leading & trailing
// ============================================

function throttleAdvanced(fn, limit) {
  let lastFunc;
  let lastRan;

  return function (...args) {
    if (!lastRan) {
      fn.apply(this, args); // Leading call
      lastRan = Date.now();
    } else {
      clearTimeout(lastFunc);
      lastFunc = setTimeout(
        () => {
          if (Date.now() - lastRan >= limit) {
            fn.apply(this, args); // Trailing call
            lastRan = Date.now();
          }
        },
        limit - (Date.now() - lastRan),
      );
    }
  };
}

// ╔══════════════════════════════════════════╗
// ║  SECTION 12: REACT ADVANCED PATTERNS    ║
// ╚══════════════════════════════════════════╝

// ============================================
// Q33. React Performance Optimization Techniques?
// ============================================
/*
1. React.memo() - Skip re-render if props unchanged
2. useMemo() - Memoize expensive computations
3. useCallback() - Memoize function references
4. Code Splitting - React.lazy() + Suspense
5. Virtualization - react-window/react-virtuoso for long lists
6. Key prop - Stable keys for list items
7. Avoid inline objects/functions in JSX
8. useTransition() - Mark updates as non-urgent (React 18)
9. Debounce/Throttle - For frequent updates (search, scroll)
10. Avoid unnecessary state - Derive values instead

Example - Virtualized List:
*/

// Before (renders ALL 10000 items):
function SlowList({ items }) {
  return items.map((item) => <div key={item.id}>{item.name}</div>);
}

// After (renders only visible items):
// import { FixedSizeList } from 'react-window';
function FastList({ items }) {
  const Row = ({ index, style }) => (
    <div style={style}>{items[index].name}</div>
  );

  return (
    <FixedSizeList
      height={600}
      width={400}
      itemCount={items.length}
      itemSize={50}
    >
      {Row}
    </FixedSizeList>
  );
}

// React.memo with custom comparison
const ExpensiveChild = React.memo(
  ({ data, onClick }) => {
    return <div onClick={onClick}>{data.name}</div>;
  },
  (prevProps, nextProps) => {
    // Return true to SKIP re-render
    return prevProps.data.id === nextProps.data.id;
  },
);

// ============================================
// Q34. Redux vs Zustand vs Context API?
// ============================================
/*
| Feature        | Redux Toolkit    | Zustand          | Context API      |
|----------------|------------------|------------------|------------------|
| Boilerplate    | Medium           | Minimal          | Minimal          |
| DevTools       | Excellent        | Good             | React DevTools   |
| Middleware     | Yes (thunk/saga) | Yes              | No               |
| Performance    | Good (selectors) | Great (auto)     | Poor (re-renders)|
| Bundle size    | ~10kb            | ~1kb             | 0 (built-in)    |
| Learning curve | Medium           | Easy             | Easy             |
| Best for       | Large apps       | Medium apps      | Simple state     |

Context API Problem:
- ANY state change re-renders ALL consumers
- No selector mechanism
- No middleware for async

Zustand Example:
*/

// Zustand store (minimal boilerplate)
/*
import { create } from 'zustand'

const useStore = create((set, get) => ({
  credits: 100,
  user: null,
  
  deductCredits: (amount) => set((state) => ({ 
    credits: state.credits - amount 
  })),
  
  fetchUser: async (id) => {
    const user = await fetch(`/api/users/${id}`).then(r => r.json())
    set({ user })
  },
  
  // Selector for derived state
  hasEnoughCredits: (needed) => get().credits >= needed
}))

// Usage in component (only re-renders when credits change)
function CreditDisplay() {
  const credits = useStore((state) => state.credits)
  return <p>Credits: {credits}</p>
}
*/

// ============================================
// Q35. React Error Boundary
// ============================================
/*
Error Boundaries catch JS errors in child component tree.
- Catches: render errors, lifecycle errors, constructor errors
- Does NOT catch: event handlers, async code, SSR, own errors

Still must be class component (no hook equivalent yet).
*/

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    // Log to monitoring service
    console.error("Error caught by boundary:", error, errorInfo);
    // logToService(error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback || <h1>Something went wrong. Please refresh.</h1>
      );
    }
    return this.props.children;
  }
}

// Usage:
// <ErrorBoundary fallback={<ErrorPage />}>
//   <MyComponent />
// </ErrorBoundary>

// ╔══════════════════════════════════════════╗
// ║  SECTION 13: QUICK FIRE ANSWERS         ║
// ╚══════════════════════════════════════════╝

// ============================================
// Q36-50: Rapid Questions (1-2 line answers)
// ============================================
/*
Q36. What is CORS?
A: Cross-Origin Resource Sharing. Browser blocks requests to different origin.
   Fix: Server sends Access-Control-Allow-Origin header.

Q37. What is CSRF? How to prevent?
A: Cross-Site Request Forgery. Attacker tricks user's browser to make requests.
   Fix: CSRF tokens, SameSite cookies, verify Origin header.

Q38. What is XSS? How to prevent?
A: Cross-Site Scripting. Injecting malicious scripts into web pages.
   Fix: Sanitize input, escape output, Content-Security-Policy header, httpOnly cookies.

Q39. What is REST vs GraphQL?
A: REST: Multiple endpoints (/users, /posts), over/under-fetching.
   GraphQL: Single endpoint, client specifies exactly what data it needs.

Q40. What are Web Workers?
A: Run JavaScript in background thread (parallel). No DOM access.
   Use: Heavy computation, image processing, data parsing.

Q41. What is Service Worker?
A: Proxy between browser and network. Enables offline support, push notifications, caching.
   Lifecycle: Install → Activate → Fetch (intercept requests).

Q42. Webpack vs Vite?
A: Webpack: Bundles everything, slower dev (full rebuild). Mature, configurable.
   Vite: ES modules in dev (instant HMR), fast. Rollup for production.

Q43. What is tree-shaking?
A: Eliminating dead/unused code from bundle. Works with ES modules (import/export).
   Requires: ES module syntax, side-effect-free code.

Q44. What is code splitting?
A: Breaking bundle into smaller chunks loaded on demand.
   React: React.lazy() + Suspense. Next.js: automatic per-page splitting.

Q45. Explain Hydration in SSR?
A: Server sends HTML → Browser loads JS → React "hydrates" (attaches event handlers)
   to existing HTML. Makes static HTML interactive.

Q46. What is Reconciliation in React?
A: Process of comparing old and new Virtual DOM trees.
   Uses diffing algorithm: same type → update props, different type → unmount/remount.
   Keys help React identify which items changed in lists.

Q47. What is Fiber in React?
A: React's internal reconciliation engine (React 16+).
   Enables: incremental rendering, pause/resume work, priorities.
   Splits work into units (fibers), can yield to browser for smooth UI.

Q48. What is Concurrent Mode (React 18)?
A: React can prepare multiple UI states simultaneously.
   Features: useTransition, useDeferredValue, Suspense for data fetching.
   Allows: interrupt rendering, prioritize urgent updates (typing > fetching).

Q49. What is the difference between controlled and uncontrolled components?
A: Controlled: React state is single source of truth (value + onChange).
   Uncontrolled: DOM handles state, accessed via ref. Use for file inputs.

Q50. Explain the concept of lifting state up?
A: Move shared state to the closest common ancestor.
   Instead of syncing state between siblings, parent holds state and passes down.
   Alternative for deep trees: Context API or state management library.
*/

// ╔══════════════════════════════════════════╗
// ║  FINAL TIPS FOR INTERVIEW               ║
// ╚══════════════════════════════════════════╝
/*
1. STAR Method for behavioral: Situation, Task, Action, Result
2. Always mention NUMBERS: "40% improvement", "500+ users", "7 engineers"
3. Ask clarifying questions before jumping to solution
4. Think out loud during coding rounds
5. For system design: Start with requirements → High-level → Deep dive → Trade-offs
6. Keep answers concise (2-3 minutes max per question)
7. Relate answers to YOUR experience (from resume)
8. Prepare 2-3 questions to ask interviewer:
   - "What's the team structure?"
   - "What's the biggest technical challenge right now?"
   - "How do you measure engineering success?"
*/
