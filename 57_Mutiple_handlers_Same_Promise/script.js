//Getting the output element
let ele = document.getElementById("output");

// A simple promise
let myPromise = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("✅ Promise finished");
  }, 1000);
});

// Attaching multiple handlers to the SAME promise

myPromise.then((result) => {
  console.log("Handler 1:", result);
  ele.innerHTML += `<p>Handler 1: ${result}</p>`;
});

myPromise.then((result) => {
  console.log("Handler 2:", result);
  ele.innerHTML += `<p>Handler 2: ${result}</p>`;
});

myPromise.then((result) => {
  console.log("Handler 3:", result);
  ele.innerHTML += `<p>Handler 3: ${result}</p>`;
});

/*
❗Important Note

This is not promise chaining.

Here, each .then() is attached directly to the same promise, not to each other.

So they all run independently once the promise resolves.


*/
