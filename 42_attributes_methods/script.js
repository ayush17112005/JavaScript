let first = document.getElementById("first");

//getAttribute
let a = first.getAttribute("class");
console.log(a);

//hasAttribute
let b = first.hasAttribute("class");
console.log(b);

//setAttribute
// first.setAttribute("hidden", "true");

//removeAttribute
first.removeAttribute("class");

//see the index.html as well for better understanding of the below code
let second = document.getElementById("second");

console.log(second.attributes);
console.log(second.dataset);
console.log(second.dataset.player);
console.log(second.dataset.game);
