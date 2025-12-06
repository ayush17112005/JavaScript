// ============================================
// ASYNC/AWAIT IN JAVASCRIPT - STUDY NOTES
// ============================================

// WHAT IS ASYNC/AWAIT?
// - async/await is a way to handle asynchronous operations in JavaScript
// - It makes asynchronous code look and behave more like synchronous code
// - Makes code easier to read and understand compared to promises and callbacks

// ============================================
// PART 1: ASYNC FUNCTIONS
// ============================================

// When you put 'async' before a function, it does TWO things:
// 1. The function ALWAYS returns a Promise (even if you return a regular value)
// 2. You can use the 'await' keyword inside it

async function hello() {
  // Creating a Promise that resolves after 1 second
  let delhiWeather = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("27 Deg Celcius"); // After 1 second, this promise gives us the temperature
    }, 1000);
  });

  // Creating another Promise that resolves after 2 seconds
  let kanpurWeather = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("18 Deg Celcius"); // After 2 seconds, this promise gives us the temperature
    }, 2000);
  });

  // ============================================
  // PART 2: THE AWAIT KEYWORD
  // ============================================

  // WHAT DOES AWAIT DO?
  // - It tells JavaScript: "Wait here until this promise resolves"
  // - The code PAUSES at this line until delhiWeather promise is fulfilled
  // - Once resolved, the result ("27 Deg Celcius") is stored in delhiW
  let delhiW = await delhiWeather;

  // Now this line waits until kanpurWeather promise resolves
  // This will take 2 more seconds from when we reach this line
  let kanpurW = await kanpurWeather;

  // IMPORTANT: Total time = 1 second + 2 seconds = 3 seconds
  // Because we're waiting for them ONE AFTER ANOTHER (sequentially)

  // After BOTH promises are resolved, we return the results as an array
  return [delhiW, kanpurW];
}

// ============================================
// PART 3: UNDERSTANDING THE EXECUTION ORDER
// ============================================

// A regular function (not async)
let cherry = () => {
  console.log("I'm cherry function and i'm not waiting");
};

// This prints immediately
console.log("Fetching weather details...");

// When we call hello(), it returns a Promise IMMEDIATELY
// The code inside hello() starts running, but JavaScript doesn't wait for it
let a = hello();

// This runs immediately WITHOUT waiting for hello() to finish
console.log(cherry());

// At this point, 'a' is a PENDING Promise, not the actual weather data
// Because hello() is async and we didn't use 'await' here
console.log(a);

// ============================================
// OUTPUT EXPLANATION:
// ============================================
// 1. "Fetching weather details..." - prints first
// 2. "I'm cherry function and i'm not waiting" - prints second
// 3. undefined - because cherry() doesn't return anything
// 4. Promise { <pending> } - the promise from hello() is still running

// ============================================
// HOW TO GET THE ACTUAL RESULTS FROM hello()?
// ============================================

// METHOD 1: Using .then()
hello().then((result) => {
  console.log(result); // Will print: ["27 Deg Celcius", "18 Deg Celcius"]
});

// METHOD 2: Using await (only works inside another async function)
async function getWeather() {
  let result = await hello(); // Wait for hello() to complete
  console.log(result); // Will print: ["27 Deg Celcius", "18 Deg Celcius"]
}

// ============================================
// IMPORTANT CONCEPTS TO REMEMBER:
// ============================================

// 1. ASYNC functions ALWAYS return a Promise
// 2. AWAIT can ONLY be used inside ASYNC functions
// 3. AWAIT makes JavaScript WAIT for a promise to resolve before moving to next line
// 4. Code outside the async function doesn't wait - it keeps running!
// 5. If you don't use 'await' when calling an async function, you get a Promise, not the result

// ============================================
// PARALLEL vs SEQUENTIAL EXECUTION
// ============================================

// YOUR CODE (Sequential - one after another):
async function sequentialExample() {
  let delhiW = await delhiWeather; // Wait 1 second
  let kanpurW = await kanpurWeather; // Then wait 2 more seconds
  // Total time: 3 seconds
}

// BETTER WAY (Parallel - both at the same time):
async function parallelExample() {
  let delhiWeather = new Promise((resolve) => {
    setTimeout(() => resolve("27 Deg Celcius"), 1000);
  });

  let kanpurWeather = new Promise((resolve) => {
    setTimeout(() => resolve("18 Deg Celcius"), 2000);
  });

  // Start both promises at the same time, then wait for both
  let results = await Promise.all([delhiWeather, kanpurWeather]);
  // Total time: 2 seconds (both run together!)
  return results;
}

// ============================================
// ERROR HANDLING WITH ASYNC/AWAIT
// ============================================

async function withErrorHandling() {
  try {
    let delhiW = await delhiWeather;
    let kanpurW = await kanpurWeather;
    return [delhiW, kanpurW];
  } catch (error) {
    // If any promise rejects, this code runs
    console.log("Error fetching weather:", error);
  }
}

// ============================================
// QUICK REFERENCE:
// ============================================
// async function name() { }  →  Creates an async function (returns Promise)
// await promise             →  Waits for promise to resolve
// try/catch                 →  Handle errors in async functions
// Promise.all([p1, p2])     →  Run multiple promises in parallel
