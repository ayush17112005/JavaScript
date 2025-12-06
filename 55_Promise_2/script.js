let p1 = new Promise((resolve, reject) => {
  console.log("Promise is pending");
  setTimeout(() => {
    // console.log("I'm promise and i'm fullfilled");
    resolve(true);
  }, 2000);
});

let p2 = new Promise((resolve, reject) => {
  console.log("Promise is pending");
  setTimeout(() => {
    // console.log("I'm promise and i'm rejected");
    reject(new Error("i am error"));
  }, 2000);
});

p1.then((value) => {
  console.log(value);
});
p2.catch((error) => {
  console.log("Some error occurred in p2: " + error);
});
