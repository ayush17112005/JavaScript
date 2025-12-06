let t = document.body.firstElementChild.firstElementChild;
console.log(t);
console.log(t.rows);
//And there are many more properties and methods to explore! just see the documentation
console.log(t.rows[0]);
console.log(t.rows[0].cells);
console.log(t.rows[0].cells[0]);

//and there are also ways to access these elements more directly
console.log(t.rows[0].cells[0].innerHTML);
