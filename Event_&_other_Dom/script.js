//this x will be the HTML collections of all the span tags in the document
let x = document.getElementsByTagName("span");

//it shows the element dom tree
console.log(x[0]);

//this will show the element as an object with its properties
console.dir(x[0]);

//first is the id of the span tag
//innerHTML is valid only for the element nodes;
console.log(first.innerHTML);
console.log(first.outerHTML);
