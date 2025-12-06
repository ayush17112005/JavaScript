/********************************************
 * PROMISE CHAINING — Beginner Example
 ********************************************/

// function step1() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       console.log("Step 1 completed");
//       resolve(true);
//     }, 1000);
//   });
// }

// function step2() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       console.log("Step 2 completed");
//       resolve(true);
//     }, 1000);
//   });
// }

// function step3() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       console.log("Step 3 completed");
//       resolve(true);
//     }, 1000);
//   });
// }

// //chaining
// step1()
//   .then(() => step2())
//   .then(() => step3())
//   .then(() => console.log("All steps finished"))
//   .catch(() => console.log("An error occurred"));

/********************************************
 * REAL WORLD — Pizza Order Example
 ********************************************/

function orderPizza() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("🍕 Order placed");
      resolve();
    }, 800);
  });
}

function cookPizza() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const ovenWorking = true; // change to true to test success

      if (ovenWorking) {
        console.log("🔥 Pizza cooked");
        resolve();
      } else {
        reject("🔥 Oven broke down!");
      }
    }, 1000);
  });
}

function deliverPizza() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("🚚 Pizza delivered");
      resolve();
    }, 800);
  });
}

orderPizza()
  .then(() => cookPizza())
  .then(() => deliverPizza())
  .then(() => console.log("✅ Enjoy your pizza!"))
  .catch((err) => console.log("❌ Order failed:", err));
