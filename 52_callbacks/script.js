console.log("✅ Callbacks Tutorial Started");

/*****************************************
 ✅ 1. SIMPLE CALLBACK EXAMPLE
******************************************/

function sayHello() {
  console.log("Hello from callback!");
}

function greet(callbackFunction) {
  console.log("Inside greet function...");
  callbackFunction(); // calling the callback
}

document.getElementById("btn1").addEventListener("click", () => {
  greet(sayHello); // passing sayHello as callback
});

/*****************************************
 ✅ 2. ASYNC CALLBACK (setTimeout example)
******************************************/

function fetchData(callbackFn) {
  console.log("Fetching data...");

  setTimeout(() => {
    console.log("Data fetched ✅");
    callbackFn(); // calling callback after delay
  }, 2000); // 2 seconds
}

function showData() {
  console.log("Showing data on screen...");
}

document.getElementById("btn2").addEventListener("click", () => {
  fetchData(showData);
});

/*****************************************
 ✅ 3. CALLBACK ERROR HANDLING
  pattern: callback(error, data)
******************************************/

function getUser(callbackFn) {
  let error = true; // change to false to see success case

  if (error) {
    callbackFn("❌ Error: User not found", null);
  } else {
    callbackFn(null, { name: "Ayushman", roll: 101 });
  }
}

// Run immediately to show error handling
getUser((err, data) => {
  if (err) {
    console.log(err);
  } else {
    console.log("User:", data);
  }
});

console.log("✅ Code Loaded — Click buttons!");

//Why callbacks are important with real life code example
/*
Case 1: ❌ Without Callback (Not possible realistically)
We try to get user, but JS won't wait:

function getUser() {
  setTimeout(() => {
    return { name: "Ayushman" };
  }, 2000);
}

const user = getUser(); 
console.log(user); // ❌ undefined
Why undefined?
setTimeout finishes later, but code moves ahead.

✅ Correct Way: Using a Callback
function getUser(callback) {
  console.log("Fetching user from server...");

  setTimeout(() => {
    let user = { name: "Ayushman", role: "Student" };
    callback(user); // send the data back
  }, 2000);
}

getUser((user) => {
  console.log("User fetched ✅");
  console.log("Hello " + user.name);
});
*/
