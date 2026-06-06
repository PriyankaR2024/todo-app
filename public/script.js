const API_URL = "/api/tasks";

// GET tasks
async function loadTasks() {
  const res = await fetch(API_URL);
  const tasks = await res.json();

  const list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach(task => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span>${task.title}</span>

      <button onclick="editTask('${task._id}', '${task.title}')">Update</button>
      <button onclick="deleteTask('${task._id}')">Delete</button>
    `;

    list.appendChild(li);
  });
}

// ADD task
async function addTask() {
  const input = document.getElementById("taskInput");

  if (!input.value) return;

  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: input.value })
  });

  input.value = "";
  loadTasks();
}

// DELETE task
async function deleteTask(id) {
  await fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  });

  loadTasks();
}

// UPDATE task
async function editTask(id, oldTitle) {
  const newTitle = prompt("Edit task:", oldTitle);

  if (!newTitle) return;

  await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: newTitle })
  });

  loadTasks();
}

loadTasks();