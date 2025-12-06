/***************************************
 📌 Browser Events — Quick Summary
 Events = actions that happen in the browser, 
 we "listen" and "respond" with JS
***************************************/

/*
 ✅ 1. CLICK EVENT
*/
let btn = document.getElementById("clickBtn");

btn.addEventListener("click", () => {
  console.log("Button is clicked");
  alert("You clicked the button!");
});

/* ✅ 2. Input Event: Fires whenever user types
 */

let inputBox = document.getElementById("inputBox");
inputBox.addEventListener("input", (event) => {
  console.log("User typed: ", event.target.value);
});

/*
 ✅ 3. MOUSEOVER EVENT (hover)
*/

let hoverArea = document.getElementById("hoverBox");
hoverArea.addEventListener("mouseover", () => {
  hoverArea.style.backgroundColor = "red";
  console.log("Mouse is over the box");
});

/*
 ✅ 4. MOUSEOUT EVENT (when mouse leaves)
*/
document.getElementById("hoverBox").addEventListener("mouseout", () => {
  console.log("Mouse left the box");
});

/*
 ✅ 5. KEYDOWN EVENT (detect keyboard)
*/
document.addEventListener("keydown", (event) => {
  console.log("Key pressed:", event.key);
});

/*
 ✅ 6. LOAD EVENT (when page fully loads)
*/
window.addEventListener("load", () => {
  console.log("Page fully loaded ✅");
});

/*
 ✅ 7. SCROLL EVENT
*/
window.addEventListener("scroll", () => {
  console.log("Page is scrolling...");
});

/*
 ✅ 8. RESIZE EVENT (browser window resized)
*/
window.addEventListener("resize", () => {
  console.log("Window size changed");
});
