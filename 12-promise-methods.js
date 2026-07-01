// ============================================
// Promise.all vs Promise.allSettled vs Promise.race
// ============================================

/*
DEFINITION (Simple Language):
-----------------------------
Promise.all: SAB promises resolve ho toh result do, ek bhi fail toh sab fail.
Promise.allSettled: SAB promises complete hone do (pass ya fail), sabka result do.
Promise.race: Jo PEHLE complete ho (pass ya fail), uska result do.
Promise.any: Jo PEHLE PASS ho, uska result do (failures ignore karo).

REAL WORLD EXAMPLE:
-------------------
Promise.all = Group photo: SAB log aayein toh photo, ek bhi absent toh cancel.
Promise.allSettled = Exam results: Sabka result aayega — pass ya fail.
Promise.race = Race: Jo pehle finish line cross kare, winner wohi.
Promise.any = Job applications: Pehli company se offer aaye, done!
*/

// Helper function for examples
const delay = (ms, value, shouldReject = false) =>
  new Promise((resolve, reject) =>
    setTimeout(() => (shouldReject ? reject(value) : resolve(value)), ms),
  );

// ============================================
// Promise.all — Sab pass hone chahiye
// ============================================

// ✅ Sab resolve hue — result array milega
async function allExample() {
  try {
    const results = await Promise.all([
      delay(100, "User data"),
      delay(200, "Posts data"),
      delay(150, "Comments data"),
    ]);
    console.log(results); // ["User data", "Posts data", "Comments data"]
  } catch (err) {
    console.log("Error:", err);
  }
}

// ❌ Ek fail hua — sab fail
async function allFailExample() {
  try {
    const results = await Promise.all([
      delay(100, "User data"),
      delay(200, "Network Error", true), // REJECT
      delay(150, "Comments data"),
    ]);
  } catch (err) {
    console.log("Error:", err); // "Error: Network Error"
    // Baaki ke results bhi nahi milte!
  }
}

// USE CASE: Dashboard load — sab data chahiye warna show mat karo
async function loadDashboard() {
  const [user, stats, notifications] = await Promise.all([
    fetch("/api/user").then((r) => r.json()),
    fetch("/api/stats").then((r) => r.json()),
    fetch("/api/notifications").then((r) => r.json()),
  ]);
  // Sab mila toh render karo
}

// ============================================
// Promise.allSettled — Sab ka result chahiye (pass ya fail)
// ============================================

async function allSettledExample() {
  const results = await Promise.allSettled([
    delay(100, "Success 1"),
    delay(200, "Failed!", true), // REJECT
    delay(150, "Success 2"),
  ]);

  console.log(results);
  // [
  //   { status: "fulfilled", value: "Success 1" },
  //   { status: "rejected", reason: "Failed!" },
  //   { status: "fulfilled", value: "Success 2" }
  // ]

  // Filter successes and failures
  const successes = results.filter((r) => r.status === "fulfilled");
  const failures = results.filter((r) => r.status === "rejected");
  console.log(`${successes.length} passed, ${failures.length} failed`);
}

// USE CASE: Multiple API calls — kuch fail ho toh bhi baaki ka data use karo
async function loadWidgets() {
  const results = await Promise.allSettled([
    fetch("/api/weather"),
    fetch("/api/news"),
    fetch("/api/stocks"),
  ]);

  results.forEach((result, i) => {
    if (result.status === "fulfilled") {
      console.log(`Widget ${i}: Loaded`);
    } else {
      console.log(`Widget ${i}: Failed - ${result.reason}`);
    }
  });
}

// ============================================
// Promise.race — Pehla complete (resolve ya reject)
// ============================================

async function raceExample() {
  const result = await Promise.race([
    delay(300, "Slow"),
    delay(100, "Fast"), // ← Yeh pehle resolve hoga
    delay(200, "Medium"),
  ]);
  console.log(result); // "Fast"
}

// USE CASE 1: Timeout implement karna
async function fetchWithTimeout(url, timeout = 5000) {
  const result = await Promise.race([
    fetch(url),
    delay(timeout, "Request timed out!", true),
  ]);
  return result;
}

// USE CASE 2: Fastest server se response lena
async function fastestServer() {
  const result = await Promise.race([
    fetch("https://server1.com/api"),
    fetch("https://server2.com/api"),
    fetch("https://server3.com/api"),
  ]);
  // Jo pehle respond kare uska data use karo
}

// ============================================
// Promise.any — Pehla SUCCESS (failures ignore)
// ============================================

async function anyExample() {
  try {
    const result = await Promise.any([
      delay(300, "Error 1", true), // REJECT
      delay(100, "Error 2", true), // REJECT
      delay(200, "Success!"), // ← Pehla resolve
    ]);
    console.log(result); // "Success!"
  } catch (err) {
    // Sirf tab error aata hai jab SAB reject ho jaayein
    console.log("All failed:", err); // AggregateError
  }
}

// USE CASE: Multiple CDN se resource load karna
async function loadFromCDN(resource) {
  const result = await Promise.any([
    fetch(`https://cdn1.com/${resource}`),
    fetch(`https://cdn2.com/${resource}`),
    fetch(`https://cdn3.com/${resource}`),
  ]);
  // Pehla successful CDN ka response
}

// ============================================
// COMPARISON TABLE:
// ============================================
/*
| Method       | Resolves when         | Rejects when          | Use Case                |
|-------------|----------------------|----------------------|-------------------------|
| all         | SAB resolve ho       | EK bhi reject ho     | Sab data chahiye        |
| allSettled  | SAB settle ho        | KABHI nahi reject    | Partial failure OK      |
| race        | PEHLA settle ho      | PEHLA reject ho      | Timeout, fastest        |
| any         | PEHLA resolve ho     | SAB reject ho        | Fallback servers        |
*/

// ============================================
// INTERVIEW TIP:
// - all: "All or nothing" — dashboard loading
// - allSettled: "Best effort" — independent widgets
// - race: "First wins" — timeout pattern
// - any: "First success" — fallback/redundancy
// ============================================
