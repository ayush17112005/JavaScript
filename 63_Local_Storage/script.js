// ============================================================================
// LOCAL STORAGE - COMPLETE GUIDE
// ============================================================================

// SET DATA (always stores as string)
localStorage.setItem("username", "JohnDoe");
localStorage.setItem("age", "25");

// GET DATA (returns string or null)
const username = localStorage.getItem("username");
console.log(username); // "JohnDoe"

// DELETE ONE ITEM
localStorage.removeItem("age");

// DELETE ALL
localStorage.clear();

// ============================================================================
// STORING OBJECTS (Important!)
// ============================================================================

// ❌ WRONG - stores "[object Object]"
const user = { name: "John", age: 25 };
localStorage.setItem("user", user); // DON'T DO THIS!

// ✅ CORRECT - convert to JSON string
localStorage.setItem("user", JSON.stringify(user));

// Get it back - convert from JSON string to object
const savedUser = JSON.parse(localStorage.getItem("user"));
console.log(savedUser.name); // "John"

// ============================================================================
// STORING ARRAYS
// ============================================================================

const todos = ["Buy milk", "Code", "Sleep"];

// Save array
localStorage.setItem("todos", JSON.stringify(todos));

// Get array back
const savedTodos = JSON.parse(localStorage.getItem("todos"));
console.log(savedTodos); // ["Buy milk", "Code", "Sleep"]

// ============================================================================
// HELPER FUNCTIONS (Copy-Paste Ready)
// ============================================================================

const Storage = {
  // Save anything (auto converts to JSON)
  set: function (key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  },

  // Get anything (auto converts from JSON)
  get: function (key) {
    const item = localStorage.getItem(key);
    if (item) {
      try {
        return JSON.parse(item);
      } catch (e) {
        return item; // Return as string if not JSON
      }
    }
    return null;
  },

  // Delete
  remove: function (key) {
    localStorage.removeItem(key);
  },

  // Clear all
  clear: function () {
    localStorage.clear();
  },
};

// Usage - SUPER EASY!
Storage.set("user", { name: "John", age: 25 });
Storage.set("todos", ["Task 1", "Task 2"]);
console.log(Storage.get("user")); // { name: "John", age: 25 }

// ============================================================================
// PRACTICAL EXAMPLE 1: Dark Mode
// ============================================================================

function toggleDarkMode() {
  const isDark = Storage.get("darkMode") || false;
  const newMode = !isDark;

  Storage.set("darkMode", newMode);
  document.body.style.backgroundColor = newMode ? "#1a1a1a" : "#fff";
  document.body.style.color = newMode ? "#fff" : "#000";
}

// Load on page load
const darkMode = Storage.get("darkMode");
if (darkMode) toggleDarkMode();

// ============================================================================
// PRACTICAL EXAMPLE 2: Todo List
// ============================================================================

function addTodo(text) {
  const todos = Storage.get("todos") || [];
  todos.push({ id: Date.now(), text: text, done: false });
  Storage.set("todos", todos);
  return todos;
}

function getTodos() {
  return Storage.get("todos") || [];
}

function deleteTodo(id) {
  let todos = getTodos();
  todos = todos.filter((todo) => todo.id !== id);
  Storage.set("todos", todos);
}

// Usage
addTodo("Learn localStorage");
console.log(getTodos());

// ============================================================================
// PRACTICAL EXAMPLE 3: Form Auto-Save
// ============================================================================

function autoSaveForm() {
  const formData = {
    email: document.getElementById("email")?.value,
    message: document.getElementById("message")?.value,
  };
  Storage.set("formDraft", formData);
}

function loadFormDraft() {
  const draft = Storage.get("formDraft");
  if (draft) {
    if (document.getElementById("email"))
      document.getElementById("email").value = draft.email || "";
    if (document.getElementById("message"))
      document.getElementById("message").value = draft.message || "";
  }
}

// Call autoSaveForm() on input change
// Call loadFormDraft() on page load

// ============================================================================
// sessionStorage (Same API, dies when tab closes)
// ============================================================================

sessionStorage.setItem("tempData", "Goes away on tab close");
const temp = sessionStorage.getItem("tempData");
sessionStorage.removeItem("tempData");
sessionStorage.clear();

// ============================================================================
// QUICK REFERENCE
// ============================================================================

/*
BASIC:
    localStorage.setItem("key", "value")     // Save
    localStorage.getItem("key")               // Get
    localStorage.removeItem("key")            // Delete
    localStorage.clear()                      // Delete all

OBJECTS/ARRAYS:
    localStorage.setItem("key", JSON.stringify(obj))
    JSON.parse(localStorage.getItem("key"))

OR USE HELPER:
    Storage.set("key", anything)
    Storage.get("key")
    Storage.remove("key")

WHEN TO USE:
    ✅ User preferences
    ✅ Shopping cart
    ✅ Form drafts
    ✅ Cache data
    ❌ Passwords/sensitive data
*/

console.log("✅ localStorage Guide Loaded!");
