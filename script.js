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
function addTask() {
    const input = document.getElementById("taskInput");
    const taskText = input.value.trim();

    if (taskText === "") {
        alert("Please write a task first!");
        return;
    }

    const li = document.createElement("li");
    li.textContent = taskText;

    li.style.cursor = "pointer";
    li.style.margin = "15px";
    li.style.padding = "10px";

    li.onclick = function() {
        li.classList.toggle("completed");
    };

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    deleteButton.onclick = function(event) {
        event.stopPropagation();
        li.remove();
    };

    li.appendChild(deleteButton);

    document.getElementById("taskList").appendChild(li);

    input.value = "";
}
function saveTasks() {
    localStorage.setItem("myTasks", document.getElementById("taskList").innerHTML);
}
function loadTasks() {
    const savedTasks = localStorage.getItem("myTasks");

    if (savedTasks) {
        document.getElementById("taskList").innerHTML = savedTasks;
    }
}

window.onload = loadTasks;
