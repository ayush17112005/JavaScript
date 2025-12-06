// ============================================================================
// FETCH API - CLEAN & ESSENTIAL GUIDE
// ============================================================================

// ============================================================================
// BASIC GET REQUEST - Fetching Data
// ============================================================================

// Simple way with . then()
function basicFetch() {
  fetch("https://jsonplaceholder.typicode.com/posts/1")
    .then((response) => response.json())
    .then((data) => console.log(data))
    .catch((error) => console.log(error));
}

// Modern way with async/await (RECOMMENDED)
async function modernFetch() {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts/1"
    );
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.log("Error:", error);
  }
}

// Uncomment to run
// modernFetch();

// ============================================================================
// GET MULTIPLE ITEMS
// ============================================================================

async function fetchMultipleItems() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");
    const posts = await response.json();

    console.log("Total posts:", posts.length);
    console.log("First 5:", posts.slice(0, 5));
  } catch (error) {
    console.log("Error:", error);
  }
}

// Uncomment to run
// fetchMultipleItems();

// ============================================================================
// DISPLAY DATA IN HTML
// ============================================================================

async function displayPosts() {
  try {
    // Show loading
    document.body.innerHTML = "<h2>Loading...</h2>";

    // Fetch data
    const response = await fetch("https://jsonplaceholder. typicode.com/posts");
    const posts = await response.json();

    // Clear and create container
    document.body.innerHTML = "";
    const container = document.createElement("div");
    container.style.padding = "20px";

    // Add title
    const title = document.createElement("h1");
    title.textContent = "Blog Posts";
    container.appendChild(title);

    // Display first 10 posts
    posts.slice(0, 10).forEach((post) => {
      const postDiv = document.createElement("div");
      postDiv.style.border = "1px solid #ccc";
      postDiv.style.padding = "15px";
      postDiv.style.marginBottom = "10px";
      postDiv.style.borderRadius = "5px";

      postDiv.innerHTML = `
                <h3>${post.title}</h3>
                <p>${post.body}</p>
            `;

      container.appendChild(postDiv);
    });

    document.body.appendChild(container);
  } catch (error) {
    document.body.innerHTML = `<h2 style="color: red;">Error: ${error.message}</h2>`;
  }
}

// Uncomment to run
// displayPosts();

// ============================================================================
// POST REQUEST - Create New Data
// ============================================================================

async function createPost() {
  try {
    const newPost = {
      title: "My New Post",
      body: "This is my post content",
      userId: 1,
    };

    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newPost),
    });

    const data = await response.json();
    console.log("Created:", data);
  } catch (error) {
    console.log("Error:", error);
  }
}

// Uncomment to run
// createPost();

// ============================================================================
// PUT REQUEST - Update Complete Data
// ============================================================================

async function updatePost() {
  try {
    const updatedPost = {
      id: 1,
      title: "Updated Title",
      body: "Updated content",
      userId: 1,
    };

    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts/1",
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedPost),
      }
    );

    const data = await response.json();
    console.log("Updated:", data);
  } catch (error) {
    console.log("Error:", error);
  }
}

// Uncomment to run
// updatePost();

// ============================================================================
// PATCH REQUEST - Update Partial Data
// ============================================================================

async function partialUpdate() {
  try {
    const updates = {
      title: "Only Title Changed",
    };

    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts/1",
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updates),
      }
    );

    const data = await response.json();
    console.log("Updated:", data);
  } catch (error) {
    console.log("Error:", error);
  }
}

// Uncomment to run
// partialUpdate();

// ============================================================================
// DELETE REQUEST - Remove Data
// ============================================================================

async function deletePost() {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts/1",
      {
        method: "DELETE",
      }
    );

    console.log("Deleted!  Status:", response.status);
  } catch (error) {
    console.log("Error:", error);
  }
}

// Uncomment to run
// deletePost();

// ============================================================================
// ERROR HANDLING - Check Response Status
// ============================================================================

async function fetchWithErrorCheck() {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode. com/posts/1"
    );

    // Check if request was successful
    if (!response.ok) {
      throw new Error(`HTTP Error!  Status: ${response.status}`);
    }

    const data = await response.json();
    console.log("Data:", data);
  } catch (error) {
    console.log("Error:", error.message);
  }
}

// Uncomment to run
// fetchWithErrorCheck();

// ============================================================================
// QUERY PARAMETERS - Filter Data
// ============================================================================

async function fetchWithParams() {
  try {
    // Get posts from specific user
    const userId = 1;
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/posts?userId=${userId}`
    );
    const posts = await response.json();

    console.log(`User ${userId} posts:`, posts);
  } catch (error) {
    console.log("Error:", error);
  }
}

// Uncomment to run
// fetchWithParams();

// ============================================================================
// DIFFERENT ENDPOINTS
// ============================================================================

// Fetch users
async function fetchUsers() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const users = await response.json();

    users.forEach((user) => {
      console.log(`${user.name} - ${user.email}`);
    });
  } catch (error) {
    console.log("Error:", error);
  }
}

// Fetch comments
async function fetchComments() {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/comments? postId=1"
    );
    const comments = await response.json();

    console.log("Comments:", comments);
  } catch (error) {
    console.log("Error:", error);
  }
}

// Fetch todos
async function fetchTodos() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos");
    const todos = await response.json();

    const completed = todos.filter((todo) => todo.completed);
    console.log(`Completed: ${completed.length}/${todos.length}`);
  } catch (error) {
    console.log("Error:", error);
  }
}

// Uncomment to run
// fetchUsers();
// fetchComments();
// fetchTodos();

// ============================================================================
// MULTIPLE REQUESTS - One After Another
// ============================================================================

async function fetchUserAndPosts() {
  try {
    // First get user
    const userRes = await fetch("https://jsonplaceholder.typicode.com/users/1");
    const user = await userRes.json();

    // Then get their posts
    const postsRes = await fetch(
      `https://jsonplaceholder.typicode.com/posts?userId=${user.id}`
    );
    const posts = await postsRes.json();

    console.log(`${user.name} has ${posts.length} posts`);
  } catch (error) {
    console.log("Error:", error);
  }
}

// Uncomment to run
// fetchUserAndPosts();

// ============================================================================
// PARALLEL REQUESTS - All at Same Time (Faster!)
// ============================================================================

async function fetchParallel() {
  try {
    // Fetch all at once
    const [usersRes, postsRes, todosRes] = await Promise.all([
      fetch("https://jsonplaceholder.typicode.com/users"),
      fetch("https://jsonplaceholder.typicode.com/posts"),
      fetch("https://jsonplaceholder.typicode.com/todos"),
    ]);

    // Convert to JSON
    const users = await usersRes.json();
    const posts = await postsRes.json();
    const todos = await todosRes.json();

    console.log("Users:", users.length);
    console.log("Posts:", posts.length);
    console.log("Todos:", todos.length);
  } catch (error) {
    console.log("Error:", error);
  }
}

// Uncomment to run
// fetchParallel();

// ============================================================================
// COMPLETE TODO APP EXAMPLE
// ============================================================================

async function todoApp() {
  try {
    document.body.innerHTML = '<h2 style="text-align:center;">Loading...</h2>';

    const response = await fetch("https://jsonplaceholder.typicode. com/todos");
    const todos = await response.json();

    document.body.innerHTML = "";
    const container = document.createElement("div");
    container.style.maxWidth = "600px";
    container.style.margin = "50px auto";
    container.style.padding = "20px";

    const title = document.createElement("h1");
    title.textContent = "📝 Todo List";
    title.style.textAlign = "center";
    container.appendChild(title);

    // Display first 20 todos
    todos.slice(0, 20).forEach((todo) => {
      const todoDiv = document.createElement("div");
      todoDiv.style.padding = "10px";
      todoDiv.style.marginBottom = "10px";
      todoDiv.style.border = "1px solid #ddd";
      todoDiv.style.borderRadius = "5px";
      todoDiv.style.display = "flex";
      todoDiv.style.alignItems = "center";
      todoDiv.style.backgroundColor = todo.completed ? "#d4edda" : "#fff";

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = todo.completed;
      checkbox.style.marginRight = "10px";

      const text = document.createElement("span");
      text.textContent = todo.title;
      text.style.flex = "1";
      text.style.textDecoration = todo.completed ? "line-through" : "none";

      todoDiv.appendChild(checkbox);
      todoDiv.appendChild(text);
      container.appendChild(todoDiv);
    });

    document.body.appendChild(container);
  } catch (error) {
    document.body.innerHTML = `<h2 style="color:red;">Error: ${error.message}</h2>`;
  }
}

// Uncomment to run
// todoApp();

// ============================================================================
// QUICK REFERENCE
// ============================================================================

/*
GET (fetch data):
    const res = await fetch('url');
    const data = await res.json();

POST (create):
    const res = await fetch('url', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: 'value' })
    });

PUT (full update):
    method: 'PUT'

PATCH (partial update):
    method: 'PATCH'

DELETE (remove):
    method: 'DELETE'

Error handling:
    if (!response.ok) throw new Error('Failed');

JSONPlaceholder endpoints:
    /posts, /users, /comments, /todos, /albums, /photos
*/

console.log("✅ Fetch API Guide Loaded!  Uncomment functions to run them.");
