let ele = document.getElementById("output");

let p1 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Promise 1 resolved");
  }, 1000);
});

let p2 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Promise 2 resolved");
  }, 2000);
});

let p3 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Promise 3 resolved");
  }, 3000);
});

//-------------------------------PROMISE API--------------------------------------
/*
| Method                 | Meaning                                                       |
| ---------------------- | ------------------------------------------------------------- |
| `Promise.all()`        | Wait for **all** promises → fail fast ❌                       |
| `Promise.allSettled()` | Wait for all → never fails ✅                                  |
| `Promise.race()`       | First promise to finish wins 🏁                               |
| `Promise.any()`        | First **successful** promise wins 🎯 (fails only if all fail) |
| `Promise.resolve()`    | Create a resolved promise immediately ✅                       |
| `Promise.reject()`     | Create a rejected promise immediately ❌                       |
*/

let combinedPromise = Promise.all([p1, p2, p3]);
combinedPromise.then((messages) => {
  console.log(messages);
  ele.innerHTML = messages.join("<br>");
});

//Note if any of the promises reject, Promise.all rejects immediately.

//-------------------------------------------------------------------------------
let allSettledPromise = Promise.allSettled([p1, p2, p3]);
allSettledPromise.then((results) => {
  console.log(results);
  ele.innerHTML = results
    .map((result) =>
      result.status === "fulfilled" ? result.value : "Promise rejected"
    )
    .join("<br>");
});

//-------------------------------------------------------------------------------
let racePromise = Promise.race([p1, p2, p3]);
racePromise.then((message) => {
  console.log(message);
  ele.innerHTML = message;
});
//-------------------------------------------------------------------------------
let anyPromise = Promise.any([p1, p2, p3]); //Note: if all promises reject, this will reject
anyPromise.then((message) => {
  console.log(message);
  ele.innerHTML = message;
});
//-------------------------------------------------------------------------------
let resolvedPromise = Promise.resolve("Immediate resolved value");
resolvedPromise.then((message) => {
  console.log(message);
  ele.innerHTML = message;
});
//-------------------------------------------------------------------------------
let rejectedPromise = Promise.reject("Immediate rejected value");
rejectedPromise.catch((message) => {
  console.log(message);
  ele.innerHTML = message;
});
