// ---------- 1. Grab the elements we need from the page (the DOM) ----------
const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const summary = document.getElementById("summary");
const emptyMessage = document.getElementById("empty");
const clearButton = document.getElementById("clear-done");
const filterButtons = document.querySelectorAll(".filter");

// ---------- 2. State: the single source of truth ----------
const STORAGE_KEY = "task-tracker:tasks";
let tasks = loadTasks();      // array of { id, text, done }
let currentFilter = "all";    // "all" | "active" | "done"

// ---------- 3. Saving and loading (localStorage only stores text) ----------
function loadTasks() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch (error) {
    return []; // corrupted or blocked storage: start fresh
  }
}

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error("Could not save tasks:", error);
  }
}

// ---------- 4. Actions: change the state, save it, redraw the screen ----------
function addTask(text) {
  tasks.push({ id: Date.now(), text: text, done: false });
  update();
}

function toggleTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (task) task.done = !task.done;
  update();
}

function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  update();
}

function clearCompleted() {
  tasks = tasks.filter((t) => !t.done);
  update();
}

function setFilter(filter) {
  currentFilter = filter;
  render();
}

function update() {
  saveTasks();
  render();
}

// ---------- 5. Drawing the screen from the state ----------
function visibleTasks() {
  if (currentFilter === "active") return tasks.filter((t) => !t.done);
  if (currentFilter === "done") return tasks.filter((t) => t.done);
  return tasks;
}

function getEmptyText() {
  if (tasks.length === 0) return "Nothing here yet. Add your first task above.";
  if (currentFilter === "active") return "No active tasks. Everything is done.";
  return "No completed tasks yet.";
}

function render() {
  list.innerHTML = "";
  const shown = visibleTasks();

  shown.forEach((task) => {
    const item = document.createElement("li");
    item.className = "task" + (task.done ? " is-done" : "");

    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.addEventListener("change", () => toggleTask(task.id));

    const text = document.createElement("span");
    text.textContent = task.text; // textContent (not innerHTML) keeps user input safe

    label.append(checkbox, text);

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete";
    deleteButton.textContent = "Delete";
    deleteButton.setAttribute("aria-label", "Delete task: " + task.text);
    deleteButton.addEventListener("click", () => deleteTask(task.id));

    item.append(label, deleteButton);
    list.appendChild(item);
  });

  const doneCount = tasks.filter((t) => t.done).length;
  summary.textContent =
    tasks.length === 0 ? "No tasks yet." : doneCount + " of " + tasks.length + " done";

  emptyMessage.hidden = shown.length > 0;
  emptyMessage.textContent = getEmptyText();
  clearButton.disabled = doneCount === 0;

  filterButtons.forEach((button) => {
    const isActive = button.dataset.filter === currentFilter;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

// ---------- 6. Events: what the user does ----------
form.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the browser from reloading the page
  const text = input.value.trim();
  if (!text) return;
  addTask(text);
  input.value = "";
  input.focus();
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => setFilter(button.dataset.filter));
});

clearButton.addEventListener("click", clearCompleted);

// ---------- 7. First draw when the page opens ----------
render();
