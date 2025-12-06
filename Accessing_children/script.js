console.log(document);
console.log(document.body);
console.log(document.body.firstChild); //gives the first child node of body
console.log(document.body.lastChild);

// To access all child nodes: It looks like an array but it's not exactly an array
// it's a collections but we can use Array.from(collections) to convert it into an array
console.log(document.body.childNodes);
//So
console.log(document.body.childNodes[0]); //this will give the first child node
