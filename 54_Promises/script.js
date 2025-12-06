let promise = new Promise(function (resolve, reject) {
  alert("I'm alert in promise");
  resolve(56);
});

console.log("Hello one");

setTimeout(function () {
  console.log("Hello two");
}, 2000);

console.log("hello three");

console.log(promise);
