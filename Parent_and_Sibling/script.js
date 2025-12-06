console.log(document.body.firstChild);
a = document.body.firstChild;
console.log(a.parentNode); //Return the parent node of any type (element, text, documetnt, etc);
console.log(a.parentElement); //Return the parent element only (if the parent is not an element, it will return null);
console.log(a.firstChild.nextSibling); //Return the next sibling of any type (element, text, documetnt, etc);
