const API = "http://localhost:5000/tasks";

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

const completedEl = document.getElementById("completed");
const uncompletedEl = document.getElementById("uncompleted");

// LOAD TASKS
async function loadTasks() {
    const res = await fetch(API);
    const data = await res.json();

    taskList.innerHTML = "";

    let completed = 0;
    let uncompleted = 0;

    data.forEach(task => {
        const div = document.createElement("div");

        div.innerHTML = `
            <span>${task.text}</span>
            <button onclick="editTask(${task.id}, '${task.text}')">Edit</button>
            <button onclick="deleteTask(${task.id})">Delete</button>
        `;

        taskList.appendChild(div);

        if (task.completed) completed++;
        else uncompleted++;
    });

    completedEl.innerText = completed;
    uncompletedEl.innerText = uncompleted;
}

// ADD TASK
async function addTask() {
    if (!taskInput.value) return;

    await fetch(API, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ text: taskInput.value })
    });

    taskInput.value = "";
    loadTasks();
}

// DELETE TASK
async function deleteTask(id) {
    await fetch(`${API}/${id}`, {
        method: "DELETE"
    });

    loadTasks();
}

// EDIT TASK
async function editTask(id, oldText) {
    const newText = prompt("Edit task:", oldText);

    if (!newText) return;

    await fetch(`${API}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ text: newText })
    });

    loadTasks();
}

addBtn.addEventListener("click", addTask);

loadTasks();