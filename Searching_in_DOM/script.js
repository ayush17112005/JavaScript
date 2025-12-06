//Changing the card-title to red
let cardTitle = document.getElementsByClassName("card-title")[0]; //or we can access the same by id
cardTitle.style.color = "red";

let cardTitleById = document.getElementById("card-title-id");
cardTitleById.style.color = "blue";

//as when we use getElementsByClassName it returns an HTMLCollection which is similar to an array but not exactly an array
//so we can use for loop to iterate through it
let cardTexts = document.getElementsByClassName("card-title");
for (let i = 0; i < cardTexts.length; i++) {
  cardTexts[i].style.fontWeight = "bold";
}
