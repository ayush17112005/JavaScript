// ============================================================================
// COOKIES - ESSENTIAL GUIDE
// ============================================================================

// ============================================================================
// 1. READING COOKIES
// ============================================================================

// Get all cookies (returns a string)
console.log("All cookies:", document.cookie);
// Output: "username=JohnDoe; sessionId=abc123"

// Why you see blank?
// - New browsers/incognito mode have no cookies by default
// - Some browsers block cookies in file:// protocol
// - Need to run on a server (localhost or live server)

// ============================================================================
// 2. SETTING COOKIES
// ============================================================================

// Basic cookie (expires when browser closes)
document.cookie = "username=JohnDoe";

// Cookie with expiration date
document.cookie = "username=JohnDoe; expires=Fri, 31 Dec 2025 23:59:59 GMT";

// Cookie with path (available site-wide)
document.cookie = "username=JohnDoe; path=/";

// Complete cookie
document.cookie =
  "sessionId=abc123; expires=Fri, 31 Dec 2025 23:59:59 GMT; path=/";

console.log("After setting:", document.cookie);

// ============================================================================
// 3. SETTING COOKIES WITH DAYS (Easier Way)
// ============================================================================

function setCookie(name, value, days) {
  let expires = "";

  if (days) {
    const date = new Date();
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
    expires = "; expires=" + date.toUTCString();
  }

  document.cookie = name + "=" + value + expires + "; path=/";
}

// Usage - cookie expires in 7 days
setCookie("username", "JohnDoe", 7);
setCookie("theme", "dark", 30);

console.log("Cookies:", document.cookie);

// ============================================================================
// 4. GETTING A SPECIFIC COOKIE
// ============================================================================

function getCookie(name) {
  // Add = to match exact name
  const nameEQ = name + "=";

  // Split all cookies into array
  const cookiesArray = document.cookie.split(";");

  // Find the cookie we want
  for (let i = 0; i < cookiesArray.length; i++) {
    let cookie = cookiesArray[i].trim(); // Remove spaces

    // Check if this cookie starts with our name
    if (cookie.indexOf(nameEQ) === 0) {
      // Return the value (remove the name part)
      return cookie.substring(nameEQ.length);
    }
  }

  return null; // Cookie not found
}

// Usage
const username = getCookie("username");
console.log("Username:", username); // "JohnDoe"

const theme = getCookie("theme");
console.log("Theme:", theme); // "dark"

// ============================================================================
// 5.  DELETING COOKIES
// ============================================================================

function deleteCookie(name) {
  // Set expiration to past date
  document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
}

// Usage
deleteCookie("username");
console.log("After delete:", document.cookie);

// ============================================================================
// 6. CHECK IF COOKIE EXISTS
// ============================================================================

function cookieExists(name) {
  return getCookie(name) !== null;
}

// Usage
if (cookieExists("username")) {
  console.log("User is logged in");
} else {
  console.log("User is not logged in");
}

// ============================================================================
// 7.  PRACTICAL EXAMPLE - REMEMBER USERNAME
// ============================================================================

function saveUsername() {
  const username = "JohnDoe";
  setCookie("username", username, 30); // Save for 30 days
  console.log("Username saved!");
}

function loadUsername() {
  const username = getCookie("username");

  if (username) {
    console.log("Welcome back,", username);
    return username;
  } else {
    console.log("No saved username");
    return null;
  }
}

// Uncomment to test
// saveUsername();
// loadUsername();

// ============================================================================
// 8. PRACTICAL EXAMPLE - DARK MODE TOGGLE
// ============================================================================

function toggleTheme() {
  const currentTheme = getCookie("theme") || "light";
  const newTheme = currentTheme === "light" ? "dark" : "light";

  setCookie("theme", newTheme, 365); // Save for 1 year
  applyTheme(newTheme);
}

function applyTheme(theme) {
  if (theme === "dark") {
    document.body.style.backgroundColor = "#1a1a1a";
    document.body.style.color = "#ffffff";
    console.log("Dark theme applied");
  } else {
    document.body.style.backgroundColor = "#ffffff";
    document.body.style.color = "#000000";
    console.log("Light theme applied");
  }
}

function loadTheme() {
  const theme = getCookie("theme") || "light";
  applyTheme(theme);
}

// Uncomment to test
// loadTheme(); // Load saved theme on page load
// toggleTheme(); // Toggle between themes

// ============================================================================
// 9. PRACTICAL EXAMPLE - VISIT COUNTER
// ============================================================================

function trackVisits() {
  let visits = getCookie("visitCount");

  if (visits) {
    visits = parseInt(visits) + 1;
  } else {
    visits = 1;
  }

  setCookie("visitCount", visits, 365);
  console.log(`You've visited ${visits} times`);

  return visits;
}

// Uncomment to test
// trackVisits();

// ============================================================================
// 10. PRACTICAL EXAMPLE - SIMPLE LOGIN SYSTEM
// ============================================================================

function login(username, password) {
  // In real app, check with server
  if (password === "12345") {
    setCookie("loggedIn", "true", 1); // 1 day
    setCookie("username", username, 1);
    console.log("Login successful!");
    return true;
  } else {
    console.log("Login failed!");
    return false;
  }
}

function logout() {
  deleteCookie("loggedIn");
  deleteCookie("username");
  console.log("Logged out!");
}

function isLoggedIn() {
  return getCookie("loggedIn") === "true";
}

function getCurrentUser() {
  if (isLoggedIn()) {
    return getCookie("username");
  }
  return null;
}

// Uncomment to test
// login("JohnDoe", "12345");
// console.log("Logged in? ", isLoggedIn());
// console.log("Current user:", getCurrentUser());
// logout();

// ============================================================================
// 11. COMPLETE HELPER OBJECT (Copy-Paste Ready)
// ============================================================================

const Cookies = {
  // Set cookie
  set: function (name, value, days) {
    let expires = "";
    if (days) {
      const date = new Date();
      date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
      expires = "; expires=" + date.toUTCString();
    }
    document.cookie = name + "=" + value + expires + "; path=/";
  },

  // Get cookie
  get: function (name) {
    const nameEQ = name + "=";
    const cookies = document.cookie.split(";");
    for (let i = 0; i < cookies.length; i++) {
      let cookie = cookies[i].trim();
      if (cookie.indexOf(nameEQ) === 0) {
        return cookie.substring(nameEQ.length);
      }
    }
    return null;
  },

  // Delete cookie
  delete: function (name) {
    document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
  },

  // Check if exists
  exists: function (name) {
    return this.get(name) !== null;
  },
};

// Usage - SUPER EASY!
Cookies.set("username", "JohnDoe", 7);
console.log("Username:", Cookies.get("username"));
console.log("Exists? ", Cookies.exists("username"));
Cookies.delete("username");

// ============================================================================
// 12. WHY YOU SEE BLANK (TROUBLESHOOTING)
// ============================================================================

console.log("=== TROUBLESHOOTING ===");

// Check if cookies are enabled
if (navigator.cookieEnabled) {
  console.log("✅ Cookies are ENABLED");
} else {
  console.log("❌ Cookies are DISABLED");
}

// Set a test cookie
document.cookie = "test=working; path=/";

// Check if it was set
if (document.cookie.indexOf("test=working") !== -1) {
  console.log("✅ Cookies are WORKING");
} else {
  console.log("❌ Cookies NOT working");
  console.log("Reasons:");
  console.log("- Using file:// protocol (use Live Server)");
  console.log("- Browser blocking cookies");
  console.log("- Incognito/Private mode");
}

console.log("Current cookies:", document.cookie);

// ============================================================================
// QUICK REFERENCE
// ============================================================================

/*
SET COOKIE:
    document.cookie = "name=value; expires=DATE; path=/";
    OR
    Cookies.set("name", "value", days);

GET COOKIE:
    Cookies.get("name");

DELETE COOKIE:
    Cookies. delete("name");

CHECK EXISTS:
    Cookies.exists("name");

COMMON USES:
    - Remember login
    - Save preferences (theme, language)
    - Track visits
    - Shopping cart
    - Analytics

IMPORTANT:
    - Run on server (not file://)
    - Max 4KB per cookie
    - Can't store sensitive data (passwords, credit cards)
    - Users can delete cookies anytime
*/

console.log("✅ Cookies Guide Loaded!");
