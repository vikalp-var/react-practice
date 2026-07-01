// ============================================
// SERVICE WORKER IN REACT JS
// Easy Way - Seedha Samjho + Code ke Saath
// ============================================

// ============================================
// 1. SERVICE WORKER KYA HAI? (Kya hota hai?)
// ============================================
/*
Service Worker ek BACKGROUND SCRIPT hai jo browser mein
main web page se ALAG thread mein run hota hai.

Sochlo ek MIDDLEMAN hai tumhare App aur Internet ke beech:

      [React App]  <-->  [Service Worker]  <-->  [Internet/Server]

Key Points:
- DOM access NAHI hota isko (window, document nahi)
- HTTPS pe hi kaam karta hai (localhost pe bhi)
- App band ho jaye tab bhi run ho sakta hai
- Cache, Network Requests, Push Notifications control karta hai

Kab use karte hain?
✅ Offline app banana (PWA - Progressive Web App)
✅ Cache karna (fast loading)
✅ Background sync
✅ Push notifications
*/

// ============================================
// 2. SERVICE WORKER KA LIFE CYCLE
// ============================================
/*
3 Main Stages hain:

1. INSTALL    → Pehli baar register hota hai, files cache karta hai
2. ACTIVATE   → Old cache clean karta hai, control leta hai
3. FETCH      → Har network request intercept karta hai

         Register
            ↓
         Install  (cache files)
            ↓
         Waiting  (old SW still active)
            ↓
         Activate (old cache delete)
            ↓
         Fetch    (intercept requests)
*/

// ============================================
// 3. REACT MEIN SERVICE WORKER SETUP
// ============================================

// --- File: public/sw.js (Service Worker file) ---
/*
const CACHE_NAME = "my-react-app-v1";

// Ye files cache hongi install pe
const FILES_TO_CACHE = [
  "/",
  "/index.html",
  "/static/js/main.chunk.js",
  "/static/css/main.chunk.css",
  "/logo.png",
];

// INSTALL EVENT - Files cache karo
self.addEventListener("install", (event) => {
  console.log("Service Worker: Installing...");

  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log("Service Worker: Caching files");
      return cache.addAll(FILES_TO_CACHE);
    })
  );
});

// ACTIVATE EVENT - Old cache delete karo
self.addEventListener("activate", (event) => {
  console.log("Service Worker: Activating...");

  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME) // old cache
          .map((name) => caches.delete(name))    // delete karo
      );
    })
  );
});

// FETCH EVENT - Network request intercept karo
self.addEventListener("fetch", (event) => {
  console.log("Service Worker: Fetching", event.request.url);

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      // Cache mein mila? → cache return karo (OFFLINE bhi kaam karega)
      if (cachedResponse) {
        return cachedResponse;
      }
      // Cache mein nahi mila? → network se fetch karo
      return fetch(event.request);
    })
  );
});
*/

// ============================================
// 4. REACT MEIN REGISTER KARNA (index.js)
// ============================================

// --- File: src/index.js ---
/*
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

// Service Worker Register karo
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("/sw.js")         // public/sw.js ko point karo
      .then((registration) => {
        console.log("✅ Service Worker registered!", registration);
      })
      .catch((error) => {
        console.log("❌ Service Worker registration failed:", error);
      });
  });
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
*/

// ============================================
// 5. CREATE REACT APP MEIN BUILT-IN SW (CRA)
// ============================================
/*
Create React App pehle se service worker deta hai!

src/serviceWorkerRegistration.js → already hota hai

Bas src/index.js mein change karo:

// BEFORE (unregister - default):
serviceWorkerRegistration.unregister();

// AFTER (register - enable karo):
serviceWorkerRegistration.register();

Simple! 1 line change karo aur offline support ON!
*/

// ============================================
// 6. CACHE STRATEGIES - SAMJHO EASILY
// ============================================
/*
4 Main Strategies hain:

┌─────────────────────┬──────────────────────────────────────────┐
│ Strategy             │ Matlab                                   │
├─────────────────────┼──────────────────────────────────────────┤
│ Cache First          │ Pehle cache dekho, nahi mila to network  │
│ Network First        │ Pehle network try karo, fail ho to cache │
│ Cache Only           │ Sirf cache se do (pure offline)          │
│ Network Only         │ Sirf network se do (no cache)            │
│ Stale While Revalidate│ Cache dedo, background mein update karo │
└─────────────────────┴──────────────────────────────────────────┘
*/

// CACHE FIRST (Best for images, CSS, JS - static files)
/*
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => {
      return cached || fetch(event.request);  // cache nahi to network
    })
  );
});
*/

// NETWORK FIRST (Best for API calls - fresh data chahiye)
/*
self.addEventListener("fetch", (event) => {
  event.respondWith(
    fetch(event.request)
      .then((networkResponse) => {
        // Network se aaya → cache mein bhi save karo
        const clone = networkResponse.clone();
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(event.request, clone);
        });
        return networkResponse;
      })
      .catch(() => {
        // Network fail → cache se do
        return caches.match(event.request);
      })
  );
});
*/

// STALE WHILE REVALIDATE (Best for fast + fresh balance)
/*
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.match(event.request).then((cachedResponse) => {
        // Background mein network se update karo
        const networkFetch = fetch(event.request).then((networkResponse) => {
          cache.put(event.request, networkResponse.clone());
          return networkResponse;
        });
        // Cache wala agar hai to turant do, nahi to network ka wait karo
        return cachedResponse || networkFetch;
      });
    })
  );
});
*/

// ============================================
// 7. REACT COMPONENT - OFFLINE STATUS DIKHAO
// ============================================
/*
// File: src/components/OfflineIndicator.jsx

import { useState, useEffect } from "react";

function OfflineIndicator() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline  = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online",  handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online",  handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  if (isOnline) return null; // Online hai to kuch mat dikhao

  return (
    <div style={{
      position: "fixed",
      bottom: "20px",
      left: "50%",
      transform: "translateX(-50%)",
      background: "#ff4444",
      color: "white",
      padding: "10px 20px",
      borderRadius: "8px",
      fontWeight: "bold",
      zIndex: 9999
    }}>
      ⚠️ You are Offline! Cached data is being shown.
    </div>
  );
}

export default OfflineIndicator;
*/

// ============================================
// 8. PUSH NOTIFICATIONS WITH SERVICE WORKER
// ============================================
/*
// Step 1: Permission maango
async function requestNotificationPermission() {
  const permission = await Notification.requestPermission();
  if (permission === "granted") {
    console.log("✅ Notification permission granted!");
    subscribeToPush();
  }
}

// Step 2: Push subscribe karo
async function subscribeToPush() {
  const registration = await navigator.serviceWorker.ready;

  const subscription = await registration.pushManager.subscribe({
    userVisibleOnly: true,
    applicationServerKey: "YOUR_VAPID_PUBLIC_KEY", // backend se milega
  });

  console.log("Push Subscription:", JSON.stringify(subscription));
  // Ye subscription backend ko bhejo
}

// Step 3: sw.js mein push event suno
self.addEventListener("push", (event) => {
  const data = event.data.json();

  self.registration.showNotification(data.title, {
    body: data.body,
    icon: "/logo192.png",
    badge: "/badge.png",
  });
});

// Button component
function NotificationButton() {
  return (
    <button onClick={requestNotificationPermission}>
      🔔 Enable Notifications
    </button>
  );
}
*/

// ============================================
// 9. BACKGROUND SYNC (Offline form submit)
// ============================================
/*
// Jab offline ho aur form submit karo, baad mein sync ho

// sw.js mein:
self.addEventListener("sync", (event) => {
  if (event.tag === "sync-form-data") {
    event.waitUntil(syncFormData()); // sync function call
  }
});

async function syncFormData() {
  // IndexedDB se pending data nikalo aur server ko bhejo
  const pendingData = await getPendingDataFromIndexedDB();
  await fetch("/api/submit", {
    method: "POST",
    body: JSON.stringify(pendingData),
  });
}

// React Component mein:
async function handleSubmit(formData) {
  try {
    await fetch("/api/submit", { method: "POST", body: formData });
  } catch (error) {
    // Offline hai → IndexedDB mein save karo
    await saveToIndexedDB(formData);
    
    // Background sync register karo
    const registration = await navigator.serviceWorker.ready;
    await registration.sync.register("sync-form-data");
    alert("Offline! Data will sync when online.");
  }
}
*/

// ============================================
// 10. SERVICE WORKER UPDATE HANDLE KARNA
// ============================================
/*
// App.jsx mein SW update detect karo

import { useEffect } from "react";

function App() {
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.ready.then((registration) => {
        registration.addEventListener("updatefound", () => {
          const newWorker = registration.installing;

          newWorker.addEventListener("statechange", () => {
            if (
              newWorker.state === "installed" &&
              navigator.serviceWorker.controller
            ) {
              // New version available!
              const reload = window.confirm(
                "🔄 New version available! Reload to update?"
              );
              if (reload) {
                newWorker.postMessage({ type: "SKIP_WAITING" });
                window.location.reload();
              }
            }
          });
        });
      });
    }
  }, []);

  return <div>My App</div>;
}

// sw.js mein:
self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting(); // Turant activate ho jao
  }
});
*/

// ============================================
// 11. COMPLETE FOLDER STRUCTURE
// ============================================
/*
my-react-pwa/
├── public/
│   ├── index.html
│   ├── manifest.json        ← PWA ke liye zaroori
│   └── sw.js               ← Service Worker file
│
├── src/
│   ├── index.js            ← SW register karo yahan
│   ├── App.jsx
│   ├── serviceWorkerRegistration.js  ← CRA mein already hai
│   └── components/
│       └── OfflineIndicator.jsx      ← Offline UI
│
└── package.json

manifest.json example:
{
  "name": "My React PWA",
  "short_name": "MyApp",
  "start_url": ".",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#000000",
  "icons": [
    { "src": "logo192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "logo512.png", "sizes": "512x512", "type": "image/png" }
  ]
}
*/

// ============================================
// 12. QUICK INTERVIEW ANSWERS
// ============================================
/*
Q: Service Worker kya hai?
A: Browser mein background mein chalane wala script jo network 
   requests intercept karta hai, cache manage karta hai, aur 
   offline functionality enable karta hai.

Q: Service Worker aur Web Worker mein fark?
A: Web Worker → heavy computation ke liye (DOM access nahi)
   Service Worker → network proxy ke liye (cache, offline, push)

Q: Service Worker ki lifecycle?
A: Register → Install → Waiting → Activate → Fetch

Q: PWA kya hai?
A: Progressive Web App - website jo native app jaisi feel de.
   Service Worker + Manifest = PWA

Q: Cache First vs Network First?
A: Cache First → static files ke liye (fast)
   Network First → API calls ke liye (fresh data)

Q: Service Worker HTTPS pe hi kyun?
A: Security reason - man-in-the-middle attacks rokne ke liye.
   Localhost pe exception hai (testing ke liye).

Q: Service Worker kaise unregister karein?
A: navigator.serviceWorker.getRegistrations().then(regs => {
     regs.forEach(reg => reg.unregister());
   });
*/

// ============================================
// SUMMARY - EK NAZAR MEIN
// ============================================
/*
Service Worker = Browser ka MIDDLEMAN
                        ↓
         [Your React App] ←→ [SW] ←→ [Network]

Kya karta hai:
✅ Files cache karta hai       → Offline bhi kaam kare
✅ Network intercept karta hai → Speed improve kare
✅ Push notifications          → User engage kare
✅ Background sync             → Offline forms sync kare

React mein use karna:
1. public/sw.js banao
2. src/index.js mein register karo
3. Cache strategy choose karo
4. PWA ke liye manifest.json bhi banao

Yaad rakho: HTTPS zaroori hai production mein!
*/
