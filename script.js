// 1. Daily Inspiration
const quotes = [
    "Believe in your own journey.",
    "Small steps create big changes.",
    "You deserve beautiful things.",
    "Every day is a new beginning.",
    "Dream big and stay focused.",
    "Your future starts today."
];

function newQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);

    document.getElementById("quote").textContent =
        quotes[randomIndex];
}


// 2. Load saved tasks
let tasks = [];

try {
    tasks = JSON.parse(localStorage.getItem("myTasks")) || [];
} catch (error) {
    tasks = [];
}


// 3. Save tasks
function saveTasks() {
    localStorage.setItem("myTasks", JSON.stringify(tasks));
}


// 4. Display tasks
function displayTasks() {
    const taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    tasks.forEach(function(task, index) {
        const li = document.createElement("li");

        const taskText = document.createElement("span");
        taskText.textContent = task.text;

        if (task.completed) {
            taskText.style.textDecoration = "line-through";
            taskText.style.opacity = "0.5";
        }

        // Mark task as completed
        taskText.style.cursor = "pointer";

        taskText.onclick = function() {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            displayTasks();
        };

        // Delete button
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.onclick = function() {
            tasks.splice(index, 1);
            saveTasks();
            displayTasks();
        };

        li.appendChild(taskText);
        li.appendChild(deleteButton);

        taskList.appendChild(li);
    });
}


// 5. Add a new task
function addTask() {
    const input = document.getElementById("taskInput");
    const taskText = input.value.trim();

    if (taskText === "") {
        alert("Please write a task first!");
        return;
    }

    tasks.push({
        text: taskText,
        completed: false
    });

    saveTasks();
    displayTasks();

    input.value = "";
}


// 6. Display saved tasks when the page opens
window.onload = function() {
    displayTasks();
};
