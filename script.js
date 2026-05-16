const taskForm = document.getElementById("taskForm");
const titleInput = document.getElementById("titleInput");
const priorityInput = document.getElementById("priorityInput");
const dateInput = document.getElementById("dateInput");
const searchInput = document.getElementById("searchInput");
const filterInput = document.getElementById("filterInput");
const clearCompletedBtn = document.getElementById("clearCompletedBtn");
const taskList = document.getElementById("taskList");

const totalCount = document.getElementById("totalCount");
const completedCount = document.getElementById("completedCount");
const activeCount = document.getElementById("activeCount");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask(title, priority, dueDate) {
  const task = {
    id: Date.now(),
    title,
    priority,
    dueDate,
    completed: false
  };

  tasks.push(task);
  saveTasks();
  renderTasks();
}

function toggleTask(id) {
  tasks = tasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  saveTasks();
  renderTasks();
}

function getFilteredTasks() {
  const search = searchInput.value.toLowerCase();
  const filter = filterInput.value;

  return tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(search);
    const matchesFilter =
      filter === "all" ||
      (filter === "active" && !task.completed) ||
      (filter === "completed" && task.completed);

    return matchesSearch && matchesFilter;
  });
}

function updateStats() {
  totalCount.textContent = tasks.length;
  completedCount.textContent = tasks.filter(task => task.completed).length;
  activeCount.textContent = tasks.filter(task => !task.completed).length;
}

function priorityClass(priority) {
  return `priority-${priority.toLowerCase()}`;
}

function renderTasks() {
  taskList.innerHTML = "";
  const visibleTasks = getFilteredTasks();

  visibleTasks.forEach(task => {
    const li = document.createElement("li");
    li.className = `task-item ${task.completed ? "completed" : ""}`;

    li.innerHTML = `
      <div>
        <div class="task-title">${task.title}</div>
        <div class="task-meta">
          Priority: <span class="${priorityClass(task.priority)}">${task.priority}</span>
          | Due: ${task.dueDate}
        </div>
      </div>
      <div class="actions">
        <button onclick="toggleTask(${task.id})">${task.completed ? "Undo" : "Done"}</button>
        <button onclick="deleteTask(${task.id})">Delete</button>
      </div>
    `;

    taskList.appendChild(li);
  });

  updateStats();
}

taskForm.addEventListener("submit", event => {
  event.preventDefault();
  addTask(titleInput.value.trim(), priorityInput.value, dateInput.value);
  taskForm.reset();
  priorityInput.value = "Medium";
});

searchInput.addEventListener("input", renderTasks);
filterInput.addEventListener("change", renderTasks);

clearCompletedBtn.addEventListener("click", () => {
  tasks = tasks.filter(task => !task.completed);
  saveTasks();
  renderTasks();
});

renderTasks();
