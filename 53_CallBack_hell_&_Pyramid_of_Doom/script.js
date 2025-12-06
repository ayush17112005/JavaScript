/*
✅ Callback Hell — What is it?

When callbacks get nested inside callbacks too deeply,
making code messy, hard to read, and hard to debug.

Basically:

One async task needs another…

and that needs another…

and another…

You end up with:

👉 deeply indented code
👉 hard to read
👉 hard to maintain
👉 looks like a staircase to hell 😈

This is callback hell.

doA(function(){
    doB(function(){
        doC(function(){
            doD(function(){
                // blah blah
            });
        });
    });
});


✅ Callback Hell Example (you will understand easily)

Imagine you want to:

Login user ✅

Get profile ✅

Get posts ✅

Show posts ✅

loginUser("Ayushman", function(user){
  getUserProfile(user, function(profile){
    getPosts(profile.id, function(posts){
      displayPosts(posts, function(){
        console.log("Done!");
      });
    });
  });
});


😖 Problems with Callback Hell
| Problem        | Meaning                          |
| -------------- | -------------------------------- |
| Hard to read   | Too many nested functions        |
| Hard to debug  | Trace errors is painful          |
| Hard to scale  | Adding more steps breaks brain   |
| Logic confuses | Which callback belongs to which? |

✅ Solution

🔥 Promises
🔥 Async / Await

They fix callback hell by making async code look like normal code:
*/
