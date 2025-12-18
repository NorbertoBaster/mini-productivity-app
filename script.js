// ==============================
// STATE
// ==============================
const state = {
  tasks: [],
  filter: "all",
  sort: "created", // created | dueDate | priority
  theme: "light",
  editingTaskId: null
};

// ==============================
// STORAGE
// ==============================
function saveState() {
  localStorage.setItem("todoState", JSON.stringify(state));
}

function loadState() {
  const saved = localStorage.getItem("todoState");
  if (saved) Object.assign(state, JSON.parse(saved));
}

// ==============================
// HELPERS
// ==============================
function isOverdue(task) {
  if (!task.dueDate || task.completed) return false;

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return new Date(task.dueDate) < today;
}

function formatDueDate(dateString) {
  return new Date(dateString).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric"
  });
}

function priorityWeight(priority) {
  return { high: 3, medium: 2, low: 1 }[priority];
}

// ==============================
// TASK OPERATIONS
// ==============================
function addTask(title, priority, dueDate) {
  state.tasks.push({
    id: crypto.randomUUID(),
    title,
    completed: false,
    priority,
    dueDate,
    createdAt: Date.now()
  });
  saveState();
  render();
}

function toggleTask(id) {
  const task = state.tasks.find(t => t.id === id);
  if (!task) return;
  task.completed = !task.completed;
  saveState();
  render();
}

function deleteTask(id) {
  state.tasks = state.tasks.filter(t => t.id !== id);
  saveState();
  render();
}

function updateTaskTitle(id, newTitle) {
  const task = state.tasks.find(t => t.id === id);
  if (task && newTitle) task.title = newTitle;
  state.editingTaskId = null;
  saveState();
  render();
}

// ==============================
// DERIVED TASKS
// ==============================
function getVisibleTasks() {
  let tasks = [...state.tasks];

  // FILTER
  if (state.filter === "active") {
    tasks = tasks.filter(t => !t.completed);
  }
  if (state.filter === "completed") {
    tasks = tasks.filter(t => t.completed);
  }

  // SORT
  if (state.sort === "dueDate") {
    tasks.sort((a, b) => {
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;
      return new Date(a.dueDate) - new Date(b.dueDate);
    });
  }

  if (state.sort === "priority") {
    tasks.sort(
      (a, b) => priorityWeight(b.priority) - priorityWeight(a.priority)
    );
  }

  if (state.sort === "created") {
    tasks.sort((a, b) => b.createdAt - a.createdAt);
  }

  return tasks;
}

// ==============================
// THEME
// ==============================
function applyTheme() {
  document.documentElement.setAttribute("data-theme", state.theme);
  document.getElementById("themeToggle").textContent =
    state.theme === "dark" ? "☀️" : "🌙";
}

// ==============================
// RENDERING
// ==============================
function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  const tasks = getVisibleTasks();

  if (tasks.length === 0) {
    const empty = document.createElement("li");
    empty.textContent = "No tasks here yet.";
    empty.style.opacity = "0.6";
    list.appendChild(empty);
    return;
  }

  tasks.forEach(task => {
    const overdue = isOverdue(task);

    const li = document.createElement("li");
    li.className = `task priority-${task.priority}
      ${task.completed ? "completed" : ""}
      ${overdue ? "overdue" : ""}`;

    const left = document.createElement("div");
    left.className = "task-left";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.addEventListener("change", () => toggleTask(task.id));

    let titleEl;
    if (state.editingTaskId === task.id) {
      titleEl = document.createElement("input");
      titleEl.className = "edit-input";
      titleEl.value = task.title;
      setTimeout(() => titleEl.focus(), 0);

      titleEl.addEventListener("keydown", e => {
        if (e.key === "Enter")
          updateTaskTitle(task.id, titleEl.value.trim());
        if (e.key === "Escape") {
          state.editingTaskId = null;
          render();
        }
      });

      titleEl.addEventListener("blur", () =>
        updateTaskTitle(task.id, titleEl.value.trim())
      );
    } else {
      titleEl = document.createElement("span");
      titleEl.className = "task-title";
      titleEl.textContent = task.title;
      titleEl.addEventListener("dblclick", () => {
        state.editingTaskId = task.id;
        render();
      });
    }

    left.appendChild(checkbox);
    left.appendChild(titleEl);

    if (task.dueDate) {
      const due = document.createElement("small");
      due.className = "due-date";
      due.textContent = formatDueDate(task.dueDate);
      if (overdue) due.classList.add("overdue-date");
      left.appendChild(due);
    }

    const del = document.createElement("button");
    del.textContent = "✕";
    del.addEventListener("click", () => deleteTask(task.id));

    li.appendChild(left);
    li.appendChild(del);
    list.appendChild(li);
  });
}

function renderStats() {
  const total = state.tasks.length;
  const completed = state.tasks.filter(t => t.completed).length;
  const remaining = total - completed;

  document.getElementById("taskCount").textContent =
    `${remaining} task${remaining !== 1 ? "s" : ""} left`;

  const progress = total === 0 ? 0 : Math.round((completed / total) * 100);
  const bar = document.querySelector(".progress-bar");
  bar.style.width = progress + "%";
  bar.setAttribute("aria-valuenow", progress);
}


function render() {
  renderTasks();
  renderStats();
  applyTheme();
}

// ==============================
// EVENTS
// ==============================
document.getElementById("addTaskBtn").addEventListener("click", () => {
  const title = taskTitle.value.trim();
  if (!title) return;
  addTask(title, taskPriority.value, taskDueDate.value);
  taskTitle.value = "";
});

document.querySelectorAll(".filters button").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelector(".filters .active")?.classList.remove("active");
    btn.classList.add("active");
    state.filter = btn.dataset.filter;
    render();
  });
});

document.getElementById("sortSelect").addEventListener("change", e => {
  state.sort = e.target.value;
  saveState();
  render();
});

document.getElementById("themeToggle").addEventListener("click", () => {
  state.theme = state.theme === "light" ? "dark" : "light";
  saveState();
  applyTheme();
});

// ==============================
// INIT
// ==============================
loadState();
applyTheme();
render();
document.getElementById("sortSelect").value = state.sort;
