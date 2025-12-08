// ============================================
// TASK MASTER PRO - JavaScript Challenge
// ============================================
// Your mission: Complete all the TODO sections below
// Use EVERY JavaScript concept you've learned!
// ============================================

// ============================================
// 1. DATA & STATE MANAGEMENT
// ============================================

// TODO: Create an array to store all tasks
let tasks = [];

// TODO: Create a variable to track current filter
let currentFilter = "all";

// TODO: Create a variable for edit mode (will store task ID being edited, or null)
let editingTaskId = null;

// ============================================
// 2. DOM ELEMENT REFERENCES
// ============================================

// TODO: Get references to all DOM elements you'll need:
// - task form (#task-form)
// - task input (#task-input)
// - category select (#category-select)
// - add button (#add-btn)
// - button text span (#btn-text)
// - tasks list container (#tasks-list)
// - empty state (#empty-state)
// - all filter buttons (. filter-btn) - use querySelectorAll
// - clear completed button (#clear-completed-btn)
// - stat elements (#total-tasks, #active-tasks, #completed-tasks, #completion-rate)

// Example:
const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const categorySelect = document.querySelector("#category-select");
const addBtn = document.querySelector("#add-btn");
const btnText = document.querySelector("#btn-text");
const tasksList = document.querySelector("#tasks-list");
const emptyState = document.querySelector("#empty-state");
const filterButtons = document.querySelectorAll(".filter-btn");
const clearCompletedBtn = document.querySelector("#clear-completed-btn");

// Statistics elements
const totalTasksEl = document.querySelector("#total-tasks");
const activeTasksEl = document.querySelector("#active-tasks");
const completedTasksEl = document.querySelector("#completed-tasks");
const completionRateEl = document.querySelector("#completion-rate");
// ============================================
// 3. UTILITY FUNCTIONS
// ============================================

// TODO: Write a function to generate unique IDs
// Function name: generateId()
// Return: A unique ID (you can use Date.now() or Date.now() + Math.random())
// Hint: Use template literals and Math.random()
const generateId = () => {
  const uid =
    Date.now().toString() + Math.floor(Math.random() * 10000).toString();
  console.log(uid);
  return uid;
};

// TODO: Write a function to get category emoji
// Function name: getCategoryEmoji(category)
// Parameter: category (string)
// Return: emoji string based on category
// Categories: personal (🏠), work (💼), shopping (🛒), health (💪), learning (📚)
// Hint: Use switch statement or object lookup
const getCategoryEmoji = (category) => {
  switch (category.toLowerCase()) {
    case "personal":
      return "🏠";
    case "work":
      return "💼";
    case "shopping":
      return "🛒";
    case "health":
      return "💪";
    case "learning":
      return "📚";
    default:
      return "❓";
  }
};

// TODO: Write a function to format date
// Function name: formatDate(timestamp)
// Parameter: timestamp (number)
// Return: formatted date string like "Dec 8, 2025"
// Hint: Use new Date() and toLocaleDateString()
const formatDate = (timestamp) => {
  const date = new Date(timestamp); // ✅ Use the parameter!
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

// ============================================
// 4.  LOCALSTORAGE FUNCTIONS
// ============================================

// TODO: Write a function to save tasks to localStorage
// Function name: saveTasks()
// - Convert tasks array to JSON string
// - Save to localStorage with key 'tasks'
// Hint: Use JSON.stringify() and localStorage.setItem()
const saveTasks = () => {
  try {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  } catch (e) {
    console.log(e);
  }
};

// TODO: Write a function to load tasks from localStorage
// Function name: loadTasks()
// - Get tasks from localStorage
// - Parse JSON and return array
// - If nothing in localStorage, return empty array
// Hint: Use localStorage.getItem() and JSON.parse()
// Don't forget to handle the case when localStorage is empty!
const loadTasks = () => {
  try {
    const storedTasks = localStorage.getItem("tasks");
    return storedTasks ? JSON.parse(storedTasks) : [];
  } catch (e) {
    console.error("Error loading tasks:", e);
    return [];
  }
};
// ============================================
// 5. STATISTICS FUNCTIONS
// ============================================

// TODO: Write a function to calculate and update statistics
// Function name: updateStats()
// Calculate:
// - Total tasks: tasks.length
// - Active tasks: tasks that are NOT completed
// - Completed tasks: tasks that ARE completed
// - Completion rate: (completed / total) * 100, rounded to 1 decimal
// Update the DOM elements with these values
// Hint: Use . filter() method to count active/completed tasks
const updateStats = () => {
  const totalTasks = tasks.length;
  const activeTasks = tasks.filter((task) => task.completed === false).length;
  const completedTasks = tasks.filter((task) => task.completed === true).length;
  const completionRate =
    totalTasks > 0 ? ((completedTasks / totalTasks) * 100).toFixed(1) : 0;

  //Let's update
  totalTasksEl.textContent = totalTasks;
  activeTasksEl.textContent = activeTasks;
  completedTasksEl.textContent = completedTasks;
  completionRateEl.textContent = `${completionRate}%`;
};

// ============================================
// 6.  TASK CRUD OPERATIONS
// ============================================

// TODO: Write a function to create a new task object
// Function name: createTask(title, category)
// Parameters: title (string), category (string)
// Return: task object with properties:
// - id: unique ID (use generateId())
// - title: task title
// - category: task category
// - completed: false
// - createdAt: current timestamp (Date.now())
// Hint: Return an object with all these properties
const createTask = (title, category) => {
  const task = {
    id: generateId(),
    title: title,
    category: category,
    completed: false,
    createdAt: Date.now(),
  };
  return task;
};

// TODO: Write a function to add task to array and save
// Function name: addTask(title, category)
// - Create new task using createTask()
// - Add to tasks array (use . push() or unshift() for adding at start)
// - Save to localStorage
// - Re-render the task list
// - Update statistics
const addTask = (title, category) => {
  const task = createTask(title, category);
  tasks.unshift(task); //new task to the beginnering
  saveTasks();
  renderTasks();
  updateStats();
};

// TODO: Write a function to delete task
// Function name: deleteTask(taskId)
// - Find task index in array (use . findIndex())
// - Remove from array (use .splice())
// - Save to localStorage
// - Re-render
// - Update stats
// Bonus: Add a confirmation dialog before deleting
const deleteTask = (taskId) => {
  // Bonus: Ask for confirmation
  const confirmed = confirm("Are you sure you want to delete this task?");
  if (!confirmed) {
    return; // User cancelled, exit function
  }

  // 1. Find the task index
  const taskIndex = tasks.findIndex((task) => task.id === taskId);

  // 2. Check if task exists
  if (taskIndex === -1) {
    console.error("Task not found!");
    return;
  }

  // 3. Remove from array
  tasks.splice(taskIndex, 1);

  // 4. Save to localStorage
  saveTasks();

  // 5. Re-render
  renderTasks();

  // 6. Update stats
  updateStats();
};
// TODO: Write a function to toggle task completion
// Function name: toggleTask(taskId)
// - Find task in array (use .find())
// - Toggle its completed property (true <-> false)
// - Save to localStorage
// - Re-render
// - Update stats
const toggleTask = (taskId) => {
  // Find the task
  const task = tasks.find((task) => task.id === taskId);

  // Check if task exists
  if (!task) {
    console.error("Task not found!");
    return;
  }

  // Toggle completed status
  task.completed = !task.completed;

  // Save, render, update
  saveTasks();
  renderTasks();
  updateStats();
};

// TODO: Write a function to start editing a task
// Function name: startEdit(taskId)
// - Find the task by ID
// - Set editingTaskId to this task's ID
// - Populate the input field with task title
// - Change category select to task's category
// - Change button text to "Update Task"
// - Focus on the input field
// Hint: Use . find() to get the task
const startEdit = (taskId) => {
  const task = tasks.find((task) => task.id === taskId);
  if (!task) {
    console.error("Task not found!");
    return;
  }
  editingTaskId = taskId;
  taskInput.value = task.title;
  categorySelect.value = task.category;
  btnText.textContent = "Update Task";
  taskInput.focus();
};

// TODO: Write a function to update an existing task
// Function name: updateTask(taskId, newTitle, newCategory)
// - Find task in array
// - Update its title and category
// - Reset editingTaskId to null
// - Change button text back to "Add Task"
// - Save, re-render, update stats
const updateTask = (taskId, newTitle, newCategory) => {
  const task = tasks.find((task) => task.id === taskId);
  if (!task) {
    console.error("Task not found!");
    return;
  }
  task.title = newTitle;
  task.category = newCategory;
  editingTaskId = null;
  btnText.textContent = "Add Task";
  saveTasks();
  renderTasks();
  updateStats();
};

// TODO: Write a function to cancel editing
// Function name: cancelEdit()
// - Reset editingTaskId to null
// - Clear the input field
// - Reset category select to first option
// - Change button text back to "Add Task"

const cancelEdit = () => {
  editingTaskId = null;
  taskInput.value = "";
  categorySelect.value = categorySelect.options[0].value;
  btnText.textContent = "Add Task";
};
// ============================================
// 7. FILTERING FUNCTIONS
// ============================================

// TODO: Write a function to filter tasks
// Function name: getFilteredTasks()
// Return: filtered array based on currentFilter value
// Filters:
// - 'all': return all tasks
// - 'active': return tasks where completed is false
// - 'completed': return tasks where completed is true
// - category name: return tasks where category matches
// Hint: Use . filter() method and switch/if statements
const getFilteredTasks = () => {
  if (currentFilter === "all") {
    return tasks;
  } else if (currentFilter === "active") {
    const activeTasks = tasks.filter((task) => task.completed === false);
    return activeTasks;
  } else if (currentFilter === "completed") {
    const completedTasks = tasks.filter((task) => task.completed === true);
    return completedTasks;
  } else {
    return tasks.filter((task) => task.category === currentFilter);
  }
};
// ============================================
// 8.  RENDERING FUNCTIONS
// ============================================

// TODO: Write a function to create HTML for a single task
// Function name: createTaskHTML(task)
// Parameter: task object
// Return: HTML string for the task item
// Include:
// - Checkbox (checked if task. completed)
// - Task title
// - Category badge with emoji
// - Date created
// - Edit button
// - Delete button
// Add classes:
// - 'task-item' (add 'completed' class if task.completed)
// - data-id attribute with task.id
// Hint: Use template literals for HTML string
// Example structure (fill in the details):
// `<div class="task-item ${task.completed ? 'completed' : ''}" data-id="${task.id}">
//     <input type="checkbox" class="task-checkbox" ${task.completed ?  'checked' : ''}>
//     <div class="task-content">
//         <div class="task-title">${task.title}</div>
//         <div class="task-meta">
//             <span class="task-category">${getCategoryEmoji(task.category)} ${task.category}</span>
//             <span class="task-date">${formatDate(task. createdAt)}</span>
//         </div>
//     </div>
//     <div class="task-actions">
//         <button class="edit-btn">✏️ Edit</button>
//         <button class="delete-btn">🗑️ Delete</button>
//     </div>
// </div>`
const createTaskHTML = (task) => {
  return `
    <div class="task-item ${task.completed ? "completed" : ""}" data-id="${
    task.id
  }">
      <input type="checkbox" class="task-checkbox" ${
        task.completed ? "checked" : ""
      }>
      <div class="task-content">
        <div class="task-title">${task.title}</div>
        <div class="task-meta">
          <span class="task-category">${getCategoryEmoji(task.category)} ${
    task.category
  }</span>
          <span class="task-date">${formatDate(task.createdAt)}</span>
        </div>
      </div>
      <div class="task-actions">
        <button class="edit-btn">✏️ Edit</button>
        <button class="delete-btn">🗑️ Delete</button>
      </div>
    </div>
  `;
};

// TODO: Write a function to render all tasks
// Function name: renderTasks()
// Steps:
// 1. Get filtered tasks array
// 2. If array is empty, show empty state and hide tasks list
// 3. If array has tasks, hide empty state and show tasks list
// 4. Use . map() to convert each task to HTML string
// 5. Join all HTML strings
// 6. Set innerHTML of tasks list container
// Hint: Use .map() and . join('') to create HTML
const renderTasks = () => {
  //1. Get Filtered tasks
  const filteredTasks = getFilteredTasks();

  //2.If not tasks show empty state;
  if (filteredTasks.length === 0) {
    tasksList.innerHTML = ""; //clear the list
    emptyState.classList.remove("hidden");
    return;
  }

  //3. We have tasks to show
  emptyState.classList.add("hidden");

  //4.Create the HTML for all the tasks
  // 4. Create HTML for ALL tasks
  const tasksHTML = filteredTasks
    .map((task) => createTaskHTML(task)) // Convert each task to HTML
    .join(""); // Join all HTML strings together

  //5. Update the DOM
  tasksList.innerHTML = tasksHTML;
};
// ============================================
// 9. EVENT LISTENERS
// ============================================

// TODO: Add submit event listener to the form
// When form is submitted:
// 1. Prevent default form submission
// 2.  Get input value and trim it
// 3. Get selected category
// 4. If input is empty, return (don't add task)
// 5. Check if we're in edit mode (editingTaskId is not null)
//    - If editing: call updateTask()
//    - If not editing: call addTask()
// 6.  Clear the input field
// 7. Focus back on input
taskForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const input_val = taskInput.value.trim();
  const selected_category = categorySelect.value;
  if (input_val === "") {
    return;
  }
  if (editingTaskId !== null) {
    updateTask(editingTaskId, input_val, selected_category);
  } else {
    addTask(input_val, selected_category);
  }
  taskInput.value = "";
  taskInput.focus();
});

// TODO: Add click event listener to tasks list container (Event Delegation!)
// When clicked:
// 1. Check if clicked element is a checkbox
//    - Get the task ID from parent element's data-id attribute
//    - Call toggleTask(taskId)
// 2.  Check if clicked element is edit button
//    - Get task ID
//    - Call startEdit(taskId)
// 3. Check if clicked element is delete button
//    - Get task ID
//    - Call deleteTask(taskId)
// Hint: Use event. target to check what was clicked
// Hint: Use .closest('. task-item') to get parent task element
tasksList.addEventListener("click", (e) => {
  //the element that was clicked
  console.log(e.target);
  const clickedEl = e.target;
  if (clickedEl.classList.contains("task-checkbox")) {
    //checkbox clicked
    const taskId = clickedEl.closest(".task-item").dataset.id;
    toggleTask(taskId);
  }

  if (clickedEl.classList.contains("edit-btn")) {
    const taskId = clickedEl.closest(".task-item").dataset.id;
    startEdit(taskId);
  }

  if (clickedEl.classList.contains("delete-btn")) {
    const taskId = clickedEl.closest(".task-item").dataset.id;
    deleteTask(taskId);
  }
});

// TODO: Add click event listeners to all filter buttons
// When clicked:
// 1. Remove 'active' class from all filter buttons
// 2. Add 'active' class to clicked button
// 3. Get filter value from button's data-filter attribute
// 4. Update currentFilter variable
// 5. Re-render tasks
// Hint: Use forEach to loop through all filter buttons
// Hint: Use event.target.dataset.filter to get filter value
filterButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    // ← Event listener starts
    // Remove active from all
    filterButtons.forEach((btn) => btn.classList.remove("active"));

    // Add active to clicked
    const clickedBtn = e.target;
    clickedBtn.classList.add("active");

    // Update filter and render
    currentFilter = clickedBtn.dataset.filter;
    renderTasks();
  });
});
// TODO: Add click event listener to clear completed button
// When clicked:
// 1. Filter out all completed tasks (keep only active ones)
// 2. Update tasks array
// 3. Save to localStorage
// 4. Re-render
// 5. Update stats
// Bonus: Add confirmation dialog
// Hint: Use . filter() to keep only tasks where completed is false
clearCompletedBtn.addEventListener("click", () => {
  const confirmed = confirm(
    "Are you sure you want to clear all completed tasks?"
  );
  if (confirmed) {
    tasks = tasks.filter((task) => !task.completed);
    saveTasks();
    renderTasks();
    updateStats();
  }
});

// TODO: Add keyboard event listener for 'Escape' key
// When Escape is pressed while editing:
// - Call cancelEdit()
// Hint: Listen on document, check event.key === 'Escape'
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && editingTaskId !== null) {
    cancelEdit();
  }
});
// ============================================
// 10. INITIALIZATION
// ============================================

// TODO: Write initialization function
// Function name: init()
// Steps:
// 1. Load tasks from localStorage and assign to tasks array
// 2.  Render tasks
// 3. Update statistics
// 4. Add all event listeners
const init = () => {
  tasks = loadTasks();
  renderTasks();
  updateStats();
};

// TODO: Call init() when DOM is fully loaded
// Hint: Use DOMContentLoaded event or just call init() at the end
document.addEventListener("DOMContentLoaded", init);
