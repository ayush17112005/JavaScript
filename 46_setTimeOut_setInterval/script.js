/*******************************************************
 🕒 JavaScript Timing Functions Tutorial
 setTimeout, clearTimeout, setInterval, clearInterval
*******************************************************/

/*
-------------------------------------------------------
 ✅ setTimeout()
 Runs a function ONCE after a delay (ms)
-------------------------------------------------------
*/

console.log("Start");

setTimeout(() => {
  console.log("Executed after 2 seconds");
}, 2000);

console.log("End");
// Output order:
// Start
// End
// Executed after 2 seconds

/*
-------------------------------------------------------
 ✅ Cancelling setTimeout → clearTimeout()
-------------------------------------------------------
*/
let timeoutId = setTimeout(() => {
  console.log("This will NOT run, because we cleared it");
}, 3000);

clearTimeout(timeoutId); // Cancels the timeout

/*
-------------------------------------------------------
 ✅ setInterval()
 Runs a function repeatedly after a time interval (ms)
-------------------------------------------------------
*/

let counter = 0;

let intervalId = setInterval(() => {
  counter++;
  console.log("Counter:", counter);

  // Stop when counter reaches 5
  if (counter === 5) {
    clearInterval(intervalId);
    console.log("Interval stopped ✅");
  }
}, 1000); // runs every 1 second

/*
-------------------------------------------------------
 📌 Key Notes:
-------------------------------------------------------

setTimeout(fn, time)      → runs ONCE after delay
clearTimeout(id)          → cancels timeout

setInterval(fn, time)     → runs repeatedly
clearInterval(id)         → stops interval

JS is non-blocking → timers run in background
Minimum delay = ~0ms, but executes after sync code

-------------------------------------------------------
*/

/*
-------------------------------------------------------
 🧠 Extra Example — Zero Delay setTimeout
 (still runs AFTER other synchronous code)
-------------------------------------------------------
*/

console.log("A");

setTimeout(() => {
  console.log("B (0ms timeout)");
}, 0);

console.log("C");
// Output: A, C, B
