//---------------- Question 1 ----------------//
/*


let age = prompt("Please enter your age: ");
age = Number.parseInt(age);
if (age > 18) {
  alert("You can drive");
} else {
  alert("you can't drive");
}


*/
//---------------- Question 2 & 3----------------//
/*


let runAgain = true;
while (runAgain) {
  let age = prompt("Please enter your age: ");
  age = Number.parseInt(age);
  if (age < 0) {
    console.error("Age cannot be negative");
    break;
  }
  if (age > 18) {
    alert("You can drive");
  } else {
    alert("you can't drive");
  }
  //this will ask the user if they want to play again and store the response in runAgain
  runAgain = confirm("Do you want to play again?");
}


*/

//---------------- Question 4 ----------------//
/*
//If number is greater than 4, open google.com in the same tab
let num = prompt("Please enter a number: ");
num = Number.parseInt(num);
if (num > 4) {
  location.href = "https://www.google.com";
}

*/

//---------------- Question 5 ----------------//
//Change the background color of the page to the color entered by the user
let color = prompt("Please enter a color: ");
document.body.style.backgroundColor = color;
