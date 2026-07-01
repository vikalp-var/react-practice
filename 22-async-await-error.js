// ============================================
// ASYNC/AWAIT ERROR HANDLING
// ============================================

/*
DEFINITION (Simple Language):
-----------------------------
async/await JavaScript mein asynchronous code likhne ka modern tarika hai.
Error handling ka matlab hai — jab kuch galat ho (API fail, network error) 
toh app crash na ho, gracefully handle ho.

REAL WORLD EXAMPLE:
-------------------
Socho online food order kar rahe ho:
- try = Order place kiya (API call)
- catch = Restaurant band hai ya network issue (error handle)
- finally = Chahe order success ho ya fail, loading spinner band karo

Bina error handling ke = Agar restaurant band hai toh app crash ho jayega
Error handling ke saath = "Sorry, restaurant unavailable" message dikhao
*/

// ============================================
// METHOD 1: try/catch (Most Common)
// ============================================

async function fetchUser(id) {
  try {
    const response = await fetch(`https://api.example.com/users/${id}`);

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json();
    console.log("User:", data);
    return data;
  } catch (error) {
    console.error("Failed to fetch user:", error.message);
    return null; // Graceful fallback
  } finally {
    console.log("Request completed (success or fail)");
    // Loading state off karo, cleanup karo
  }
}

// ============================================
// METHOD 2: .catch() on async function call
// ============================================

async function riskyOperation() {
  const response = await fetch("https://api.example.com/data");
  return response.json();
}

// Caller handles the error
riskyOperation()
  .then((data) => console.log("Success:", data))
  .catch((err) => console.log("Error:", err.message));

// ============================================
// METHOD 3: Wrapper Function (Clean Pattern)
// ============================================

// Generic error wrapper — har jagah try/catch likhne ki zaroorat nahi
async function tryCatch(promise) {
  try {
    const data = await promise;
    return [data, null]; // [data, error]
  } catch (error) {
    return [null, error]; // [data, error]
  }
}

// Usage — Go-lang style error handling
async function loadDashboard() {
  const [user, userError] = await tryCatch(
    fetch("/api/user").then((r) => r.json()),
  );
  if (userError) {
    console.log("User fetch failed:", userError.message);
    return;
  }

  const [posts, postsError] = await tryCatch(
    fetch("/api/posts").then((r) => r.json()),
  );
  if (postsError) {
    console.log("Posts fetch failed:", postsError.message);
    return;
  }

  console.log("Dashboard loaded:", { user, posts });
}

// ============================================
// Multiple Async Calls — Individual Error Handling
// ============================================

async function loadPage() {
  // ❌ BAD: Ek fail toh sab fail
  try {
    const [user, posts, comments] = await Promise.all([
      fetch("/api/user").then((r) => r.json()),
      fetch("/api/posts").then((r) => r.json()),
      fetch("/api/comments").then((r) => r.json()),
    ]);
  } catch (err) {
    // Kaun fail hua pata nahi, sab ka data lost
    console.log("Something failed:", err);
  }

  // ✅ GOOD: Individual handling with allSettled
  const results = await Promise.allSettled([
    fetch("/api/user").then((r) => r.json()),
    fetch("/api/posts").then((r) => r.json()),
    fetch("/api/comments").then((r) => r.json()),
  ]);

  const [userResult, postsResult, commentsResult] = results;

  if (userResult.status === "fulfilled") {
    console.log("User:", userResult.value);
  } else {
    console.log("User failed:", userResult.reason);
  }
}

// ============================================
// Custom Error Classes
// ============================================

class ApiError extends Error {
  constructor(message, statusCode, endpoint) {
    super(message);
    this.name = "ApiError";
    this.statusCode = statusCode;
    this.endpoint = endpoint;
  }
}

class NetworkError extends Error {
  constructor(message) {
    super(message);
    this.name = "NetworkError";
  }
}

async function fetchData(url) {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new ApiError(
        `API returned ${response.status}`,
        response.status,
        url,
      );
    }

    return await response.json();
  } catch (error) {
    if (error instanceof ApiError) {
      console.log(`API Error at ${error.endpoint}: ${error.statusCode}`);
      if (error.statusCode === 401) {
        // Redirect to login
      } else if (error.statusCode === 404) {
        // Show not found page
      }
    } else if (error.name === "TypeError") {
      // Network failure (fetch throws TypeError for network issues)
      throw new NetworkError("No internet connection");
    } else {
      throw error; // Unknown error — rethrow
    }
  }
}

// ============================================
// Retry Pattern
// ============================================

async function fetchWithRetry(url, retries = 3, delay = 1000) {
  for (let i = 0; i < retries; i++) {
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`Status: ${response.status}`);
      return await response.json();
    } catch (error) {
      console.log(`Attempt ${i + 1} failed: ${error.message}`);
      if (i === retries - 1) throw error; // Last attempt — throw
      await new Promise((resolve) => setTimeout(resolve, delay * (i + 1))); // Wait before retry
    }
  }
}

// Usage
// const data = await fetchWithRetry("https://api.example.com/data", 3, 2000);

// ============================================
// Common Mistakes
// ============================================

// ❌ MISTAKE 1: Forgetting await
async function mistake1() {
  try {
    const data = fetch("/api/data"); // await bhool gaye!
    console.log(data); // Promise object milega, data nahi
  } catch (err) {
    // Yeh catch kabhi nahi chalega!
  }
}

// ❌ MISTAKE 2: try/catch inside loop (performance issue)
async function mistake2(ids) {
  const results = [];
  for (const id of ids) {
    try {
      const data = await fetch(`/api/${id}`); // Sequential — slow!
      results.push(await data.json());
    } catch (err) {
      results.push(null);
    }
  }
  return results;
}

// ✅ BETTER: Parallel execution
async function better(ids) {
  const results = await Promise.allSettled(
    ids.map((id) => fetch(`/api/${id}`).then((r) => r.json())),
  );
  return results.map((r) => (r.status === "fulfilled" ? r.value : null));
}

// ❌ MISTAKE 3: Swallowing errors silently
async function mistake3() {
  try {
    await someRiskyOperation();
  } catch (err) {
    // Empty catch — error lost! Debugging nightmare!
  }
}

// ✅ Always at least log the error
async function correct() {
  try {
    await someRiskyOperation();
  } catch (err) {
    console.error("Operation failed:", err);
    // Decide: retry? show user? rethrow?
  }
}

// ============================================
// INTERVIEW TIP:
// - try/catch most common pattern hai
// - Promise.allSettled independent calls ke liye
// - Custom error classes banao — better debugging
// - Retry pattern production mein zaroori hai
// - finally cleanup ke liye (loading states, connections)
// - Kabhi empty catch mat rakho
// ============================================
