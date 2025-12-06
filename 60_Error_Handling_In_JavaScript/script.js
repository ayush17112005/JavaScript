// ============================================
// ERROR HANDLING IN JAVASCRIPT - STUDY NOTES
// ============================================

// WHAT IS ERROR HANDLING?
// - Sometimes our code breaks or encounters problems
// - Error handling helps us deal with these problems gracefully
// - Instead of the entire program crashing, we can handle the error and keep going

// ============================================
// PART 1: WHAT ARE ERRORS?
// ============================================

// Errors are problems that happen when code runs
// For example:

// This will cause an error because 'x' is not defined
// console.log(x); // ❌ Error: x is not defined

// This will cause an error because you can't divide by a string
// let result = 10 / "hello"; // ❌ NaN (Not a Number)

// This will cause an error because the function doesn't exist
// myFunction(); // ❌ Error: myFunction is not defined

// ============================================
// PART 2: THE TRY-CATCH BLOCK (Basic Syntax)
// ============================================

// TRY-CATCH structure:
// try {
//   // Put the code that MIGHT cause an error here
// } catch (error) {
//   // If an error happens, this code runs
//   // 'error' contains information about what went wrong
// }

// Simple Example:
console.log("Program started");

try {
  console.log("Trying to run some code...");
  console.log(x); // This will cause an error because 'x' doesn't exist
  console.log("This line will NEVER run"); // Because error happened above
} catch (error) {
  console.log("Oops! An error occurred!");
  console.log("Error message:", error.message); // Prints: x is not defined
}

console.log("Program continues running!"); // This WILL run!

// ============================================
// PART 3: HOW TRY-CATCH WORKS (Step by Step)
// ============================================

// Step 1: JavaScript tries to run code inside the 'try' block
// Step 2: If NO error happens, the 'catch' block is SKIPPED
// Step 3: If an error DOES happen, JavaScript immediately JUMPS to the 'catch' block
// Step 4: The rest of the 'try' block is SKIPPED
// Step 5: Code after the try-catch continues normally

// Example to understand the flow:
try {
  console.log("Step 1: This runs fine");
  console.log("Step 2: This also runs fine");
  let result = 10 / 0; // This is okay (gives Infinity)
  console.log("Step 3:", result);
  console.log("Step 4: All good so far");
  // No error occurred, so catch block will be skipped
} catch (error) {
  console.log("This WON'T run because no error happened");
}

console.log("Program continues...");

// ============================================
// PART 4: THE ERROR OBJECT
// ============================================

// When an error happens, JavaScript creates an 'error object'
// This object contains useful information:

try {
  let num = 10;
  num.toUpperCase(); // Error: numbers don't have toUpperCase method
} catch (error) {
  console.log("Error name:", error.name); // "TypeError"
  console.log("Error message:", error.message); // "num.toUpperCase is not a function"
  console.log("Full error:", error); // Complete error object
}

// Common error properties:
// - error.name → Type of error (TypeError, ReferenceError, etc.)
// - error.message → Description of what went wrong
// - error.stack → Shows where the error happened (for debugging)

// ============================================
// PART 5: REAL-WORLD EXAMPLES
// ============================================

// Example 1: Parsing JSON (very common use case)
let jsonString = '{"name": "Rahul", "age": 20}'; // Valid JSON

try {
  let userData = JSON.parse(jsonString);
  console.log("User name:", userData.name); // Works fine!
} catch (error) {
  console.log("Invalid JSON format!");
}

// Example with invalid JSON:
let badJSON = "{name: Rahul}"; // Missing quotes - invalid JSON!

try {
  let data = JSON.parse(badJSON);
  console.log(data);
} catch (error) {
  console.log("Error parsing JSON:", error.message);
  // This catches the error and program doesn't crash!
}

// Example 2: Division function with error handling
function divide(a, b) {
  try {
    if (b === 0) {
      throw new Error("Cannot divide by zero!"); // We create our own error
    }
    return a / b;
  } catch (error) {
    console.log("Error in division:", error.message);
    return null; // Return null instead of crashing
  }
}

console.log(divide(10, 2)); // 5
console.log(divide(10, 0)); // Catches error, prints message, returns null

// ============================================
// PART 6: THROWING YOUR OWN ERRORS
// ============================================

// You can create your own errors using 'throw'
// This is useful when you want to stop code if something is wrong

function checkAge(age) {
  try {
    if (age < 0) {
      throw new Error("Age cannot be negative!");
    }
    if (age < 18) {
      throw new Error("You must be 18 or older!");
    }
    console.log("Access granted!");
  } catch (error) {
    console.log("Problem:", error.message);
  }
}

checkAge(25); // "Access granted!"
checkAge(15); // "Problem: You must be 18 or older!"
checkAge(-5); // "Problem: Age cannot be negative!"

// ============================================
// PART 7: TRY-CATCH-FINALLY
// ============================================

// FINALLY block ALWAYS runs, no matter what
// - Runs if no error occurs
// - Runs if error occurs
// - Runs even if you use 'return' in try or catch

// Syntax:
// try {
//   // Code that might error
// } catch (error) {
//   // Handle the error
// } finally {
//   // This ALWAYS runs (useful for cleanup)
// }

function processData() {
  try {
    console.log("Opening file...");
    // Some code that might fail
    throw new Error("File not found!");
    console.log("This won't run");
  } catch (error) {
    console.log("Error:", error.message);
  } finally {
    console.log("Closing file..."); // This ALWAYS runs
    // Used for cleanup (closing files, connections, etc.)
  }
}

processData();
// Output:
// "Opening file..."
// "Error: File not found!"
// "Closing file..."

// ============================================
// PART 8: TRY-CATCH WITH ASYNC/AWAIT
// ============================================

// Very important for handling errors in async functions!

async function fetchWeather() {
  try {
    let response = await fetch("https://api.weather.com/data");
    let data = await response.json();
    console.log(data);
  } catch (error) {
    console.log("Failed to fetch weather:", error.message);
    // If API fails, we handle it gracefully
  }
}

// Another example with promises:
async function getUser(userId) {
  try {
    // Simulate an API call
    let userData = await new Promise((resolve, reject) => {
      setTimeout(() => {
        if (userId < 1) {
          reject(new Error("Invalid user ID")); // Simulate error
        } else {
          resolve({ id: userId, name: "Rahul" });
        }
      }, 1000);
    });

    console.log("User data:", userData);
    return userData;
  } catch (error) {
    console.log("Error fetching user:", error.message);
    return null;
  }
}

getUser(5); // Works fine
getUser(-1); // Catches error

// ============================================
// PART 9: COMMON MISTAKES TO AVOID
// ============================================

// Mistake 1: Empty catch block (BAD!)
try {
  // some code
} catch (error) {
  // Nothing here - error is silently ignored!
  // This is bad because you don't know what went wrong
}

// Better approach:
try {
  // some code
} catch (error) {
  console.log("Error:", error.message); // At least log it!
}

// Mistake 2: Catching errors you can't handle
try {
  // some code
} catch (error) {
  console.log("Something went wrong"); // Too vague!
  // Be specific about what went wrong
}

// Mistake 3: Not using try-catch with async/await
async function badExample() {
  let data = await fetch("url"); // If this fails, entire program crashes!
}

async function goodExample() {
  try {
    let data = await fetch("url");
  } catch (error) {
    console.log("Fetch failed:", error.message); // Handled gracefully
  }
}

// ============================================
// PART 10: QUICK REFERENCE & TIPS
// ============================================

// Basic structure:
try {
  // Code that might cause error
} catch (error) {
  // Handle the error
} finally {
  // Always runs (optional)
}

// When to use try-catch:
// ✅ When parsing JSON
// ✅ When working with APIs (fetch, axios)
// ✅ When reading files
// ✅ When doing operations that might fail
// ✅ With async/await functions

// Important points:
// 1. Only code in try block is protected
// 2. Catch block only runs if error occurs
// 3. Finally block always runs (optional)
// 4. You can throw your own errors with 'throw'
// 5. Always use try-catch with async/await!

// ============================================
// PRACTICE EXERCISE
// ============================================

// Try to understand this complete example:
function calculator(operation, a, b) {
  try {
    // Input validation
    if (typeof a !== "number" || typeof b !== "number") {
      throw new Error("Both inputs must be numbers!");
    }

    // Perform operation
    let result;
    switch (operation) {
      case "add":
        result = a + b;
        break;
      case "subtract":
        result = a - b;
        break;
      case "multiply":
        result = a * b;
        break;
      case "divide":
        if (b === 0) {
          throw new Error("Cannot divide by zero!");
        }
        result = a / b;
        break;
      default:
        throw new Error("Invalid operation!");
    }

    console.log("Result:", result);
    return result;
  } catch (error) {
    console.log("Calculator Error:", error.message);
    return null;
  } finally {
    console.log("Calculation attempt completed");
  }
}

// Test the calculator:
calculator("add", 5, 3); // Works!
calculator("divide", 10, 0); // Catches divide by zero error
calculator("multiply", 5, "hi"); // Catches type error
calculator("power", 2, 3); // Catches invalid operation

// You're all set! Practice these examples and you'll master error handling! 💪
