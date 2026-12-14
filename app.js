// App ki saari state ek hi jagah rakhi hai
const STORAGE_KEY = "taskflow_tasks";
let tasks = load();
let currentFilter = "all";

// DOM elements ko select kar rahe hain
const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const taskCounter = document.getElementById("task-counter");
const filterButtons = document.querySelectorAll(".filter-btn");
const clearDoneBtn = document.getElementById("clear-done");

// localStorage se tasks load karne ka function (corrupted data se bachne ke liye try/catch)
function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    return [];
  }
}

// Tasks array ko JSON string banakar localStorage me save karna
function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error("Data save nahi ho paya:", error);
  }
}

// Har change par list aur counter ko array se dobara banana
function render() {
  // Active filter ke hisaab se tasks filter karna
  const visibleTasks = tasks.filter((task) => {
    if (currentFilter === "active") return !task.done;
    if (currentFilter === "done") return task.done;
    return true;
  });

  // Agar koi task na ho toh friendly empty-state message dikhana
  if (visibleTasks.length === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.className = "empty-state";
    emptyItem.textContent =
      tasks.length === 0
        ? "No tasks yet. Add one above!"
        : "No tasks in this filter.";
    taskList.replaceChildren(emptyItem);
  } else {
    // Purani list ko saaf karke naye elements banana
    const items = visibleTasks.map((task) => {
      const li = document.createElement("li");
      li.className = task.done ? "task-item done" : "task-item";
      li.dataset.id = String(task.id);

      // User ka text hamesha textContent se dikhana (XSS se bachne ke liye)
      const span = document.createElement("span");
      span.className = "task-text";
      span.textContent = task.text;

      const toggleBtn = document.createElement("button");
      toggleBtn.type = "button";
      toggleBtn.className = "btn-toggle";
      toggleBtn.dataset.action = "toggle";
      toggleBtn.textContent = task.done ? "Undo" : "Done";

      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.className = "btn-delete";
      deleteBtn.dataset.action = "delete";
      deleteBtn.textContent = "Delete";

      li.append(span, toggleBtn, deleteBtn);
      return li;
    });

    taskList.replaceChildren(...items);
  }

  // Bache hue (incomplete) tasks ka counter update karna
  const remainingCount = tasks.filter((task) => !task.done).length;
  if (tasks.length > 0 && remainingCount === 0) {
    taskCounter.textContent = "All done 🎉";
  } else {
    taskCounter.textContent = `${remainingCount} tasks left`;
  }
}

// Form submit hone par naya task add karna (Enter key bhi form submit karti hai)
taskForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const cleanText = taskInput.value.trim();
  if (!cleanText) return; // Empty ya sirf spaces wala task reject karna

  tasks.push({
    id: Date.now(),
    text: cleanText,
    done: false,
  });

  taskInput.value = "";
  save();
  render();
});

// Event delegation: poori list par ek hi click listener
taskList.addEventListener("click", (event) => {
  const actionBtn = event.target.closest("button[data-action]");
  if (!actionBtn) return;

  const parentLi = actionBtn.closest("li[data-id]");
  if (!parentLi) return;

  const taskId = Number(parentLi.dataset.id);
  const action = actionBtn.dataset.action;

  if (action === "toggle") {
    tasks = tasks.map((task) =>
      task.id === taskId ? { ...task, done: !task.done } : task
    );
  } else if (action === "delete") {
    tasks = tasks.filter((task) => task.id !== taskId);
  }

  save();
  render();
});

// Filter buttons (All, Active, Done) handle karna
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter;

    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    render();
  });
});

// Saare completed tasks ek saath hatana
clearDoneBtn.addEventListener("click", () => {
  tasks = tasks.filter((task) => !task.done);
  save();
  render();
});

// Page load hote hi pehli baar UI render karna
render();
