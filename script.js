let tasks = [];
let currentFilter = "all";

const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("taskList");

// ➕ Add
addBtn.addEventListener("click", () => {
  const text = input.value.trim();
  if (text === "") return;

  const task = {
    id: Date.now(),
    text: text,
    completed: false
  };

  tasks.push(task);
  input.value = "";

  saveToLocalStorage();
  renderTasks();
});

// ❌ Delete
function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  saveToLocalStorage();
  renderTasks();
}

// ✔️ Done
function toggleTask(id) {
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].id === id) {
      tasks[i].completed = !tasks[i].completed;
    }
  }

  saveToLocalStorage();
  renderTasks();
}

//  filter
function setFilter(filter) {
  currentFilter = filter;

  document.querySelectorAll(".filters button").forEach(btn => {
    btn.classList.remove("active-filter");
  });

  event.target.classList.add("active-filter");

  renderTasks();
}

// 🔁 نمایش
function renderTasks() {
  list.innerHTML = "";

  let filteredTasks = [];

  if (currentFilter === "all") {
    filteredTasks = tasks;
  } else if (currentFilter === "active") {
    filteredTasks = tasks.filter(t => !t.completed);
  } else {
    filteredTasks = tasks.filter(t => t.completed);
  }

  let sortedTasks = [
    ...filteredTasks.filter(t => !t.completed),
    ...filteredTasks.filter(t => t.completed)
  ];

  for (let i = 0; i < sortedTasks.length; i++) {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = sortedTasks[i].text;

    if (sortedTasks[i].completed) {
      span.classList.add("completed");
    } else {
      span.classList.add("not-completed");
    }

    const doneBtn = document.createElement("button");
    doneBtn.textContent = sortedTasks[i].completed ? "↩️" : "✔️";
    doneBtn.onclick = () => toggleTask(sortedTasks[i].id);

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "❌";
    deleteBtn.onclick = () => deleteTask(sortedTasks[i].id);

    li.appendChild(span);
    li.appendChild(doneBtn);
    li.appendChild(deleteBtn);

    list.appendChild(li);
  }
}


function saveToLocalStorage() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}


function loadFromLocalStorage() {
  const data = localStorage.getItem("tasks");
  if (data) {
    tasks = JSON.parse(data);
  }
}


loadFromLocalStorage();
renderTasks();