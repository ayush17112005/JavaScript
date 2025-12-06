// ============================================================================
// HOISTING - COMPLETE GUIDE
// ============================================================================

// ============================================================================
// 1. VAR HOISTING (Declaration moved up, value stays)
// ============================================================================

console.log(x); // undefined (not error!)
var x = 5;
console.log(x); // 5

// What JavaScript actually does:
var x; // Declaration hoisted to top
console.log(x); // undefined
x = 5; // Assignment stays here
console.log(x); // 5

// ============================================================================
// 2. LET & CONST HOISTING (Temporal Dead Zone)
// ============================================================================

// ❌ ERROR - Cannot access before initialization
console.log(y); // ReferenceError
let y = 10;

// ❌ ERROR - Same with const
console.log(z); // ReferenceError
const z = 20;

// Why?  Temporal Dead Zone (TDZ)
// - let/const ARE hoisted
// - But can't use them before declaration line
// - Period between hoisting and declaration = TDZ

// ============================================================================
// 3. FUNCTION HOISTING (Entire function moved up)
// ============================================================================

// ✅ WORKS - Function declaration hoisted completely
sayHi(); // "Hi!"

function sayHi() {
  console.log("Hi!");
}

// What JavaScript does:
function sayHi() {
  // Entire function moved to top
  console.log("Hi!");
}
sayHi();

// ============================================================================
// 4. FUNCTION EXPRESSION (NOT hoisted)
// ============================================================================

// ❌ ERROR - Variable hoisted, but value (function) is not
greet(); // TypeError: greet is not a function

var greet = function () {
  console.log("Hello!");
};

// What JavaScript does:
var greet; // Only declaration hoisted
greet(); // undefined() → Error!
greet = function () {
  // Assignment stays here
  console.log("Hello!");
};

// ============================================================================
// 5. ARROW FUNCTIONS (NOT hoisted)
// ============================================================================

// ❌ ERROR - Same as function expression
sayBye(); // TypeError

const sayBye = () => {
  console.log("Bye!");
};

// ============================================================================
// SUMMARY TABLE
// ============================================================================

/*
┌──────────────────┬─────────────┬─────────────────────┐
│ Type             │ Hoisted?     │ Can use before?      │
├──────────────────┼─────────────┼─────────────────────┤
│ var              │ ✅ Yes      │ ✅ Yes (undefined)  │
│ let              │ ✅ Yes      │ ❌ No (TDZ)         │
│ const            │ ✅ Yes      │ ❌ No (TDZ)         │
│ function         │ ✅ Yes      │ ✅ Yes (complete)   │
│ function expr    │ ⚠️  Partial │ ❌ No               │
│ arrow function   │ ⚠️  Partial │ ❌ No               │
└──────────────────┴─────────────┴─────────────────────┘
*/

// ============================================================================
// BEST PRACTICES
// ============================================================================

// ✅ DO THIS - Declare at top, avoid confusion
const name = "John";
let age = 25;

function greet() {
  console.log("Hello!");
}

greet();
console.log(name, age);

// ❌ DON'T DO THIS - Rely on hoisting
console.log(messyVar); // undefined (confusing!)
var messyVar = "bad practice";

console.log("✅ Hoisting Notes Complete!");
