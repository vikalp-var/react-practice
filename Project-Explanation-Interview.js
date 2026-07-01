// ============================================
// HOW TO EXPLAIN PROJECTS IN INTERVIEW
// Framework: WHAT → WHY → HOW → CHALLENGES → RESULTS
// Time: 3-5 minutes per project
// ============================================

/*
╔══════════════════════════════════════════════════════════════╗
║  GOLDEN RULES FOR PROJECT EXPLANATION                        ║
╠══════════════════════════════════════════════════════════════╣
║ 1. Start with WHAT (1 line) - kya hai ye project             ║
║ 2. Explain WHY (1 line) - problem kya solve kar rahe ho      ║
║ 3. YOUR Role - specifically tumne kya kiya                   ║
║ 4. Tech Architecture - high level design                     ║
║ 5. Key Challenge - ek interesting problem + solution         ║
║ 6. Results with NUMBERS - metrics, impact                    ║
║ 7. What you LEARNED                                          ║
╚══════════════════════════════════════════════════════════════╝
*/

// ╔══════════════════════════════════════════════════════╗
// ║  PROJECT 1: ROFY AI - Agentic AI Coding Agent       ║
// ║  (Most Impressive - Lead with this)                  ║
// ╚══════════════════════════════════════════════════════╝

/*
═══════════════════════════════════════════════════════════
🎤 SCRIPT (What to say in interview):
═══════════════════════════════════════════════════════════

"Rofy AI is an agentic AI coding platform that generates full-stack 
applications from natural language descriptions. Think of it as an AI 
developer that can understand requirements, plan architecture, write code, 
review it, and iterate — all autonomously."

PROBLEM IT SOLVES:
"Developers spend 60-70% time on boilerplate — setting up projects, CRUD 
operations, basic auth, etc. We wanted to automate this so developers 
focus on business logic only."

MY ROLE:
"I was the lead architect. I designed the multi-agent system, built the 
LangGraph workflow, implemented RAG for context management, and led a 
team of 3 engineers."

═══════════════════════════════════════════════════════════
ARCHITECTURE (Draw this if whiteboard available):
═══════════════════════════════════════════════════════════

┌─────────────────────────────────────────────────────────────┐
│                      USER INPUT                              │
│  "Build a todo app with auth, MongoDB, and REST API"        │
└────────────────────────────┬────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────┐
│                   ORCHESTRATOR AGENT                          │
│  - Understands intent                                        │
│  - Breaks into subtasks                                      │
│  - Maintains conversation state                              │
│  - Decides next agent to invoke                              │
└────────────────────────────┬────────────────────────────────┘
                             │
          ┌──────────────────┼──────────────────┐
          ▼                  ▼                  ▼
┌──────────────────┐ ┌──────────────┐ ┌──────────────────┐
│  PLANNER AGENT   │ │ CODER AGENT  │ │  REVIEWER AGENT  │
│                  │ │              │ │                  │
│ • Analyzes req   │ │ • Generates  │ │ • Checks bugs    │
│ • Creates file   │ │   code files │ │ • Tests logic    │
│   structure plan │ │ • Uses tools │ │ • Suggests fixes │
│ • Picks tech     │ │   (file I/O, │ │ • Returns LGTM   │
│   stack          │ │    terminal) │ │   or fix request │
└──────────────────┘ └──────────────┘ └──────────────────┘
          │                  │                  │
          └──────────────────┼──────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────┐
│                    MEMORY LAYER                               │
│  • RAG: Project docs indexed in vector DB                    │
│  • Conversation: 100K+ token context window                  │
│  • Persistent: Previous sessions, decisions, patterns        │
└─────────────────────────────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────┐
│                    TOOL LAYER                                 │
│  • File System (read/write/create)                           │
│  • Terminal (run commands, install packages)                  │
│  • Browser (check output)                                    │
│  • API calls (external services)                             │
└─────────────────────────────────────────────────────────────┘

═══════════════════════════════════════════════════════════
TECH STACK:
═══════════════════════════════════════════════════════════

• Backend: Python, FastAPI (orchestration API)
• AI Framework: LangGraph (graph-based agent workflow), LangChain
• LLM: OpenAI GPT-4 API (with function calling)
• Vector DB: ChromaDB / Pinecone (for RAG)
• Frontend: Next.js (user dashboard)
• Backend Services: NestJS (user management, billing)
• Database: PostgreSQL (users, sessions), Redis (caching)

═══════════════════════════════════════════════════════════
KEY TECHNICAL DECISIONS (Interviewer will ask WHY):
═══════════════════════════════════════════════════════════

Q: Why LangGraph instead of simple LangChain agents?
A: "LangChain agents are linear — they can't loop back. Our workflow 
   needs cycles: coder generates → reviewer finds bug → back to coder.
   LangGraph gives us a state graph with conditional edges, so agents 
   can iterate until code is correct. Also, LangGraph has built-in 
   state persistence which we need for long sessions."

Q: Why multi-agent instead of one big prompt?
A: "Single agent with a massive prompt leads to:
   1. Token limit issues (can't fit everything in one context)
   2. Reduced accuracy (too many responsibilities)
   3. Hard to debug (which part failed?)
   
   Multi-agent gives us separation of concerns. Each agent has a 
   focused system prompt and specific tools. If reviewer fails, 
   we know exactly where to look."

Q: How do you handle 100K+ token sessions?
A: "Three strategies:
   1. RAG: Index all generated code in vector DB. Only retrieve 
      relevant files when needed (not all files in context).
   2. Summarization: Periodically summarize older conversation turns,
      keep recent ones verbatim.
   3. Sliding window: Keep last N turns + summarized history + 
      RAG-retrieved context."

═══════════════════════════════════════════════════════════
CHALLENGE STORY (Interviewers LOVE this):
═══════════════════════════════════════════════════════════

"The biggest challenge was CONTEXT MANAGEMENT. When generating a 
full-stack app, you have 20+ files that reference each other. 
The coder agent generating auth middleware needs to know the user 
model schema, the database config, and the route structure.

PROBLEM: We couldn't fit all files in context (token limit + cost).

SOLUTION: I implemented a 'smart retrieval' system:
1. Before generating each file, the agent queries: 
   'What files does this depend on?'
2. RAG retrieves only relevant file contents
3. Agent generates with correct imports and references
4. If it makes a reference error, reviewer catches it and provides 
   the correct file content for retry.

RESULT: This reduced hallucinated imports from 40% to under 5%, 
and token usage dropped by 60% compared to stuffing everything."

═══════════════════════════════════════════════════════════
RESULTS (Always end with numbers):
═══════════════════════════════════════════════════════════

• Generates full-stack apps from text for 10+ project types
  (Next.js, Express, FastAPI, React Native, etc.)
• Reduced development time by 60% for boilerplate tasks
• Handles 100K+ token sessions with persistent memory
• Self-correcting: 3 iteration cycles catches 95% of bugs
• Used by internal team + 50+ beta users

═══════════════════════════════════════════════════════════
FOLLOW-UP QUESTIONS (Prepare these):
═══════════════════════════════════════════════════════════

Q: How do you handle hallucinations?
A: "Three layers:
   1. Grounding: RAG provides real context (not imagination)
   2. Validation: Reviewer agent checks imports, types, logic
   3. Execution: Actually run the code, if error → feed error back"

Q: How do you handle concurrent users?
A: "Each user session has isolated state in PostgreSQL. LangGraph 
   checkpointing saves state per thread_id. FastAPI handles 
   concurrency with async, and we use Redis for rate limiting."

Q: What if the LLM generates insecure code?
A: "Reviewer agent has security-focused system prompt. It checks for:
   SQL injection, XSS, exposed secrets, missing auth middleware.
   We also run basic static analysis before returning code to user."

Q: Cost management?
A: "GPT-4 is expensive. We:
   1. Use GPT-3.5 for simple tasks (file naming, basic CRUD)
   2. Use GPT-4 only for complex logic (auth, business logic)
   3. Cache common patterns (don't regenerate boilerplate each time)
   4. Credit system: users pay per generation"
*/

// ╔══════════════════════════════════════════════════════╗
// ║  PROJECT 2: REELUP AI MEDIA PIPELINE                ║
// ║  (Shows System Design & Scale)                       ║
// ╚══════════════════════════════════════════════════════╝

/*
═══════════════════════════════════════════════════════════
🎤 SCRIPT:
═══════════════════════════════════════════════════════════

"ReelUp is an AI-powered media platform that offers face swap, 
video enhancement, and AI video generation. Think of it as a 
one-stop platform for content creators to enhance their videos 
using AI — upload a video, choose an effect, get results in minutes."

PROBLEM:
"Content creators need expensive tools like Adobe or hire editors. 
We democratized AI video editing — anyone can do face swap or 
enhance video quality with one click."

MY ROLE:
"I architected the entire backend pipeline — from job submission 
to result delivery. I designed the queue system, worker architecture, 
and built the Next.js dashboard. Also integrated Stripe for billing."

═══════════════════════════════════════════════════════════
ARCHITECTURE:
═══════════════════════════════════════════════════════════

┌──────────────┐        ┌──────────────────┐
│   Next.js    │───────▶│    FastAPI        │
│  Dashboard   │◀───────│   (REST API)      │
│              │        │                  │
│ • Upload UI  │        │ • Auth (JWT)     │
│ • Job status │        │ • Validation     │
│ • Results    │        │ • Rate limiting  │
│ • Billing    │        │ • Job creation   │
└──────────────┘        └────────┬─────────┘
                                 │
                    ┌────────────┼────────────┐
                    ▼            ▼            ▼
             ┌──────────┐ ┌──────────┐ ┌──────────┐
             │  Redis    │ │PostgreSQL│ │  AWS S3  │
             │  Queue    │ │  (jobs,  │ │ (media   │
             │ (BullMQ)  │ │  users)  │ │  files)  │
             └─────┬─────┘ └──────────┘ └──────────┘
                   │
        ┌──────────┼──────────┐
        ▼          ▼          ▼
  ┌──────────┐ ┌──────────┐ ┌──────────┐
  │ Worker 1 │ │ Worker 2 │ │ Worker 3 │
  │ FaceSwap │ │ Enhance  │ │ VideoGen │
  │  (GPU)   │ │  (GPU)   │ │  (GPU)   │
  └──────────┘ └──────────┘ └──────────┘
        │          │          │
        └──────────┼──────────┘
                   ▼
          ┌──────────────┐
          │   Webhook /  │
          │  Notification│
          │   to User    │
          └──────────────┘

═══════════════════════════════════════════════════════════
JOB LIFECYCLE:
═══════════════════════════════════════════════════════════

1. USER UPLOADS:
   - Frontend uploads video to S3 (presigned URL)
   - Sends metadata to FastAPI: { s3_key, operation, params }

2. JOB CREATION:
   - Validate user has enough credits
   - Deduct credits (optimistic)
   - Create job in PostgreSQL (status: "pending")
   - Push to Redis queue (priority based on plan)

3. WORKER PICKS UP:
   - Worker pulls from queue
   - Downloads input from S3
   - Runs AI model (face swap / enhancement / generation)
   - Uploads result to S3
   - Updates PostgreSQL (status: "completed", result_url)

4. USER NOTIFIED:
   - WebSocket push to connected clients
   - Email notification for offline users
   - Dashboard auto-refreshes

5. ERROR HANDLING:
   - If worker fails → retry 3 times (exponential backoff)
   - If all retries fail → status: "failed", refund credits
   - Dead letter queue for manual investigation

═══════════════════════════════════════════════════════════
TECH DECISIONS:
═══════════════════════════════════════════════════════════

Q: Why Redis Queue (not Kafka/RabbitMQ)?
A: "Scale is 1000 jobs/week, not millions. Redis Queue (BullMQ) is:
   - Simple to set up and maintain
   - Built-in retry, priority, rate limiting
   - Same Redis used for caching (no extra infra)
   - Can migrate to Kafka if we hit 100K+ jobs/day"

Q: Why S3 presigned URLs for upload?
A: "Direct upload to S3 = no file passes through our server.
   Benefits:
   1. No server memory/bandwidth for large videos (500MB+)
   2. Resumable uploads
   3. CDN delivery for results
   4. Cost efficient"

Q: Why separate workers per operation?
A: "Different GPU requirements:
   - Face swap: needs face detection model + swap model (2GB VRAM)
   - Enhancement: super-resolution model (4GB VRAM)
   - Video gen: diffusion model (8GB+ VRAM)
   Separate workers = independent scaling per demand"

═══════════════════════════════════════════════════════════
CHALLENGE STORY:
═══════════════════════════════════════════════════════════

"We had a critical issue: workers were silently dying. Jobs would 
stay in 'processing' forever. Users waiting, no error, no result.

ROOT CAUSE: Memory leak. Video frames loaded into memory for 
processing, but not released. After ~50 jobs, worker OOM crashed.
Docker would restart it, but the stuck job was never retried.

SOLUTION:
1. IMMEDIATE: Added heartbeat mechanism. Workers ping Redis every 
   30s. If no ping for 2 minutes → mark job as 'stale' → re-queue.
   
2. PROPER FIX: 
   - Streamed video frames (process frame-by-frame, not all at once)
   - Explicit memory cleanup after each job
   - Set max memory per worker container (Docker memory limits)
   - Added Prometheus metrics + Grafana dashboard for monitoring

3. PREVENTION:
   - Job timeout: if processing > 10 minutes → kill and retry
   - Memory usage alerts at 80% threshold
   - Automated worker scaling based on queue depth

RESULT: Job success rate went from 80% to 99.9%"

═══════════════════════════════════════════════════════════
RESULTS:
═══════════════════════════════════════════════════════════

• 1,000+ jobs processed per week
• 99.9% reliability (up from 80%)
• Average processing time: 2-5 minutes (down from 8-12 min)
• 40% reduction in processing time through pipeline optimization
• Serving 500+ active users
• Zero data loss (S3 + PostgreSQL backups)
*/

// ╔══════════════════════════════════════════════════════╗
// ║  PROJECT 3: SOCIAL COMMERCE PLATFORM                ║
// ║  (Shows Product Thinking + Integration Skills)       ║
// ╚══════════════════════════════════════════════════════╝

/*
═══════════════════════════════════════════════════════════
🎤 SCRIPT:
═══════════════════════════════════════════════════════════

"This is a shoppable video platform — imagine watching a TikTok 
video and being able to buy products directly from the video without 
leaving the page. We built a widget that merchants embed on their 
Shopify store, showing videos from Instagram/TikTok/YouTube with 
tagged products."

PROBLEM:
"E-commerce has a discovery problem. Static product images get 
~2% conversion. Video content gets 4x more engagement but there's 
no easy way to make videos shoppable. Merchants were losing sales 
because they couldn't connect their social video content to their 
store."

MY ROLE:
"I built the entire frontend — the embeddable video widget, the 
merchant dashboard, and the video ingestion pipeline. I also led 
the Shopify integration (product sync, cart API)."

═══════════════════════════════════════════════════════════
ARCHITECTURE:
═══════════════════════════════════════════════════════════

┌─────────────────────────────────────────────────────────┐
│                    MERCHANT FLOW                          │
└────────────────────────────┬────────────────────────────┘
                             │
     ┌───────────────────────┼───────────────────────┐
     ▼                       ▼                       ▼
┌──────────┐          ┌──────────┐          ┌──────────────┐
│Instagram │          │  TikTok  │          │   YouTube    │
│   API    │          │   API    │          │    API       │
└────┬─────┘          └────┬─────┘          └──────┬───────┘
     │                     │                       │
     └─────────────────────┼───────────────────────┘
                           ▼
              ┌─────────────────────────┐
              │   VIDEO INGESTION       │
              │   SERVICE (Node.js)     │
              │                         │
              │ • Fetch video metadata  │
              │ • Download/transcode    │
              │ • Extract thumbnails    │
              │ • Store in CDN          │
              └────────────┬────────────┘
                           ▼
              ┌─────────────────────────┐
              │   MERCHANT DASHBOARD    │
              │   (React + Redux)       │
              │                         │
              │ • Tag products on video │
              │ • Set timestamps        │
              │ • Preview widget        │
              │ • Analytics             │
              └────────────┬────────────┘
                           ▼
              ┌─────────────────────────┐        ┌──────────┐
              │   EMBEDDABLE WIDGET     │◀──────▶│ Shopify  │
              │   (React, <5KB gzipped) │        │ APIs     │
              │                         │        │          │
              │ • Video player          │        │• Products│
              │ • Product cards overlay │        │• Cart    │
              │ • Add to cart           │        │• Checkout│
              │ • Responsive            │        └──────────┘
              └─────────────────────────┘

═══════════════════════════════════════════════════════════
KEY FEATURES I BUILT:
═══════════════════════════════════════════════════════════

1. VIDEO INGESTION:
   - Merchant pastes Instagram/TikTok/YouTube URL
   - We fetch video via platform APIs
   - Transcode to web-optimized format (MP4, multiple resolutions)
   - Store on CDN for fast delivery

2. PRODUCT TAGGING:
   - Merchant selects timestamp range in video
   - Picks product from Shopify catalog (auto-synced)
   - Sets position of product card overlay
   - Preview in real-time

3. EMBEDDABLE WIDGET:
   - <script> tag merchant adds to Shopify store
   - Loads video carousel/grid
   - On hover: shows tagged products at current timestamp
   - "Add to Cart" uses Shopify Storefront API
   - Responsive: works on mobile, tablet, desktop

4. SHOPIFY SYNC:
   - Real-time product sync via Shopify webhooks
   - Price changes, stock updates reflected instantly
   - Cart integration (add to existing cart, not new cart)

═══════════════════════════════════════════════════════════
TECH DECISIONS:
═══════════════════════════════════════════════════════════

Q: Why embeddable widget instead of full page?
A: "Merchants don't want to send users away from their store. 
   An embeddable widget lives ON their product pages. User watches 
   video → clicks product → adds to cart — never leaves the store.
   Lower friction = higher conversion."

Q: How did you keep widget bundle small (<5KB)?
A: "Critical because it loads on merchant's site (affects their speed):
   1. Vanilla JS core, React only for complex interactions
   2. Dynamic imports: load video player only when user clicks
   3. No external CSS libraries (custom minimal styles)
   4. Tree-shaking + aggressive code splitting
   5. Preload critical assets, lazy load the rest"

Q: How does Shopify product sync work?
A: "Two mechanisms:
   1. Initial sync: Shopify Admin API to fetch all products on connect
   2. Real-time: Shopify webhooks for products/update, products/delete
   3. We store product data in our DB (price, title, image, variants)
   4. Widget reads from our API (faster than hitting Shopify each time)"

═══════════════════════════════════════════════════════════
CHALLENGE STORY:
═══════════════════════════════════════════════════════════

"The trickiest part was video-product synchronization. A user is 
watching a 60-second video with 5 products tagged at different 
timestamps. As video plays, correct products must appear at the 
right time — smoothly, without jank.

PROBLEM: Naive approach (check timestamps in requestAnimationFrame) 
caused visible lag on mobile devices. Products would flash or appear 
late.

SOLUTION:
1. Pre-computed timeline: On widget load, create a sorted array of 
   {startTime, endTime, products} events
2. Binary search: Instead of checking all products each frame, 
   binary search for current time range
3. Preload product images at video load time (not on timestamp hit)
4. CSS transitions for smooth appear/disappear (not JS animations)
5. IntersectionObserver: Only activate when widget is visible

RESULT: Smooth 60fps transitions even on budget Android phones.
Widget loads in <200ms, products appear within 1 frame of timestamp."

═══════════════════════════════════════════════════════════
RESULTS:
═══════════════════════════════════════════════════════════

• 4x increase in session duration (vs static product pages)
• 2x repeat purchases for merchants using shoppable videos
• 40% adoption growth month-over-month
• Content ingestion from 3 platforms (Instagram, TikTok, YouTube)
• Widget loads in <200ms on 3G connections
• Used by 50+ Shopify merchants
*/

// ╔══════════════════════════════════════════════════════╗
// ║  PROJECT 4: CHROME EXTENSION (Hipster)              ║
// ║  (Shows creativity + user-facing product)            ║
// ╚══════════════════════════════════════════════════════╝

/*
═══════════════════════════════════════════════════════════
🎤 SCRIPT:
═══════════════════════════════════════════════════════════

"At Hipster, I built a Chrome extension that automates repetitive 
workflows for support teams. Instead of manually copying ticket 
data between tabs, filling forms, and switching between tools — 
the extension does it in one click. Achieved 5,000+ installs 
and saved 4+ hours/week per team member."

PROBLEM:
"Support team of 20 people was spending 30% of their time on 
repetitive copy-paste between CRM, ticketing system, and internal 
tools. Each ticket required switching 4-5 tabs and manual data entry."

MY ROLE:
"Full ownership — architecture, development, Chrome Web Store 
deployment, user feedback iterations. Used React for popup UI, 
background scripts for automation logic."

═══════════════════════════════════════════════════════════
HOW IT WORKS:
═══════════════════════════════════════════════════════════

┌──────────────────────────────────────────────────┐
│              CHROME EXTENSION                      │
├──────────────────────────────────────────────────┤
│                                                  │
│  ┌─────────────────────────────────────────┐     │
│  │      POPUP (React App)                   │     │
│  │  • Dashboard with quick actions          │     │
│  │  • Settings & preferences               │     │
│  │  • Activity log                          │     │
│  └──────────────────┬──────────────────────┘     │
│                     │ chrome.runtime.sendMessage  │
│                     ▼                            │
│  ┌─────────────────────────────────────────┐     │
│  │    BACKGROUND (Service Worker)           │     │
│  │  • Listens for triggers                  │     │
│  │  • Orchestrates automation               │     │
│  │  • API calls to backend                  │     │
│  │  • Storage management                    │     │
│  └──────────────────┬──────────────────────┘     │
│                     │ chrome.tabs.sendMessage     │
│                     ▼                            │
│  ┌─────────────────────────────────────────┐     │
│  │    CONTENT SCRIPTS                       │     │
│  │  • Injected into target websites         │     │
│  │  • Reads data from page DOM              │     │
│  │  • Fills forms automatically             │     │
│  │  • Adds overlay UI                       │     │
│  └─────────────────────────────────────────┘     │
│                                                  │
└──────────────────────────────────────────────────┘

═══════════════════════════════════════════════════════════
AUTOMATION EXAMPLE:
═══════════════════════════════════════════════════════════

Before (Manual - 5 minutes per ticket):
1. Open ticket in ticketing system
2. Copy customer email
3. Switch to CRM tab, search customer
4. Copy order details
5. Switch to internal tool, fill form
6. Add notes, mark ticket as in-progress

After (Extension - 1 click, 10 seconds):
1. Click "Process Ticket" button
2. Extension reads ticket data from DOM (content script)
3. Fetches customer from CRM API (background script)
4. Auto-fills internal tool form (content script in that tab)
5. Updates ticket status via API
6. Shows summary in popup

═══════════════════════════════════════════════════════════
CHALLENGE:
═══════════════════════════════════════════════════════════

"Biggest challenge: content scripts running on different websites 
with different DOM structures. When a website updates their UI, 
our selectors break.

SOLUTION:
1. Resilient selectors: Multiple fallback strategies 
   (ID → class → aria-label → text content → xpath)
2. Self-healing: If primary selector fails, try alternatives, 
   log which worked for auto-update
3. MutationObserver: Watch for DOM changes, re-attach when 
   target elements appear (SPAs with dynamic loading)
4. User-configurable selectors: Power users can update selectors 
   without extension update"

═══════════════════════════════════════════════════════════
RESULTS:
═══════════════════════════════════════════════════════════

• 5,000+ installs on Chrome Web Store
• 30% productivity boost for support teams
• Saved 4+ hours/week per team member (20 person team = 80 hrs/week saved)
• 20% increase in adoption after React rewrite (faster, smoother UI)
• Won "Best Innovation Award" at company
*/

// ╔══════════════════════════════════════════════════════╗
// ║  PROJECT 5: ACE CARD - SaaS Platform (Hipster)      ║
// ║  (Shows scale + multi-product)                       ║
// ╚══════════════════════════════════════════════════════╝

/*
═══════════════════════════════════════════════════════════
🎤 SCRIPT:
═══════════════════════════════════════════════════════════

"Ace Card is a SaaS platform for restaurants — it handles Online 
Ordering, Kiosk ordering, and QR-based table ordering. Think of it 
as a Swiggy/Zomato-like system but white-labeled for individual 
restaurants. I led the frontend development serving 1000+ users."

PROBLEM:
"Small restaurants can't afford custom apps. They need online ordering 
(like Swiggy but on their own domain), in-store kiosks for self-service, 
and QR codes on tables for dine-in ordering. All from one platform."

MY ROLE:
"Lead Frontend Developer — I built the customer-facing ordering UI, 
the restaurant admin dashboard, and the kiosk interface. Managed a 
team of 4 frontend developers across 3 product lines."

═══════════════════════════════════════════════════════════
THREE PRODUCT LINES:
═══════════════════════════════════════════════════════════

1. ONLINE ORDERING (Web App):
   - Customer visits restaurant's branded URL
   - Browse menu, add to cart, pay online
   - Real-time order status (WebSocket)
   - Responsive for mobile ordering

2. KIOSK (Tablet App):
   - Touch-screen interface in restaurant
   - Large buttons, visual menu with images
   - Pay at counter or card on kiosk
   - Prints order to kitchen directly

3. QR TABLE ORDERING:
   - Scan QR code on table → opens menu
   - Order from phone, waiter confirms
   - Bill split between friends
   - Real-time kitchen display

All three share:
- Same backend (menu, orders, payments)
- Same admin dashboard (restaurant manages all from one place)
- Real-time sync (order appears in kitchen within 2 seconds)

═══════════════════════════════════════════════════════════
CHALLENGE:
═══════════════════════════════════════════════════════════

"Managing 3 product lines with shared components was the challenge.
Online ordering, Kiosk, and QR ordering — all need menu display, 
cart, and checkout, but with VERY different UIs.

SOLUTION: Component-based architecture with design tokens
1. Shared logic layer: hooks for cart, auth, menu fetching
2. Separate UI layers: different components per product
3. Monorepo with shared packages
4. Design tokens: change theme per restaurant (white-labeling)

Also, real-time updates were critical — when kitchen accepts order, 
customer sees status change instantly. Used WebSocket rooms per 
restaurant with Redis pub/sub for multi-server deployment."

═══════════════════════════════════════════════════════════
RESULTS:
═══════════════════════════════════════════════════════════

• 1,000+ active users
• 25% improvement in customer satisfaction (feedback surveys)
• 15% reduction in wait times (self-service ordering)
• All sprint milestones delivered within Agile deadlines
• Managed 4-person frontend team across 3 products
*/

// ╔══════════════════════════════════════════════════════╗
// ║  TEMPLATE: HOW TO ANSWER "TELL ME ABOUT A PROJECT"  ║
// ╚══════════════════════════════════════════════════════╝

/*
═══════════════════════════════════════════════════════════
3-MINUTE FORMULA:
═══════════════════════════════════════════════════════════

[30 sec] WHAT + WHY:
"I built [PROJECT NAME], which is [one-line description].
The problem we solved was [specific pain point]."

[30 sec] MY ROLE:
"I was responsible for [specific responsibilities].
The team was [size], and I specifically [your contribution]."

[60 sec] HOW (Technical):
"The architecture was [high-level description].
We used [tech stack] because [reason].
The key technical decision was [decision] because [trade-off]."

[45 sec] CHALLENGE:
"The most interesting challenge was [problem].
We solved it by [solution].
What made it tricky was [why it was hard]."

[15 sec] RESULTS:
"This resulted in [number 1], [number 2], and [number 3]."

═══════════════════════════════════════════════════════════
WHAT NOT TO DO:
═══════════════════════════════════════════════════════════

❌ Don't describe every feature (they'll ask if interested)
❌ Don't say "we used React because it's popular"
❌ Don't claim you did everything alone (shows poor teamwork)
❌ Don't give vague results ("it worked well")
❌ Don't spend 10 minutes (interviewer will cut you off)
❌ Don't use too many buzzwords without explaining

═══════════════════════════════════════════════════════════
WHAT TO DO:
═══════════════════════════════════════════════════════════

✅ Use specific numbers (500+ users, 40% faster, 7 engineers)
✅ Explain WHY you chose tech (not just WHAT)
✅ Show trade-offs ("We chose X over Y because...")
✅ Be honest about challenges (shows real experience)
✅ Connect to interviewer's company ("Similar to how you might...")
✅ End with "Would you like me to go deeper into any part?"

═══════════════════════════════════════════════════════════
WHICH PROJECT TO LEAD WITH (based on company type):
═══════════════════════════════════════════════════════════

| Company Type           | Lead Project          | Why                    |
|------------------------|-----------------------|------------------------|
| AI/ML startup          | Rofy AI               | Shows AI architecture  |
| Large tech (Google etc)| ReelUp Media Pipeline | Shows system design    |
| E-commerce             | Social Commerce       | Shows product thinking |
| SaaS company           | Ace Card Platform     | Shows multi-product    |
| Any company            | Rofy AI               | Most impressive + trendy|

═══════════════════════════════════════════════════════════
HINDI ME PRACTICE KARO (Mirror ke samne):
═══════════════════════════════════════════════════════════

"So in my current role at ReelUp Digital, I'm working on two major 
projects. The first is Rofy AI — an agentic coding platform where 
AI agents collaborate to generate full-stack applications from 
natural language requirements.

I designed the multi-agent architecture using LangGraph where we 
have a planner, coder, and reviewer agent working in a graph-based 
workflow. The interesting part is the iterative cycle — if the 
reviewer finds a bug, it goes back to the coder with specific 
feedback, similar to how a real code review works.

The biggest challenge was managing context for long coding sessions — 
100K+ tokens across 20+ files. I solved this with a RAG pipeline 
that indexes generated code and retrieves only relevant files when 
needed, reducing token usage by 60% while maintaining accuracy.

This reduced development time by 60% for our users and the platform 
now handles 10+ project types from simple CRUD apps to full 
authentication systems.

Would you like me to dive deeper into the architecture or any 
specific technical decision?"
*/
