// ============================================================================
// CLOSURES - COMPLETE GUIDE
// ============================================================================

// ============================================================================
// 1.  BASIC CLOSURE
// ============================================================================

function outer() {
  const message = "Hello"; // Outer variable

  function inner() {
    console.log(message); // Inner function accessing outer variable
  }

  return inner;
}

const myFunc = outer(); // outer() finishes executing
myFunc(); // "Hello" - Still remembers 'message'!

// Why? inner() has a CLOSURE over 'message'

// ============================================================================
// 2. PRACTICAL EXAMPLE - Counter
// ============================================================================

function createCounter() {
  let count = 0; // Private variable

  return function () {
    count++; // Remembers and updates count
    return count;
  };
}

const counter = createCounter();
console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3

// count is private - can't access directly
console.log(count); // Error: count is not defined

// ============================================================================
// 3. MULTIPLE CLOSURES (Independent)
// ============================================================================

const counter1 = createCounter();
const counter2 = createCounter();

console.log(counter1()); // 1
console.log(counter1()); // 2
console.log(counter2()); // 1 (separate closure!)
console.log(counter1()); // 3

// ============================================================================
// 4. CLOSURE WITH PARAMETERS
// ============================================================================

function greeting(message) {
  return function (name) {
    console.log(`${message}, ${name}!`);
  };
}

const sayHi = greeting("Hi");
const sayHello = greeting("Hello");

sayHi("John"); // "Hi, John!"
sayHello("Jane"); // "Hello, Jane!"

// ============================================================================
// 5.  PRACTICAL - Private Variables
// ============================================================================

function bankAccount(initialBalance) {
  let balance = initialBalance; // Private!

  return {
    deposit: function (amount) {
      balance += amount;
      return balance;
    },

    withdraw: function (amount) {
      if (amount <= balance) {
        balance -= amount;
        return balance;
      }
      return "Insufficient funds";
    },

    getBalance: function () {
      return balance;
    },
  };
}

const myAccount = bankAccount(100);
console.log(myAccount.deposit(50)); // 150
console.log(myAccount.withdraw(30)); // 120
console.log(myAccount.getBalance()); // 120
console.log(myAccount.balance); // undefined (private!)

// ============================================================================
// 6. PRACTICAL - Function Factory
// ============================================================================

function multiplier(factor) {
  return function (number) {
    return number * factor;
  };
}

const double = multiplier(2);
const triple = multiplier(3);

console.log(double(5)); // 10
console.log(triple(5)); // 15

// ============================================================================
// 7. COMMON MISTAKE - Loop with var
// ============================================================================

// ❌ WRONG - All functions share same 'i'
for (var i = 1; i <= 3; i++) {
  setTimeout(function () {
    console.log(i); // 4, 4, 4 (all remember last value)
  }, 1000);
}

// ✅ CORRECT - Use let (block scope)
for (let j = 1; j <= 3; j++) {
  setTimeout(function () {
    console.log(j); // 1, 2, 3 (each has own closure)
  }, 1000);
}

// ✅ CORRECT - Use closure with var
for (var k = 1; k <= 3; k++) {
  (function (num) {
    setTimeout(function () {
      console.log(num); // 1, 2, 3
    }, 1000);
  })(k);
}

// ============================================================================
// 8.  PRACTICAL - Once Function (Run only once)
// ============================================================================

function once(fn) {
  let called = false;
  let result;

  return function (...args) {
    if (!called) {
      called = true;
      result = fn(...args);
    }
    return result;
  };
}

const initialize = once(() => {
  console.log("Initializing...");
  return "Done";
});

console.log(initialize()); // "Initializing..." + "Done"
console.log(initialize()); // "Done" (doesn't run again)

// ============================================================================
// 9. PRACTICAL - Memoization (Cache Results)
// ============================================================================

function memoize(fn) {
  const cache = {}; // Remembered by closure

  return function (n) {
    if (n in cache) {
      console.log("From cache");
      return cache[n];
    }

    console.log("Calculating...");
    const result = fn(n);
    cache[n] = result;
    return result;
  };
}

const slowSquare = memoize((n) => n * n);

console.log(slowSquare(5)); // "Calculating..." + 25
console.log(slowSquare(5)); // "From cache" + 25

// ============================================================================
// 10. PRACTICAL - TODO App with Closures
// ============================================================================

function TodoList() {
  let todos = []; // Private array
  let nextId = 1;

  return {
    add: function (text) {
      const todo = { id: nextId++, text: text, done: false };
      todos.push(todo);
      return todo;
    },

    remove: function (id) {
      todos = todos.filter((todo) => todo.id !== id);
    },

    toggle: function (id) {
      const todo = todos.find((todo) => todo.id === id);
      if (todo) todo.done = !todo.done;
    },

    getAll: function () {
      return [...todos]; // Return copy (keep original private)
    },
  };
}

const myTodos = TodoList();
myTodos.add("Learn closures");
myTodos.add("Build project");
console.log(myTodos.getAll());
myTodos.toggle(1);
console.log(myTodos.getAll());

// ============================================================================
// REAL-WORLD USE CASES
// ============================================================================

/*
1. Data Privacy (private variables)
2. Event Handlers (remember context)
3. Callbacks (remember outer scope)
4. Function Factories
5. Memoization/Caching
6. Module Pattern
7. Currying
*/

// ============================================================================
// QUICK REFERENCE
// ============================================================================

/*
WHAT IS CLOSURE?
    Function + Its Lexical Environment (outer variables)

WHY IT HAPPENS?
    Inner function remembers outer scope

WHEN TO USE? 
    ✅ Private variables
    ✅ Factory functions
    ✅ Event handlers
    ✅ Callbacks
    ✅ Data encapsulation

COMMON PATTERN:
    function outer() {
        let privateVar = "secret";
        
        return function inner() {
            console. log(privateVar); // Closure! 
        };
    }

KEY POINT:
    Closures remember variables by REFERENCE, not value
*/

console.log("✅ Closures Guide Complete!");
